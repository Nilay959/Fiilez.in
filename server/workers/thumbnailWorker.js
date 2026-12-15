require('dotenv').config();
const mongoose = require('mongoose');
const File = require('../models/File');
const { getObjectBufferFromR2, getPresignedUrl, uploadThumbnailToR2 } = require('../services/storageService');
const { classifyFileForThumbnail, generateThumbnailBuffer, generatePdfThumbnailFromUrl } = require('../services/thumbnailGenerator');

const MAX_CONCURRENCY = 2;
const MAX_RETRIES = 2;
const STALE_PROCESSING_MS = 2 * 60 * 1000;
const LARGE_PDF_RANGE_THRESHOLD_BYTES = 25 * 1024 * 1024;

const pendingQueue = [];
const activeOrQueuedIds = new Set();
let activeWorkers = 0;
let isDbReady = false;

async function connectDatabase() {
  if (isDbReady || mongoose.connection.readyState === 1) {
    isDbReady = true;
    return;
  }
  await mongoose.connect(process.env.MONGO_URI);
  isDbReady = true;
}

async function processJob(job) {
  const { fileId, attempt = 0 } = job;
  try {
    await connectDatabase();

    // Atomic claim: prevents duplicate processing across workers/restarts
    const file = await File.findOneAndUpdate(
      {
        _id: fileId,
        $or: [
          { thumbnailKey: '' },
          { thumbnailKey: { $exists: false } },
        ],
        thumbnailStatus: { $in: ['pending', 'failed'] },
      },
      { $set: { thumbnailStatus: 'processing', thumbnailError: '' } },
      { returnDocument: 'after' }
    );

    if (!file) {
      return; // Already completed, processing, or deleted
    }

    const kind = classifyFileForThumbnail(file.originalName, file.mimeType);
    if (kind === 'not_applicable') {
      await File.updateOne(
        { _id: file._id },
        { $set: { thumbnailStatus: 'not_applicable', thumbnailError: '' } }
      );
      return;
    }

    const startedAt = Date.now();
    let thumbBuffer = null;
    if (kind === 'pdf' && (file.fileSize || 0) > LARGE_PDF_RANGE_THRESHOLD_BYTES) {
      const signedUrl = await getPresignedUrl(file.storageKey, file.originalName, file.mimeType);
      thumbBuffer = await generatePdfThumbnailFromUrl(signedUrl);
    } else {
      // Download original bytes from R2 (bounded to 25 MB max for non-range paths)
      const buffer = await getObjectBufferFromR2(file.storageKey, 25 * 1024 * 1024);
      thumbBuffer = await generateThumbnailBuffer(buffer, file.originalName, file.mimeType);
    }
    const durationMs = Date.now() - startedAt;
    if (durationMs > 3000) {
      console.log(`[ThumbnailWorker] fileId=${file._id} kind=${kind} size=${file.fileSize} durationMs=${durationMs}`);
    }

    if (!thumbBuffer) {
      await File.updateOne(
        { _id: file._id },
        { $set: { thumbnailStatus: 'not_applicable', thumbnailError: '' } }
      );
      return;
    }

    const nextVersion = (file.thumbnailVersion || 1);
    const thumbnailKey = `thumbnails/${file.groupId}/${file._id}-v${nextVersion}.webp`;
    await uploadThumbnailToR2(thumbBuffer, thumbnailKey);

    await File.updateOne(
      { _id: file._id },
      {
        $set: {
          thumbnailKey,
          thumbnailStatus: 'completed',
          thumbnailVersion: nextVersion,
          thumbnailGeneratedAt: new Date(),
          thumbnailError: '',
        },
      }
    );
  } catch (error) {
    const errMsg = (error && error.message ? error.message : 'Thumbnail generation failed').slice(0, 240);
    const isPermanent = /InvalidPDF|PasswordException|FormatError|exceeds maximum size|corrupt/i.test(
      `${error?.name || ''} ${errMsg}`
    );
    console.warn(`[ThumbnailWorker] Failed fileId=${fileId} attempt=${attempt} permanent=${isPermanent}: ${errMsg}`);
    if (!isPermanent && attempt < MAX_RETRIES) {
      const delayMs = 2000 * Math.pow(3, attempt);
      await File.updateOne(
        { _id: fileId },
        { $set: { thumbnailStatus: 'pending', thumbnailError: errMsg } }
      ).catch(() => {});
      setTimeout(() => {
        enqueueJob(fileId, attempt + 1);
      }, delayMs);
    } else {
      await File.updateOne(
        { _id: fileId },
        { $set: { thumbnailStatus: 'failed', thumbnailError: errMsg } }
      ).catch(() => {});
    }
  }
}

function pumpQueue() {
  while (activeWorkers < MAX_CONCURRENCY && pendingQueue.length > 0) {
    const job = pendingQueue.shift();
    activeWorkers += 1;
    processJob(job)
      .finally(() => {
        activeWorkers -= 1;
        activeOrQueuedIds.delete(String(job.fileId));
        pumpQueue();
      });
  }
}

function enqueueJob(fileId, attempt = 0) {
  const idStr = String(fileId);
  if (attempt === 0 && activeOrQueuedIds.has(idStr)) {
    return; // Deduplicate
  }
  activeOrQueuedIds.add(idStr);
  pendingQueue.push({ fileId: idStr, attempt });
  pumpQueue();
}

// Recover any stale 'processing' or 'pending' jobs on worker startup
async function recoverPendingJobs() {
  try {
    await connectDatabase();
    const staleCutoff = new Date(Date.now() - STALE_PROCESSING_MS);
    const stale = await File.find({
      $or: [{ thumbnailKey: '' }, { thumbnailKey: { $exists: false } }],
      $and: [
        {
          $or: [
            { thumbnailStatus: 'pending' },
            { thumbnailStatus: 'processing', updatedAt: { $lt: staleCutoff } },
          ],
        },
      ],
    })
      .select('_id thumbnailStatus')
      .limit(50)
      .lean();

    for (const item of stale) {
      if (item.thumbnailStatus === 'processing') {
        await File.updateOne({ _id: item._id }, { $set: { thumbnailStatus: 'pending' } });
      }
      enqueueJob(item._id, 0);
    }
  } catch (err) {
    console.error('[ThumbnailWorker] Recovery check failed:', err.message);
  }
}

if (require.main === module) {
  process.on('message', (msg) => {
    if (msg && msg.type === 'enqueue' && msg.fileId) {
      enqueueJob(msg.fileId, 0);
    }
  });

  recoverPendingJobs();
}

module.exports = { enqueueJob, processJob };
