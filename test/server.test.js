import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import app from '../src/server.js';

let server;
let url;

before(async () => {
  await new Promise((resolve) => {
    server = app.listen(0, resolve); // 0 = valfri ledig port
  });
  url = `http://localhost:${server.address().port}`;
});

after(() => server.close());

test('health svarar ok', async () => {
  const res = await fetch(`${url}/api/health`);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { status: 'ok' });
});

test('frågorna går att hämta utan facit', async () => {
  const res = await fetch(`${url}/api/questions`);
  assert.equal(res.status, 200);
  const questions = await res.json();
  assert.ok(questions.length > 0);
  assert.equal(questions[0].correct, undefined);
});

test('svar på en fråga som inte finns ger 404', async () => {
  const res = await fetch(`${url}/api/answer`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ questionId: 999999, choice: 0 }),
  });
  assert.equal(res.status, 404);
});