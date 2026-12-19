const express = require('express');
const jwt = require('jsonwebtoken');
const rateLimit = require('express-rate-limit');
const router = express.Router();

const User = require('../models/User');
const GroupMember = require('../models/GroupMember');
const GroupInvitation = require('../models/GroupInvitation');
const File = require('../models/File');
const Activity = require('../models/Activity');
const { requireAuth } = require('../middleware/auth');
const { validateInvitation } = require('../services/invitationService');

const inviteLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 60,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many invitation requests. Please wait a few minutes and try again.' },
});

async function getOptionalAuthenticatedUserId(req) {
  try {
    const authHeader = req.headers?.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
    const token = authHeader.split(' ')[1];
    if (!token) return null;

    const JWT_SECRET = process.env.JWT_SECRET || 'dev_jwt_secret_must_change_in_production_32chars!';
    const decoded = jwt.verify(token, JWT_SECRET);
    if (!decoded?.id) return null;

    const user = await User.findById(decoded.id).select('_id isActive tokenVersion').lean();
    if (!user || user.isActive === false) return null;

    const currentTokenVersion = user.tokenVersion || 0;
    if (currentTokenVersion > 0 && decoded.tokenVersion !== currentTokenVersion) {
      return null;
    }

    return user._id.toString();
  } catch {
    return null;
  }
}

// 1. Public Invitation Preview (safe metadata only, never auto-joins)
router.get('/:token', inviteLimiter, async (req, res) => {
  try {
    const validation = await validateInvitation(req.params.token);
    if (!validation.ok) {
      return res.status(validation.status).json({
        ok: false,
        code: validation.code,
        message: validation.message,
        group: validation.groupPreview || null,
      });
    }

    const optionalUserId = await getOptionalAuthenticatedUserId(req);
    let alreadyMember = false;
    if (optionalUserId) {
      const existing = await GroupMember.findOne({
        userId: optionalUserId,
        groupId: validation.group._id,
      }).lean();
      alreadyMember = Boolean(existing);
    }

    return res.status(200).json({
      ok: true,
      code: validation.isFull && !alreadyMember ? 'GROUP_FULL' : 'VALID',
      alreadyMember,
      groupId: alreadyMember ? validation.group._id.toString() : undefined,
      expiresAt: validation.invitation.expiresAt || null,
      group: validation.groupPreview,
    });
  } catch (error) {
    console.error('[Invitation Preview] Error:', error);
    return res.status(500).json({
      ok: false,
      code: 'SERVER_ERROR',
      message: 'Unable to load invitation details right now. Please try again.',
    });
  }
});

// 2. Explicit Authenticated Join via Invitation Token (POST only)
router.post('/:token/join', requireAuth, inviteLimiter, async (req, res) => {
  try {
    const validation = await validateInvitation(req.params.token);
    if (!validation.ok) {
      return res.status(validation.status).json({
        ok: false,
        code: validation.code,
        message: validation.message,
      });
    }

    const group = validation.group;

    // Check existing membership first
    const existingMember = await GroupMember.findOne({
      userId: req.user.id,
      groupId: group._id,
    }).lean();

    if (existingMember) {
      return res.status(200).json({
        ok: true,
        alreadyMember: true,
        message: `You are already a member of "${group.name}".`,
        group: {
          _id: group._id,
          id: group._id.toString(),
          name: group.name,
          description: group.description || '',
          inviteCode: group.inviteCode,
          role: existingMember.role,
        },
      });
    }

    if (validation.isFull) {
      return res.status(409).json({
        ok: false,
        code: 'GROUP_FULL',
        message: 'This group has reached its maximum member limit.',
      });
    }

    // Create membership atomically (unique index on { userId, groupId } prevents races)
    try {
      await GroupMember.create({
        userId: req.user.id,
        groupId: group._id,
        role: 'member',
        joinedAt: new Date(),
      });
    } catch (createErr) {
      if (createErr?.code === 11000) {
        return res.status(200).json({
          ok: true,
          alreadyMember: true,
          message: `You are already a member of "${group.name}".`,
          group: {
            _id: group._id,
            id: group._id.toString(),
            name: group.name,
            description: group.description || '',
            inviteCode: group.inviteCode,
            role: 'member',
          },
        });
      }
      throw createErr;
    }

    // Increment invitation usage counter & log activity
    await Promise.all([
      GroupInvitation.updateOne(
        { _id: validation.invitation._id },
        { $inc: { useCount: 1 } }
      ).catch(() => {}),
      Activity.create({
        userId: req.user.id,
        groupId: group._id,
        action: 'joined_group',
        details: `${req.user.name || 'A new member'} joined the group via invite link`,
      }).catch(() => {}),
    ]);

    const [memberCount, fileCount] = await Promise.all([
      GroupMember.countDocuments({ groupId: group._id }),
      File.countDocuments({
        groupId: group._id,
        $or: [
          { uploadStatus: 'ready' },
          { uploadStatus: { $exists: false } },
          { uploadStatus: null },
        ],
      }),
    ]);

    return res.status(200).json({
      ok: true,
      alreadyMember: false,
      message: `Successfully joined "${group.name}".`,
      group: {
        _id: group._id,
        id: group._id.toString(),
        name: group.name,
        description: group.description || '',
        inviteCode: group.inviteCode,
        createdBy: group.createdBy?._id || group.createdBy,
        createdAt: group.createdAt,
        role: 'member',
        memberCount,
        fileCount,
      },
    });
  } catch (error) {
    console.error('[Invitation Join] Error:', error);
    return res.status(500).json({
      ok: false,
      code: 'SERVER_ERROR',
      message: 'Failed to join group. Please try again.',
    });
  }
});

module.exports = router;
