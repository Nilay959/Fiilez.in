const crypto = require('crypto');
const Otp = require('../models/Otp');

const OTP_RESEND_COOLDOWN_SEC = 60;
const MAX_OTP_ATTEMPTS = 5;

function getOtpSecret() {
  return process.env.OTP_SECRET || process.env.JWT_SECRET || 'dev_jwt_secret_must_change_in_production_32chars!';
}

function maskEmail(email = '') {
  const [local = '', domain = ''] = String(email).trim().toLowerCase().split('@');
  if (!local || !domain) return '';
  if (local.length <= 1) return `${local}****@${domain}`;
  return `${local[0]}****@${domain}`;
}

function hashOtp(email, purpose, otp) {
  const normalized = `${String(email).toLowerCase().trim()}:${String(purpose)}:${String(otp).trim()}`;
  return crypto.createHmac('sha256', getOtpSecret()).update(normalized).digest('hex');
}

function generateOtpCode() {
  return crypto.randomInt(100000, 1000000).toString();
}

/**
 * Generates a cryptographically random 6-digit OTP, enforces resend cooldown,
 * stores only its HMAC-SHA256 hash, and awaits email delivery.
 * Deletes the stored OTP if email delivery fails so no undelivered OTP remains active.
 */
async function issueAndSendOtp({ email, purpose = 'registration', sendEmailFn, ignoreCooldown = false }) {
  const normalizedEmail = String(email).toLowerCase().trim();

  if (!ignoreCooldown) {
    const existing = await Otp.findOne({ email: normalizedEmail, purpose }).select('lastSentAt createdAt').lean();
    const sentAt = existing?.lastSentAt || existing?.createdAt;
    if (sentAt) {
      const elapsedSec = Math.floor((Date.now() - new Date(sentAt).getTime()) / 1000);
      if (elapsedSec >= 0 && elapsedSec < OTP_RESEND_COOLDOWN_SEC) {
        const retryAfterSec = OTP_RESEND_COOLDOWN_SEC - elapsedSec;
        return {
          ok: false,
          status: 429,
          retryAfterSec,
          message: `Please wait ${retryAfterSec}s before requesting a new verification code.`,
        };
      }
    }
  }

  const otp = generateOtpCode();
  const hashedOtp = hashOtp(normalizedEmail, purpose, otp);
  const now = new Date();

  await Otp.deleteMany({ email: normalizedEmail, purpose });
  const created = await Otp.create({
    email: normalizedEmail,
    otp: hashedOtp,
    purpose,
    attempts: 0,
    lastSentAt: now,
    createdAt: now,
  });

  const mailResult = await sendEmailFn(normalizedEmail, otp, { purpose });
  const delivered = typeof mailResult === 'boolean' ? mailResult : Boolean(mailResult?.ok);

  if (!delivered) {
    await Otp.deleteOne({ _id: created._id }).catch(() => {});
    return {
      ok: false,
      status: 503,
      message: 'Unable to send verification email right now. Please try again later.',
    };
  }

  return {
    ok: true,
    status: 200,
    maskedEmail: maskEmail(normalizedEmail),
  };
}

/**
 * Verifies a user-supplied OTP against the stored HMAC hash using timing-safe comparison.
 * Enforces attempt limits and single-use deletion on success.
 */
async function verifyOtpCode({ email, purpose = 'registration', otp }) {
  const normalizedEmail = String(email).toLowerCase().trim();
  const enteredOtp = String(otp || '').trim();

  if (!/^\d{6}$/.test(enteredOtp)) {
    return { ok: false, status: 400, message: 'Please enter a valid 6-digit verification code.' };
  }

  const record = await Otp.findOne({ email: normalizedEmail, purpose });
  if (!record) {
    return {
      ok: false,
      status: 400,
      message: 'Invalid or expired verification code. Please request a new code.',
    };
  }

  if ((record.attempts || 0) >= MAX_OTP_ATTEMPTS) {
    await Otp.deleteOne({ _id: record._id }).catch(() => {});
    return {
      ok: false,
      status: 429,
      message: 'Too many incorrect verification attempts. Please request a new code.',
    };
  }

  const expectedHash = hashOtp(normalizedEmail, purpose, enteredOtp);
  const storedBuf = Buffer.from(String(record.otp), 'utf8');
  const expectedBuf = Buffer.from(expectedHash, 'utf8');
  const isMatch =
    storedBuf.length === expectedBuf.length && crypto.timingSafeEqual(storedBuf, expectedBuf);

  if (!isMatch) {
    const nextAttempts = (record.attempts || 0) + 1;
    if (nextAttempts >= MAX_OTP_ATTEMPTS) {
      await Otp.deleteOne({ _id: record._id }).catch(() => {});
      return {
        ok: false,
        status: 429,
        message: 'Too many incorrect verification attempts. Please request a new code.',
      };
    }
    await Otp.updateOne({ _id: record._id }, { $inc: { attempts: 1 } }).catch(() => {});
    return {
      ok: false,
      status: 400,
      message: 'Invalid or expired verification code. Please request a new code.',
    };
  }

  // Single-use: remove immediately so it cannot be replayed
  await Otp.deleteMany({ email: normalizedEmail, purpose });
  return { ok: true, status: 200 };
}

module.exports = {
  OTP_RESEND_COOLDOWN_SEC,
  MAX_OTP_ATTEMPTS,
  maskEmail,
  hashOtp,
  generateOtpCode,
  issueAndSendOtp,
  verifyOtpCode,
};
