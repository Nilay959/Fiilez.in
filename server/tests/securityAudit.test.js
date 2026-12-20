const test = require('node:test');
const assert = require('node:assert/strict');
const express = require('express');
const http = require('node:http');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const { sanitizeInput, escapeRegex } = require('../config/security');
const User = require('../models/User');
const Group = require('../models/Group');
const GroupMember = require('../models/GroupMember');
const File = require('../models/File');
const Activity = require('../models/Activity');
const Hierarchy = require('../models/Hierarchy');

const authRoutes = require('../routes/authRoutes');
const adminRoutes = require('../routes/adminRoutes');
const hierarchyRoutes = require('../routes/hierarchyRoutes');

const JWT_SECRET = process.env.JWT_SECRET || 'dev_jwt_secret_must_change_in_production_32chars!';

function makeChainable(result) {
  return {
    populate() { return this; },
    sort() { return this; },
    select() { return this; },
    limit() { return this; },
    distinct() { return this; },
    lean() { return Promise.resolve(result); },
    then(resolve, reject) { return Promise.resolve(result).then(resolve, reject); },
  };
}

async function reqJson(server, method, path, { token = null, reauth = null, body = null } = {}) {
  const addr = server.address();
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;
  if (reauth) headers['X-Admin-Reauth'] = reauth;
  const res = await fetch(`http://127.0.0.1:${addr.port}${path}`, {
    method,
    headers,
    body: body !== null ? JSON.stringify(body) : undefined,
  });
  const json = await res.json().catch(() => ({}));
  return { status: res.status, body: json };
}

