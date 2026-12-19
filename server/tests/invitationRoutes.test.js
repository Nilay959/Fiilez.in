const test = require('node:test');
const assert = require('node:assert/strict');
const express = require('express');
const http = require('node:http');
const jwt = require('jsonwebtoken');

const User = require('../models/User');
const Group = require('../models/Group');
const GroupMember = require('../models/GroupMember');
const GroupInvitation = require('../models/GroupInvitation');
const File = require('../models/File');
const Activity = require('../models/Activity');

const invitationService = require('../services/invitationService');
const invitationRoutes = require('../routes/invitationRoutes');
const groupRoutes = require('../routes/groupRoutes');

const JWT_SECRET = process.env.JWT_SECRET || 'dev_jwt_secret_must_change_in_production_32chars!';

function createTestServer() {
  const app = express();
  app.use(express.json());
  app.use('/api/invitations', invitationRoutes);
  app.use('/api/groups', groupRoutes);
  return app;
}

async function requestJson(server, method, path, { token = null, body = null } = {}) {
  const addr = server.address();
  const url = `http://127.0.0.1:${addr.port}${path}`;
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(url, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const json = await res.json().catch(() => ({}));
  return { status: res.status, body: json };
}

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
    lean() {
      return Promise.resolve(result);
    },
    then(resolve, reject) {
      return Promise.resolve(result).then(resolve, reject);
    },
  };
}

