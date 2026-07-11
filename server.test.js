const test = require('node:test');
const assert = require('node:assert/strict');
const { app } = require('../server');

const request = async (path, options = {}) => {
  const http = require('http');
  const server = app.listen(0);
  try {
    const address = server.address();
    const baseUrl = `http://127.0.0.1:${address.port}`;
    const res = await fetch(`${baseUrl}${path}`, options);
    const body = await res.text();
    return { res, body };
  } finally {
    server.close();
  }
};

test('health endpoint responds successfully', async () => {
  const { res, body } = await request('/api/health');
  assert.equal(res.status, 200);
  assert.match(body, /Groundwater Predictor API is running/);
});

test('protected prediction list requires authentication', async () => {
  const { res, body } = await request('/api/predictions');
  assert.equal(res.status, 401);
  assert.match(body, /Not authorized/);
});
