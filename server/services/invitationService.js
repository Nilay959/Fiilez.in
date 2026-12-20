const crypto = require('crypto');
const Group = require('../models/Group');
const GroupMember = require('../models/GroupMember');
const GroupInvitation = require('../models/GroupInvitation');

function getEncryptionKey() {
  const secret =
    process.env.INVITE_TOKEN_SECRET ||
    process.env.JWT_SECRET ||
    'dev_jwt_secret_must_change_in_production_32chars!';
  return crypto.createHash('sha256').update(`invite-key:${secret}`).digest();
}

function generateRawInvitationToken() {
  return crypto.randomBytes(32).toString('base64url');
}

function hashInvitationToken(rawToken) {
  return crypto
    .createHash('sha256')
    .update(String(rawToken || '').trim())
    .digest('hex');
}

function encryptInvitationToken(rawToken) {
  const iv = crypto.randomBytes(12);
  const key = getEncryptionKey();
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const encrypted = Buffer.concat([
    cipher.update(String(rawToken), 'utf8'),
    cipher.final(),
  ]);
  const tag = cipher.getAuthTag();
  return `${iv.toString('base64url')}.${tag.toString('base64url')}.${encrypted.toString('base64url')}`;
}

function decryptInvitationToken(payload) {
  if (!payload || typeof payload !== 'string') return null;
  const parts = payload.split('.');
  if (parts.length !== 3) return null;
  try {
    const [ivB64, tagB64, encB64] = parts;
    const key = getEncryptionKey();
    const decipher = crypto.createDecipheriv(
      'aes-256-gcm',
      key,
      Buffer.from(ivB64, 'base64url')
    );
    decipher.setAuthTag(Buffer.from(tagB64, 'base64url'));
    const decrypted = Buffer.concat([
      decipher.update(Buffer.from(encB64, 'base64url')),
      decipher.final(),
    ]);
    return decrypted.toString('utf8');
  } catch {
    return null;
  }
}

function getFrontendBaseUrl(req = null) {
  const configured =
    process.env.FRONTEND_URL ||
    (process.env.CLIENT_URL ? process.env.CLIENT_URL.split(',')[0] : '') ||
    process.env.APP_URL ||
    '';
  if (configured && configured.trim()) {
    return configured.trim().replace(/\/+$/, '');
  }
  if (process.env.NODE_ENV !== 'production' && req) {
    const origin = req.headers?.origin;
    if (origin && typeof origin === 'string') {
      return origin.replace(/\/+$/, '');
    }
  }
  return 'https://fiilez.in';
}

function buildInvitationUrl(rawToken, req = null) {
  return `${getFrontendBaseUrl(req)}/invite/${encodeURIComponent(rawToken)}`;
}

function getGroupInitials(name = '') {
  const words = String(name).trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return 'FS';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

function getGroupMaxMembers() {
  const raw = Number(process.env.GROUP_MAX_MEMBERS);
  return Number.isFinite(raw) && raw > 0 ? Math.floor(raw) : null;
}

/**
 * Validates an invitation token for preview or join.
 * Never leaks private group files, secrets, or internal identifiers unless authorized.
 */
async function validateInvitation(rawToken) {
  const trimmed = String(rawToken || '').trim();
  if (!trimmed || trimmed.length < 16 || trimmed.length > 128 || !/^[A-Za-z0-9_-]+$/.test(trimmed)) {
    return {
      ok: false,
      status: 404,
      code: 'INVITATION_INVALID',
      message: 'This invitation link is invalid or malformed.',
    };
  }

  const tokenHash = hashInvitationToken(trimmed);
  const invitation = await GroupInvitation.findOne({ tokenHash }).lean();

  if (!invitation) {
    return {
      ok: false,
      status: 404,
      code: 'INVITATION_INVALID',
      message: 'This invitation link is invalid or no longer exists.',
    };
  }

  const group = await Group.findById(invitation.groupId)
    .populate('createdBy', 'name')
    .lean();

  if (!group) {
    return {
      ok: false,
      status: 404,
      code: 'GROUP_UNAVAILABLE',
      message: 'This group is no longer available.',
    };
  }

  if (invitation.status === 'revoked') {
    return {
      ok: false,
      status: 410,
      code: 'INVITATION_REVOKED',
      message: 'This invitation link has been revoked by a group admin.',
      groupPreview: {
        name: group.name,
        initials: getGroupInitials(group.name),
      },
    };
  }

  if (invitation.expiresAt && new Date(invitation.expiresAt).getTime() <= Date.now()) {
    return {
      ok: false,
      status: 410,
      code: 'INVITATION_EXPIRED',
      message: 'This invitation link has expired.',
      groupPreview: {
        name: group.name,
        initials: getGroupInitials(group.name),
      },
    };
  }

  if (invitation.maxUses && invitation.useCount >= invitation.maxUses) {
    return {
      ok: false,
      status: 410,
      code: 'INVITATION_EXHAUSTED',
      message: 'This invitation link has reached its maximum number of uses.',
      groupPreview: {
        name: group.name,
        initials: getGroupInitials(group.name),
      },
    };
  }

  const memberCount = await GroupMember.countDocuments({ groupId: group._id });
  const maxMembers = getGroupMaxMembers();
  const isFull = Boolean(maxMembers && memberCount >= maxMembers);

  return {
    ok: true,
    status: 200,
    invitation,
    group,
    memberCount,
    maxMembers,
    isFull,
    groupPreview: {
      name: group.name,
      description: group.description || '',
      initials: getGroupInitials(group.name),
      memberCount,
      ownerName: group.createdBy?.name || 'Group Admin',
      isFull,
    },
  };
}

/**
 * Creates a new active GroupInvitation for a group (optionally revoking prior active ones).
 */
async function createGroupInvitation({ groupId, createdBy, expiresInDays = null, revokeExisting = false, req = null }) {
  if (revokeExisting) {
    await GroupInvitation.updateMany(
      { groupId, status: 'active' },
      { $set: { status: 'revoked', revokedAt: new Date(), revokedBy: createdBy } }
    );
  }

  const rawToken = generateRawInvitationToken();
  const tokenHash = hashInvitationToken(rawToken);
  const tokenEncrypted = encryptInvitationToken(rawToken);
  const expiresAt =
    typeof expiresInDays === 'number' && expiresInDays > 0
      ? new Date(Date.now() + expiresInDays * 24 * 60 * 60 * 1000)
      : null;

  const doc = await GroupInvitation.create({
    groupId,
    tokenHash,
    tokenEncrypted,
    createdBy,
    status: 'active',
    expiresAt,
  });

  return {
    id: doc._id.toString(),
    status: doc.status,
    inviteUrl: buildInvitationUrl(rawToken, req),
    expiresAt: doc.expiresAt,
    createdAt: doc.createdAt,
    useCount: doc.useCount || 0,
  };
}

module.exports = {
  generateRawInvitationToken,
  hashInvitationToken,
  encryptInvitationToken,
  decryptInvitationToken,
  getFrontendBaseUrl,
  buildInvitationUrl,
  getGroupInitials,
  getGroupMaxMembers,
  validateInvitation,
  createGroupInvitation,
};
