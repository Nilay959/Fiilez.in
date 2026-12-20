const test = require('node:test');
const assert = require('node:assert/strict');
const express = require('express');
const http = require('node:http');
const jwt = require('jsonwebtoken');
const sharp = require('sharp');

const User = require('../models/User');
const Group = require('../models/Group');
const GroupMember = require('../models/GroupMember');
const File = require('../models/File');
const Activity = require('../models/Activity');
const Feedback = require('../models/Feedback');

const storageService = require('../services/storageService');
const emailService = require('../services/emailService');

let uploadedR2Keys = [];
let forceEmailFail = false;

const origStorageUploadToR2 = storageService.uploadToR2;
const origSendFeedbackEmail = emailService.sendFeedbackNotificationEmail;

storageService.uploadToR2 = async (buf, key) => {
  uploadedR2Keys.push({ key, size: buf.length });
  return { key };
};
emailService.sendFeedbackNotificationEmail = async () =>
  forceEmailFail ? { ok: false, error: 'SMTP unavailable' } : { ok: true, messageId: 'msg-1' };

const groupRoutes = require('../routes/groupRoutes');
const fileRoutes = require('../routes/fileRoutes');
const feedbackRoutes = require('../routes/feedbackRoutes');

const JWT_SECRET = process.env.JWT_SECRET || 'dev_jwt_secret_must_change_in_production_32chars!';

function makeChainable(result) {
  return {
    populate() {
      return this;
    },
    sort() {
      return this;
    },
    select() {
      return this;
    },
    limit() {
      return this;
    },
    skip() {
      return this;
    },
    lean() {
      return Promise.resolve(result);
    },
    then(resolve, reject) {
      return Promise.resolve(result).then(resolve, reject);
    },
  };
}

