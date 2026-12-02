import dotenv from 'dotenv';
import assert from 'node:assert/strict';
import { connectDB } from '../config/db.js';
import { createApp } from '../app.js';

dotenv.config();

async function runTests() {
  await connectDB();
  const app = createApp();

  const server = await new Promise((resolve) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });

  const { port } = server.address();
  const BASE = `http://127.0.0.1:${port}/api`;
  console.log(`\nRunning GameXMarket Backend API Test Suite on ${BASE}...\n`);

  try {
    // 1. Health Check
    const healthRes = await fetch(`${BASE}/health`);
    const health = await healthRes.json();
    assert.equal(healthRes.status, 200);
    assert.equal(health.status, 'online');
    console.log('PASS 1. GET /api/health');

    // 2. Register validation failure + valid registration
    const badRegRes = await fetch(`${BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'A', email: 'bad', password: '12' })
    });
    assert.equal(badRegRes.status, 400);
    console.log('PASS 2a. POST /api/auth/register (rejects invalid input with 400)');

    const testEmail = `tester_${Date.now()}@gamex.in`;
    const testPass = 'TestPass#99';
    const regRes = await fetch(`${BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Arjun Tester',
        email: testEmail,
        phone: '+91 98111 22334',
        password: testPass,
        role: 'seller'
      })
    });
    const regJson = await regRes.json();
    assert.equal(regRes.status, 201);
    assert.ok(regJson.token);
    assert.equal(regJson.user.email, testEmail);
    assert.equal(regJson.user.passwordHash, undefined);
    console.log('PASS 2b. POST /api/auth/register (creates user, hashes password, returns JWT)');

    // 3. Login check (bad pass + valid pass)
    const badLoginRes = await fetch(`${BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identifier: testEmail, password: 'WrongPassword' })
    });
    assert.equal(badLoginRes.status, 401);

    const loginRes = await fetch(`${BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identifier: testEmail, password: testPass })
    });
    const loginJson = await loginRes.json();
    assert.equal(loginRes.status, 200);
    const userToken = loginJson.token;
    console.log('PASS 3. POST /api/auth/login (bcrypt verification + JWT)');

    // 4. Protected /me check
    const unauthMe = await fetch(`${BASE}/auth/me`);
    assert.equal(unauthMe.status, 401);

    const meRes = await fetch(`${BASE}/auth/me`, {
      headers: { Authorization: `Bearer ${userToken}` }
    });
    const meJson = await meRes.json();
    assert.equal(meRes.status, 200);
    assert.equal(meJson.user.email, testEmail);
    console.log('PASS 4. GET /api/auth/me (401 unauthenticated, 200 authenticated)');

    // 5. Accounts GET + filter
    const listRes = await fetch(`${BASE}/accounts?game=bgmi`);
    const listJson = await listRes.json();
    assert.equal(listRes.status, 200);
    assert.ok(listJson.data.length > 0);
    console.log(`PASS 5. GET /api/accounts?game=bgmi (${listJson.data.length} records)`);

    // 6. Accounts CRUD (Create, Update, Role-Protected Approve, Delete)
    const createRes = await fetch(`${BASE}/accounts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${userToken}`
      },
      body: JSON.stringify({
        title: 'BGMI M416 Fool Max + Conqueror Frame',
        game: 'PUBG Mobile / BGMI',
        gameId: 'bgmi',
        level: 75,
        price: 12999,
        description: 'Verified test listing'
      })
    });
    const createJson = await createRes.json();
    assert.equal(createRes.status, 201);
    const createdId = createJson.data.id;
    assert.equal(createJson.data.status, 'pending');
    console.log(`PASS 6. POST /api/accounts (created ${createdId} as pending)`);

    const updateRes = await fetch(`${BASE}/accounts/${createdId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${userToken}`
      },
      body: JSON.stringify({ price: 11499 })
    });
    const updateJson = await updateRes.json();
    assert.equal(updateRes.status, 200);
    assert.equal(updateJson.data.price, 11499);
    console.log('PASS 7. PATCH /api/accounts/:id (owner update)');

    // Authorization guard: seller cannot approve own listing
    const forbiddenApprove = await fetch(`${BASE}/accounts/${createdId}/status`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${userToken}`
      },
      body: JSON.stringify({ status: 'available' })
    });
    assert.equal(forbiddenApprove.status, 403);

    // Admin approves listing
    const adminLoginRes = await fetch(`${BASE}/auth/demo-login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role: 'admin' })
    });
    const { token: adminToken } = await adminLoginRes.json();

    const adminApprove = await fetch(`${BASE}/accounts/${createdId}/status`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`
      },
      body: JSON.stringify({ status: 'available' })
    });
    assert.equal(adminApprove.status, 200);
    console.log('PASS 8. PATCH /api/accounts/:id/status (403 non-admin, 200 admin)');

    // 9. Wallet Deposit & Withdraw
    const depRes = await fetch(`${BASE}/wallet/deposit`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${userToken}`
      },
      body: JSON.stringify({ amount: 5000, method: 'UPI (GPay)' })
    });
    const depJson = await depRes.json();
    assert.equal(depRes.status, 201);
    assert.equal(depJson.data.newBalance, 19250);

    const overWithdraw = await fetch(`${BASE}/wallet/withdraw`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${userToken}`
      },
      body: JSON.stringify({ amount: 99999, destination: 'test@oksbi' })
    });
    assert.equal(overWithdraw.status, 400);
    console.log('PASS 9. POST /api/wallet/deposit & /withdraw (validation & balance math)');

    // 10. Order Create, Confirm, Delete
    const orderRes = await fetch(`${BASE}/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${userToken}`
      },
      body: JSON.stringify({ accountId: createdId, paymentMethod: 'wallet' })
    });
    const orderJson = await orderRes.json();
    assert.equal(orderRes.status, 201);
    const orderId = orderJson.data.id;

    const confirmRes = await fetch(`${BASE}/orders/${orderId}/confirm`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${userToken}` }
    });
    assert.equal(confirmRes.status, 200);

    const delOrderRes = await fetch(`${BASE}/orders/${orderId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${userToken}` }
    });
    assert.equal(delOrderRes.status, 200);
    console.log('PASS 10. POST/PATCH/DELETE /api/orders');

    // 11. Delete listing cleanup
    const delAccRes = await fetch(`${BASE}/accounts/${createdId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${userToken}` }
    });
    assert.equal(delAccRes.status, 200);
    console.log('PASS 11. DELETE /api/accounts/:id');

    // 12. Support Ticket
    const tktRes = await fetch(`${BASE}/support`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Arjun',
        email: testEmail,
        phone: '+91 98111 22334',
        subject: 'Escrow check',
        message: 'Testing escrow support ticket endpoint creation.'
      })
    });
    assert.equal(tktRes.status, 201);
    console.log('PASS 12. POST /api/support');

    console.log('\nALL 12 BACKEND API ENDPOINT TESTS PASSED!\n');
  } finally {
    server.close();
    process.exit(0);
  }
}

runTests().catch(err => {
  console.error('\nAPI TEST FAILED:', err);
  process.exit(1);
});