test('Comprehensive Security Regression Suite', async (t) => {
  const adminHash = await bcrypt.hash('AdminPass123!', 10);
  const userHash = await bcrypt.hash('UserPass123!', 10);

  const users = new Map([
    ['650000000000000000000001', { _id: '650000000000000000000001', name: 'Admin', email: 'admin@sec.edu', role: 'admin', password: adminHash, isActive: true, isVerified: true, tokenVersion: 0 }],
    ['650000000000000000000002', { _id: '650000000000000000000002', name: 'Normal User', email: 'user@sec.edu', role: 'user', password: userHash, isActive: true, isVerified: true, tokenVersion: 0, save: async function () { return this; } }],
  ]);

  const orig = {
    UserFindById: User.findById,
    UserFindOne: User.findOne,
    UserFind: User.find,
    UserCount: User.countDocuments,
    UserDistinct: User.distinct,
    GroupCount: Group.countDocuments,
    GroupDistinct: Group.distinct,
    FileCount: File.countDocuments,
    FileFind: File.find,
    FileAgg: File.aggregate,
    ActivityFind: Activity.find,
    ActivityCount: Activity.countDocuments,
    HierarchyFind: Hierarchy.find,
  };

  User.findById = (id) => makeChainable(users.get(String(id)) || null);
  User.findOne = (q) => {
    const email = typeof q?.email === 'string' ? q.email : null;
    const found = email ? Array.from(users.values()).find((u) => u.email === email) : null;
    return makeChainable(found || null);
  };
  User.find = () => makeChainable([]);
  User.countDocuments = async () => users.size;
  User.distinct = async () => Array.from(users.keys());
  Group.countDocuments = async () => 0;
  Group.distinct = async () => [];
  File.countDocuments = async () => 0;
  File.find = () => makeChainable([]);
  File.aggregate = async () => [];
  Activity.find = () => makeChainable([]);
  Activity.countDocuments = async () => 0;
  Hierarchy.find = () => makeChainable([]);

  const app = express();
  app.use(express.json());
  app.use(sanitizeInput);
  app.use('/api/auth', authRoutes);
  app.use('/api/admin', adminRoutes);
  app.use('/api/hierarchy', hierarchyRoutes);

  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));

  t.after(async () => {
    await new Promise((resolve) => server.close(resolve));
    User.findById = orig.UserFindById;
    User.findOne = orig.UserFindOne;
    User.find = orig.UserFind;
    User.countDocuments = orig.UserCount;
    User.distinct = orig.UserDistinct;
    Group.countDocuments = orig.GroupCount;
    Group.distinct = orig.GroupDistinct;
    File.countDocuments = orig.FileCount;
    File.find = orig.FileFind;
    File.aggregate = orig.FileAgg;
    Activity.find = orig.ActivityFind;
    Activity.countDocuments = orig.ActivityCount;
    Hierarchy.find = orig.HierarchyFind;
  });

  const adminJwt = jwt.sign({ id: '650000000000000000000001', role: 'admin', tokenVersion: 0 }, JWT_SECRET);
  const userJwt = jwt.sign({ id: '650000000000000000000002', role: 'user', tokenVersion: 0 }, JWT_SECRET);
  const forgedAdminClaimForNormalUser = jwt.sign({ id: '650000000000000000000002', role: 'admin', tokenVersion: 0 }, JWT_SECRET);
  const invalidSecretJwt = jwt.sign({ id: '650000000000000000000001', role: 'admin', tokenVersion: 0 }, 'wrong_secret_12345678901234567890');

  await t.test('1. NoSQL operator injection, SQL injection, and type coercion are rejected on /api/auth/login', async () => {
    const r1 = await reqJson(server, 'POST', '/api/auth/login', { body: { email: { $ne: null }, password: { $gt: '' } } });
    assert.equal(r1.status, 400);

    const r2 = await reqJson(server, 'POST', '/api/auth/login', { body: { email: ['admin@sec.edu'], password: 'UserPass123!' } });
    assert.equal(r2.status, 400);

    const r3 = await reqJson(server, 'POST', '/api/auth/login', { body: { email: "' OR '1'='1", password: "' OR '1'='1" } });
    assert.equal(r3.status, 401);
  });

  await t.test('2. escapeRegex neutralizes ReDoS / regex metacharacters', () => {
    const escaped = escapeRegex('a+b*(c)?[d]{1,2}^$|\\.');
    assert.equal(escaped, 'a\\+b\\*\\(c\\)\\?\\[d\\]\\{1,2\\}\\^\\$\\|\\\\\\.');
  });

  await t.test('3. Unauthenticated, normal-user, forged-JWT, and invalid-JWT requests to Admin APIs are rejected', async () => {
    const unauth = await reqJson(server, 'GET', '/api/admin/metrics');
    assert.equal(unauth.status, 401);

    const normalUser = await reqJson(server, 'GET', '/api/admin/metrics', { token: userJwt });
    assert.equal(normalUser.status, 403);

    const normalRoleChange = await reqJson(server, 'PUT', '/api/admin/users/650000000000000000000002/role', {
      token: userJwt,
      body: { role: 'admin' },
    });
    assert.equal(normalRoleChange.status, 403);

    const forgedClaim = await reqJson(server, 'GET', '/api/admin/metrics', { token: forgedAdminClaimForNormalUser });
    assert.equal(forgedClaim.status, 403);

    const badSig = await reqJson(server, 'GET', '/api/admin/metrics', { token: invalidSecretJwt });
    assert.equal(badSig.status, 401);
  });

  await t.test('4. Admin Re-Authentication: blocks admin endpoints without password verification, unlocks with valid password', async () => {
    const withoutReauth = await reqJson(server, 'GET', '/api/admin/metrics', { token: adminJwt });
    assert.equal(withoutReauth.status, 428);
    assert.equal(withoutReauth.body.reauthRequired, true);

    const wrongPwd = await reqJson(server, 'POST', '/api/admin/reauth', {
      token: adminJwt,
      body: { password: 'WrongPassword!' },
    });
    assert.equal(wrongPwd.status, 401);

    const goodPwd = await reqJson(server, 'POST', '/api/admin/reauth', {
      token: adminJwt,
      body: { password: 'AdminPass123!' },
    });
    assert.equal(goodPwd.status, 200);
    assert.ok(goodPwd.body.reauthToken);

    const unlocked = await reqJson(server, 'GET', '/api/admin/metrics', {
      token: adminJwt,
      reauth: goodPwd.body.reauthToken,
    });
    assert.equal(unlocked.status, 200);

    // Reauth token bound to admin cannot be used by normal user
    const crossUser = await reqJson(server, 'GET', '/api/admin/metrics', {
      token: userJwt,
      reauth: goodPwd.body.reauthToken,
    });
    assert.equal(crossUser.status, 403);

    // Revoking sessions (tokenVersion++) invalidates both old JWT and old reauthToken
    const adminRec = users.get('650000000000000000000001');
    adminRec.tokenVersion = 1;
    const oldJwtAfterLogoutAll = await reqJson(server, 'GET', '/api/admin/metrics', {
      token: adminJwt,
      reauth: goodPwd.body.reauthToken,
    });
    assert.equal(oldJwtAfterLogoutAll.status, 401);

    const newAdminJwt = jwt.sign({ id: '650000000000000000000001', role: 'admin', tokenVersion: 1 }, JWT_SECRET);
    const oldReauthAfterRelogin = await reqJson(server, 'GET', '/api/admin/metrics', {
      token: newAdminJwt,
      reauth: goodPwd.body.reauthToken,
    });
    assert.equal(oldReauthAfterRelogin.status, 428);
    adminRec.tokenVersion = 0;

    // Deactivated admin is blocked even with valid JWT + reauthToken
    adminRec.isActive = false;
    const deactivatedAdmin = await reqJson(server, 'GET', '/api/admin/metrics', {
      token: adminJwt,
      reauth: goodPwd.body.reauthToken,
    });
    assert.equal(deactivatedAdmin.status, 403);
    adminRec.isActive = true;
  });

  await t.test('5. Profile update cannot escalate role or overwrite password without currentPassword', async () => {
    const noCurPwd = await reqJson(server, 'PUT', '/api/auth/profile', {
      token: userJwt,
      body: { password: 'NewStrongPassword123!', role: 'admin' },
    });
    assert.equal(noCurPwd.status, 400);

    const withCurPwd = await reqJson(server, 'PUT', '/api/auth/profile', {
      token: userJwt,
      body: { name: 'Updated Name', role: 'admin' },
    });
    assert.equal(withCurPwd.status, 200);
    assert.equal(withCurPwd.body.user.role, 'user');
    assert.equal(users.get('650000000000000000000002').role, 'user');
  });

  await t.test('6. /api/hierarchy requires authentication', async () => {
    const unauth = await reqJson(server, 'GET', '/api/hierarchy');
    assert.equal(unauth.status, 401);

    const authed = await reqJson(server, 'GET', '/api/hierarchy', { token: userJwt });
    assert.equal(authed.status, 200);
  });
});
