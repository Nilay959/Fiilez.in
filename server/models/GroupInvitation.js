const mongoose = require('mongoose');

const groupInvitationSchema = new mongoose.Schema({
  groupId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Group',
    required: true,
    index: true,
  },
  tokenHash: {
    type: String,
    required: true,
    unique: true,
    index: true,
  },
  tokenEncrypted: {
    type: String,
    required: true,
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  status: {
    type: String,
    enum: ['active', 'revoked'],
    default: 'active',
    index: true,
  },
  expiresAt: {
    type: Date,
    default: null,
  },
  revokedAt: {
    type: Date,
    default: null,
  },
  revokedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null,
  },
  maxUses: {
    type: Number,
    default: null,
  },
  useCount: {
    type: Number,
    default: 0,
  },
}, { timestamps: true });

groupInvitationSchema.index({ groupId: 1, status: 1 });

module.exports = mongoose.model('GroupInvitation', groupInvitationSchema);