async function requestJson(server, method, path, { token = null, body = null } = {}) {
  const addr = server.address();
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`http://127.0.0.1:${addr.port}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const json = await res.json().catch(() => ({}));
  return { status: res.status, body: json };
}

test('Issue 1 & Issue 2 Regression Suite: Member Removal + Feedback Submission', async (t) => {
  const GROUP_ID = '650000000000000000000010';
  const FILE_ID = '650000000000000000000020';
  const OWNER_ID = '650000000000000000000001';
  const ADMIN_ID = '650000000000000000000002';
  const MEMBER_ID = '650000000000000000000003';
  const REMAINING_ID = '650000000000000000000004';

  const users = new Map([
    [OWNER_ID, { _id: OWNER_ID, name: 'Owner', email: 'owner@test.edu', role: 'user', isActive: true, tokenVersion: 0 }],
    [ADMIN_ID, { _id: ADMIN_ID, name: 'CoAdmin', email: 'coadmin@test.edu', role: 'user', isActive: true, tokenVersion: 0 }],
    [MEMBER_ID, { _id: MEMBER_ID, name: 'Target Member', email: 'member3@test.edu', role: 'user', isActive: true, tokenVersion: 0 }],
    [REMAINING_ID, { _id: REMAINING_ID, name: 'Remaining Member', email: 'member4@test.edu', role: 'user', isActive: true, tokenVersion: 0 }],
  ]);

  const group1 = {
    _id: GROUP_ID,
    name: 'Algorithms',
    description: 'Notes',
    inviteCode: 'ALG12345',
    createdBy: OWNER_ID,
    createdAt: new Date(),
  };

  let memberships = [
    { _id: 'gm-1', userId: OWNER_ID, groupId: GROUP_ID, role: 'admin', joinedAt: new Date() },
    { _id: 'gm-2', userId: ADMIN_ID, groupId: GROUP_ID, role: 'admin', joinedAt: new Date() },
    { _id: 'gm-3', userId: MEMBER_ID, groupId: GROUP_ID, role: 'member', joinedAt: new Date() },
    { _id: 'gm-4', userId: REMAINING_ID, groupId: GROUP_ID, role: 'member', joinedAt: new Date() },
  ];

  const files = [
    {
      _id: FILE_ID,
      groupId: GROUP_ID,
      uploadedBy: OWNER_ID,
      originalName: 'lecture1.pdf',
      fileSize: 1024,
      mimeType: 'application/pdf',
      storageKey: `groups/${GROUP_ID}/lecture1.pdf`,
      uploadStatus: 'ready',
      createdAt: new Date(),
    },
  ];

  const feedbacks = [];
  uploadedR2Keys = [];
  forceEmailFail = false;

  const orig = {
    UserFindById: User.findById,
    GroupFindById: Group.findById,
    GroupFind: Group.find,
    GMFindOne: GroupMember.findOne,
    GMFind: GroupMember.find,
    GMCount: GroupMember.countDocuments,
    GMDeleteMany: GroupMember.deleteMany,
    FileFindById: File.findById,
    FileFind: File.find,
    FileCount: File.countDocuments,
    ActivityCreate: Activity.create,
    FeedbackFindOne: Feedback.findOne,
    FeedbackCreate: Feedback.create,
  };

  User.findById = (id) => makeChainable(users.get(String(id)) || null);
  Group.findById = (id) => makeChainable(String(id) === GROUP_ID ? group1 : null);
  Group.find = (query) => {
    const ids = (query?._id?.$in || []).map(String);
    return makeChainable(ids.includes(GROUP_ID) ? [group1] : []);
  };

  GroupMember.findOne = (query) => {
    const match = memberships.find(
      (m) =>
        (!query.userId || String(m.userId) === String(query.userId)) &&
        (!query.groupId || String(m.groupId) === String(query.groupId)) &&
        (!query.role || m.role === query.role)
    );
    return makeChainable(match || null);
  };
  GroupMember.find = (query) => {
    const matches = memberships
      .filter((m) => (!query.userId || String(m.userId) === String(query.userId)) && (!query.groupId || String(m.groupId) === String(query.groupId)))
      .map((m) => ({
        ...m,
        userId: users.get(String(m.userId)) || m.userId,
      }));
    return makeChainable(matches);
  };
  GroupMember.countDocuments = async (query) =>
    memberships.filter((m) => {
      if (query.groupId && String(m.groupId) !== String(query.groupId)) return false;
      if (query.role && m.role !== query.role) return false;
      if (query.userId?.$ne && String(m.userId) === String(query.userId.$ne)) return false;
      return true;
    }).length;
  GroupMember.deleteMany = async (query) => {
    const before = memberships.length;
    memberships = memberships.filter(
      (m) => !(String(m.userId) === String(query.userId) && String(m.groupId) === String(query.groupId))
    );
    return { deletedCount: before - memberships.length };
  };

  File.findById = (id) => makeChainable(files.find((f) => String(f._id) === String(id)) || null);
  File.find = (query) => {
    if (query?.groupId && String(query.groupId) === GROUP_ID) return makeChainable(files);
    return makeChainable([]);
  };
  File.countDocuments = async () => files.length;
  Activity.create = async (doc) => doc;

  Feedback.findOne = (query) => {
    const match = feedbacks.find((f) => f.dedupeHash === query.dedupeHash);
    return makeChainable(match || null);
  };
  Feedback.create = async (doc) => {
    const saved = {
      ...doc,
      _id: `fb-${feedbacks.length + 1}`,
      save: async function () {
        return this;
      },
    };
    feedbacks.push(saved);
    return saved;
  };

  const app = express();
  app.use(express.json());
  app.use('/api/groups', groupRoutes);
  app.use('/api/files', fileRoutes);
  app.use('/api/feedback', feedbackRoutes);

  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));

  t.after(async () => {
    await new Promise((resolve) => server.close(resolve));
    User.findById = orig.UserFindById;
    Group.findById = orig.GroupFindById;
    Group.find = orig.GroupFind;
    GroupMember.findOne = orig.GMFindOne;
    GroupMember.find = orig.GMFind;
    GroupMember.countDocuments = orig.GMCount;
    GroupMember.deleteMany = orig.GMDeleteMany;
    File.findById = orig.FileFindById;
    File.find = orig.FileFind;
    File.countDocuments = orig.FileCount;
    Activity.create = orig.ActivityCreate;
    Feedback.findOne = orig.FeedbackFindOne;
    Feedback.create = orig.FeedbackCreate;
    storageService.uploadToR2 = origStorageUploadToR2;
    emailService.sendFeedbackNotificationEmail = origSendFeedbackEmail;
  });

  const ownerJwt = jwt.sign({ id: OWNER_ID, tokenVersion: 0 }, JWT_SECRET);
  const coAdminJwt = jwt.sign({ id: ADMIN_ID, tokenVersion: 0 }, JWT_SECRET);
  const targetJwt = jwt.sign({ id: MEMBER_ID, tokenVersion: 0 }, JWT_SECRET);
  const remainingJwt = jwt.sign({ id: REMAINING_ID, tokenVersion: 0 }, JWT_SECRET);

  await t.test('1. Ordinary member cannot remove another member (403)', async () => {
    const res = await requestJson(server, 'DELETE', `/api/groups/${GROUP_ID}/members/${REMAINING_ID}`, { token: targetJwt });
    assert.equal(res.status, 403);
    assert.equal(memberships.length, 4);
  });

  await t.test('2. Group owner cannot be removed by another admin (403)', async () => {
    const res = await requestJson(server, 'DELETE', `/api/groups/${GROUP_ID}/members/${OWNER_ID}`, { token: coAdminJwt });
    assert.equal(res.status, 403);
    assert.equal(memberships.some((m) => m.userId === OWNER_ID), true);
  });

  await t.test('3. Admin removes member -> GroupMember deleted, group hidden on refresh, all group-private endpoints return 403', async () => {
    const delRes = await requestJson(server, 'DELETE', `/api/groups/${GROUP_ID}/members/${MEMBER_ID}`, { token: ownerJwt });
    assert.equal(delRes.status, 200);
    assert.equal(delRes.body.success, true);

    // Repeated removal is idempotent
    const delAgain = await requestJson(server, 'DELETE', `/api/groups/${GROUP_ID}/members/${MEMBER_ID}`, { token: ownerJwt });
    assert.equal(delAgain.status, 200);
    assert.equal(delAgain.body.alreadyRemoved, true);

    // Removed user no longer sees group in /api/groups
    const groupsRes = await requestJson(server, 'GET', '/api/groups', { token: targetJwt });
    assert.equal(groupsRes.status, 200);
    assert.equal(groupsRes.body.length, 0);

    // Removed user loses access to all group-private endpoints
    const grpDetail = await requestJson(server, 'GET', `/api/groups/${GROUP_ID}`, { token: targetJwt });
    assert.equal(grpDetail.status, 403);

    const grpMembers = await requestJson(server, 'GET', `/api/groups/${GROUP_ID}/members`, { token: targetJwt });
    assert.equal(grpMembers.status, 403);

    const grpFiles = await requestJson(server, 'GET', `/api/files/group/${GROUP_ID}?paginated=true`, { token: targetJwt });
    assert.equal(grpFiles.status, 403);

    const fileDl = await requestJson(server, 'GET', `/api/files/${FILE_ID}/download`, { token: targetJwt });
    assert.equal(fileDl.status, 403);

    const filePrev = await requestJson(server, 'GET', `/api/files/${FILE_ID}/preview`, { token: targetJwt });
    assert.equal(filePrev.status, 403);

    const uploadInit = await requestJson(server, 'POST', '/api/files/upload/init', {
      token: targetJwt,
      body: { groupId: GROUP_ID, fileName: 'x.pdf', fileSize: 100, mimeType: 'application/pdf' },
    });
    assert.equal(uploadInit.status, 403);

    // Remaining member and owner keep access
    const remGroups = await requestJson(server, 'GET', '/api/groups', { token: remainingJwt });
    assert.equal(remGroups.status, 200);
    assert.equal(remGroups.body.length, 1);

    const remFiles = await requestJson(server, 'GET', `/api/groups/${GROUP_ID}/members`, { token: remainingJwt });
    assert.equal(remFiles.status, 200);
    assert.equal(remFiles.body.length, 3);
  });

  await t.test('4. Suggestion without attachment persists in MongoDB and returns 201', async () => {
    const addr = server.address();
    const form = new FormData();
    form.append('category', 'feature');
    form.append('title', 'Dark mode sync');
    form.append('description', 'Sync theme across devices');

    const res = await fetch(`http://127.0.0.1:${addr.port}/api/feedback`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${ownerJwt}` },
      body: form,
    });
    const body = await res.json();
    assert.equal(res.status, 201);
    assert.equal(body.success, true);
    assert.match(body.referenceId, /^FS-FB-/);
    assert.equal(feedbacks.length, 1);

    // Duplicate click within 5 minutes returns 409
    const dupRes = await fetch(`http://127.0.0.1:${addr.port}/api/feedback`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${ownerJwt}` },
      body: form,
    });
    assert.equal(dupRes.status, 409);
  });

  await t.test('5. Bug report with PNG attachment succeeds; unsupported file rejected; email failure still persists feedback', async () => {
    const addr = server.address();
    const pngBuf = await sharp({
      create: { width: 16, height: 16, channels: 3, background: { r: 255, g: 133, b: 0 } },
    })
      .png()
      .toBuffer();

    const form = new FormData();
    form.append('category', 'bug');
    form.append('title', 'Upload modal flicker');
    form.append('description', 'Occurs on slow network');
    form.append('screenshot', new Blob([pngBuf], { type: 'image/png' }), 'bug.png');

    forceEmailFail = true;
    const res = await fetch(`http://127.0.0.1:${addr.port}/api/feedback`, {
      method: 'POST',
      body: form,
    });
    const body = await res.json();
    assert.equal(res.status, 201);
    assert.equal(body.success, true);
    assert.equal(body.emailDeliveryStatus, 'failed');
    assert.equal(feedbacks.length, 2);
    assert.match(feedbacks[1].screenshotReference, /^feedback-screenshots\/FS-FB-.*\.png$/);
    forceEmailFail = false;

    // Unsupported MIME type rejected (400)
    const badForm = new FormData();
    badForm.append('category', 'bug');
    badForm.append('title', 'Bad attachment');
    badForm.append('screenshot', new Blob(['hello'], { type: 'text/plain' }), 'notes.txt');
    const badRes = await fetch(`http://127.0.0.1:${addr.port}/api/feedback`, {
      method: 'POST',
      body: badForm,
    });
    assert.equal(badRes.status, 400);
  });

  await t.test('6. 1 MB, 4.7 MB, 6 MB, and 10 MB screenshots: client-target <= 3.5 MB passes; raw > 5 MB rejected by backend', async () => {
    const addr = server.address();
    const crypto = require('node:crypto');

    // Generate high-entropy raw RGB buffers at ~1 MB, ~4.7 MB, ~6 MB, and ~10 MB raw pixel sizes
    // and verify progressive WebP/JPEG compression keeps them <= 3.5 MB for /api/feedback
    const cases = [
      { label: '1 MB', width: 650, height: 550 },
      { label: '4.7 MB', width: 1400, height: 1150 },
      { label: '6 MB', width: 1600, height: 1300 },
      { label: '10 MB', width: 2100, height: 1650 },
    ];

    for (const c of cases) {
      const rawRgb = crypto.randomBytes(c.width * c.height * 3);
      const compressedWebp = await sharp(rawRgb, {
        raw: { width: c.width, height: c.height, channels: 3 },
      })
        .resize({ width: 1280, withoutEnlargement: true })
        .webp({ quality: 72 })
        .toBuffer();

      assert.ok(
        compressedWebp.length <= Math.floor(3.5 * 1024 * 1024),
        `${c.label} compressed image (${compressedWebp.length} bytes) must fit <= 3.5 MB`
      );

      const form = new FormData();
      form.append('category', 'bug');
      form.append('title', `Screenshot test ${c.label}`);
      form.append('description', `Testing ${c.label} compressed upload`);
      form.append('screenshot', new Blob([compressedWebp], { type: 'image/webp' }), `${c.label}.webp`);

      const res = await fetch(`http://127.0.0.1:${addr.port}/api/feedback`, {
        method: 'POST',
        body: form,
      });
      const body = await res.json();
      assert.equal(res.status, 201, `Expected 201 for ${c.label}, got ${res.status}: ${body.message}`);
      assert.equal(body.success, true);
    }

    // Confirm backend still enforces 5 MB multer limit on uncompressed oversized payloads
    const overLimitBuf = Buffer.alloc(5 * 1024 * 1024 + 1024, 0x41);
    const overForm = new FormData();
    overForm.append('category', 'bug');
    overForm.append('title', 'Oversized uncompressed payload');
    overForm.append('screenshot', new Blob([overLimitBuf], { type: 'image/png' }), 'too-big.png');

    const overRes = await fetch(`http://127.0.0.1:${addr.port}/api/feedback`, {
      method: 'POST',
      body: overForm,
    });
    assert.equal(overRes.status, 400);
  });
});