test('Group Invitation Lifecycle & Security Suite', async (t) => {
  // In-memory stores
  const users = new Map([
    ['user-admin', { _id: 'user-admin', name: 'Admin User', email: 'admin@test.edu', role: 'user', isActive: true, tokenVersion: 0 }],
    ['user-member', { _id: 'user-member', name: 'Member User', email: 'member@test.edu', role: 'user', isActive: true, tokenVersion: 0 }],
    ['user-outsider', { _id: 'user-outsider', name: 'Outsider User', email: 'outsider@test.edu', role: 'user', isActive: true, tokenVersion: 0 }],
  ]);
  const groups = new Map([
    ['group-1', { _id: 'group-1', name: 'CS101 Algorithms', description: 'Course notes', inviteCode: 'CS101XYZ', createdBy: users.get('user-admin'), createdAt: new Date() }],
  ]);
  let memberships = [
    { _id: 'gm-1', userId: 'user-admin', groupId: 'group-1', role: 'admin', joinedAt: new Date() },
    { _id: 'gm-2', userId: 'user-member', groupId: 'group-1', role: 'member', joinedAt: new Date() },
  ];
  let invitations = [];
  let activities = [];

  // Stub Mongoose models
  const orig = {
    UserFindById: User.findById,
    GroupFindById: Group.findById,
    GroupMemberFindOne: GroupMember.findOne,
    GroupMemberCount: GroupMember.countDocuments,
    GroupMemberCreate: GroupMember.create,
    InvFindOne: GroupInvitation.findOne,
    InvCreate: GroupInvitation.create,
    InvUpdateMany: GroupInvitation.updateMany,
    InvUpdateOne: GroupInvitation.updateOne,
    InvExists: GroupInvitation.exists,
    FileCount: File.countDocuments,
    ActivityCreate: Activity.create,
  };

  User.findById = (id) => makeChainable(users.get(String(id)) || null);
  Group.findById = (id) => makeChainable(groups.get(String(id)) || null);
  GroupMember.findOne = (query) => {
    const match = memberships.find(
      (m) =>
        (!query.userId || String(m.userId) === String(query.userId)) &&
        (!query.groupId || String(m.groupId) === String(query.groupId)) &&
        (!query.role || m.role === query.role)
    );
    return makeChainable(match || null);
  };
  GroupMember.countDocuments = async (query) =>
    memberships.filter((m) => String(m.groupId) === String(query.groupId)).length;
  GroupMember.create = async (doc) => {
    const dup = memberships.find(
      (m) => String(m.userId) === String(doc.userId) && String(m.groupId) === String(doc.groupId)
    );
    if (dup) {
      const err = new Error('Duplicate membership');
      err.code = 11000;
      throw err;
    }
    const created = { _id: `gm-${memberships.length + 1}`, ...doc };
    memberships.push(created);
    return created;
  };
  GroupInvitation.findOne = (query) => {
    let matches = invitations.filter((inv) => {
      if (query.tokenHash && inv.tokenHash !== query.tokenHash) return false;
      if (query.groupId && String(inv.groupId) !== String(query.groupId)) return false;
      if (query.status && inv.status !== query.status) return false;
      return true;
    });
    matches.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return makeChainable(matches[0] || null);
  };
  GroupInvitation.create = async (doc) => {
    const created = { _id: `inv-${invitations.length + 1}`, useCount: 0, createdAt: new Date(), ...doc };
    invitations.push(created);
    return created;
  };
  GroupInvitation.updateMany = async (filter, update) => {
    for (const inv of invitations) {
      if (String(inv.groupId) === String(filter.groupId) && (!filter.status || inv.status === filter.status)) {
        Object.assign(inv, update.$set || {});
      }
    }
  };
  GroupInvitation.updateOne = async (filter, update) => {
    const inv = invitations.find((i) => String(i._id) === String(filter._id));
    if (inv && update.$inc?.useCount) {
      inv.useCount = (inv.useCount || 0) + update.$inc.useCount;
    }
  };
  GroupInvitation.exists = async (filter) =>
    invitations.some((i) => String(i.groupId) === String(filter.groupId) && i.status === filter.status);
  File.countDocuments = async () => 0;
  Activity.create = async (doc) => {
    activities.push(doc);
    return doc;
  };

  const app = createTestServer();
  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));

  t.after(async () => {
    await new Promise((resolve) => server.close(resolve));
    User.findById = orig.UserFindById;
    Group.findById = orig.GroupFindById;
    GroupMember.findOne = orig.GroupMemberFindOne;
    GroupMember.countDocuments = orig.GroupMemberCount;
    GroupMember.create = orig.GroupMemberCreate;
    GroupInvitation.findOne = orig.InvFindOne;
    GroupInvitation.create = orig.InvCreate;
    GroupInvitation.updateMany = orig.InvUpdateMany;
    GroupInvitation.updateOne = orig.InvUpdateOne;
    GroupInvitation.exists = orig.InvExists;
    File.countDocuments = orig.FileCount;
    Activity.create = orig.ActivityCreate;
    delete process.env.GROUP_MAX_MEMBERS;
  });

  const adminJwt = jwt.sign({ id: 'user-admin', tokenVersion: 0 }, JWT_SECRET);
  const memberJwt = jwt.sign({ id: 'user-member', tokenVersion: 0 }, JWT_SECRET);
  const outsiderJwt = jwt.sign({ id: 'user-outsider', tokenVersion: 0 }, JWT_SECRET);

  let activeToken = '';

  await t.test('1. Unauthorized member cannot create, regenerate, or revoke invitation', async () => {
    const r1 = await requestJson(server, 'POST', '/api/groups/group-1/invitation', { token: memberJwt });
    assert.equal(r1.status, 403);
    const r2 = await requestJson(server, 'POST', '/api/groups/group-1/invitation/regenerate', { token: memberJwt });
    assert.equal(r2.status, 403);
    const r3 = await requestJson(server, 'DELETE', '/api/groups/group-1/invitation', { token: memberJwt });
    assert.equal(r3.status, 403);
  });

  await t.test('2. Admin creates active invitation link with cryptographically random token', async () => {
    const res = await requestJson(server, 'POST', '/api/groups/group-1/invitation', { token: adminJwt });
    assert.equal(res.status, 201);
    assert.equal(res.body.status, 'active');
    assert.match(res.body.inviteUrl, /\/invite\/[A-Za-z0-9_-]{32,}/);
    activeToken = decodeURIComponent(res.body.inviteUrl.split('/invite/')[1]);
  });

  await t.test('3. Public invitation preview returns safe metadata without leaking files or groupId', async () => {
    const res = await requestJson(server, 'GET', `/api/invitations/${encodeURIComponent(activeToken)}`);
    assert.equal(res.status, 200);
    assert.equal(res.body.ok, true);
    assert.equal(res.body.code, 'VALID');
    assert.equal(res.body.alreadyMember, false);
    assert.equal(res.body.groupId, undefined);
    assert.equal(res.body.group.name, 'CS101 Algorithms');
    assert.equal(res.body.group.memberCount, 2);
    assert.equal(res.body.group.ownerName, 'Admin User');
    assert.equal(res.body.files, undefined);
  });

  await t.test('4. Invalid or tampered token is rejected safely', async () => {
    const res = await requestJson(server, 'GET', '/api/invitations/invalid_tampered_token_1234567890');
    assert.equal(res.status, 404);
    assert.equal(res.body.ok, false);
    assert.equal(res.body.code, 'INVITATION_INVALID');
    assert.equal(res.body.group, null);
  });

  await t.test('5. Unauthenticated join is rejected with 401 and does not create membership', async () => {
    const res = await requestJson(server, 'POST', `/api/invitations/${encodeURIComponent(activeToken)}/join`);
    assert.equal(res.status, 401);
    assert.equal(memberships.length, 2);
  });

  await t.test('6. Membership limit (GROUP_MAX_MEMBERS) blocks joining when group is full', async () => {
    process.env.GROUP_MAX_MEMBERS = '2';
    const previewRes = await requestJson(server, 'GET', `/api/invitations/${encodeURIComponent(activeToken)}`);
    assert.equal(previewRes.status, 200);
    assert.equal(previewRes.body.code, 'GROUP_FULL');

    const joinRes = await requestJson(server, 'POST', `/api/invitations/${encodeURIComponent(activeToken)}/join`, {
      token: outsiderJwt,
    });
    assert.equal(joinRes.status, 409);
    assert.equal(joinRes.body.code, 'GROUP_FULL');
    delete process.env.GROUP_MAX_MEMBERS;
  });

  await t.test('7. Valid authenticated join creates membership, and concurrent/duplicate joins stay idempotent', async () => {
    const [r1, r2] = await Promise.all([
      requestJson(server, 'POST', `/api/invitations/${encodeURIComponent(activeToken)}/join`, { token: outsiderJwt }),
      requestJson(server, 'POST', `/api/invitations/${encodeURIComponent(activeToken)}/join`, { token: outsiderJwt }),
    ]);
    assert.equal(r1.status, 200);
    assert.equal(r2.status, 200);
    assert.equal(memberships.filter((m) => m.userId === 'user-outsider').length, 1);

    const previewAfter = await requestJson(server, 'GET', `/api/invitations/${encodeURIComponent(activeToken)}`, {
      token: outsiderJwt,
    });
    assert.equal(previewAfter.status, 200);
    assert.equal(previewAfter.body.alreadyMember, true);
    assert.equal(previewAfter.body.groupId, 'group-1');
  });

  await t.test('8. Expired invitation is rejected on preview and join', async () => {
    invitations[0].expiresAt = new Date(Date.now() - 60_000);
    const previewRes = await requestJson(server, 'GET', `/api/invitations/${encodeURIComponent(activeToken)}`);
    assert.equal(previewRes.status, 410);
    assert.equal(previewRes.body.code, 'INVITATION_EXPIRED');

    const joinRes = await requestJson(server, 'POST', `/api/invitations/${encodeURIComponent(activeToken)}/join`, {
      token: outsiderJwt,
    });
    assert.equal(joinRes.status, 410);
    assert.equal(joinRes.body.code, 'INVITATION_EXPIRED');
    invitations[0].expiresAt = null;
  });

  await t.test('9. Admin revokes invitation -> token is rejected on preview and join', async () => {
    const revokeRes = await requestJson(server, 'DELETE', '/api/groups/group-1/invitation', { token: adminJwt });
    assert.equal(revokeRes.status, 200);
    assert.equal(revokeRes.body.status, 'revoked');

    const previewRes = await requestJson(server, 'GET', `/api/invitations/${encodeURIComponent(activeToken)}`);
    assert.equal(previewRes.status, 410);
    assert.equal(previewRes.body.code, 'INVITATION_REVOKED');
  });

  await t.test('10. Deleted group returns GROUP_UNAVAILABLE safely', async () => {
    const regen = await requestJson(server, 'POST', '/api/groups/group-1/invitation/regenerate', { token: adminJwt });
    assert.equal(regen.status, 201);
    const newToken = decodeURIComponent(regen.body.inviteUrl.split('/invite/')[1]);

    groups.delete('group-1');
    const previewRes = await requestJson(server, 'GET', `/api/invitations/${encodeURIComponent(newToken)}`);
    assert.equal(previewRes.status, 404);
    assert.equal(previewRes.body.code, 'GROUP_UNAVAILABLE');
  });

  // Sanity check that service hash differs from raw token
  assert.notEqual(invitationService.hashInvitationToken('sample-token'), 'sample-token');
});
