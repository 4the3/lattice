import assert from 'node:assert/strict';
import test from 'node:test';
import { createApp } from '../dist/bootstrap.js';

test('health reports only process health and does not claim database readiness', async () => {
  const app = await createApp();
  try {
    await app.listen(0, '127.0.0.1');
    const response = await fetch(`${await app.getUrl()}/api/health`);
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('cache-control'), 'no-store');
    assert.deepEqual(await response.json(), {
      status: 'ok',
      service: 'api',
      database: 'not-connected',
    });
    assert.equal((await fetch(`${await app.getUrl()}/api/missing`)).status, 404);
  } finally {
    await app.close();
  }
});
