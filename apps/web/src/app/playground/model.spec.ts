import assert from 'node:assert/strict';
import test from 'node:test';
import { checks, evaluate } from './model.ts';

test('owner-only policy preserves valid access and denies cross-user access', () => {
  const rows = checks(true);
  assert.equal(rows.length, 6);
  assert.ok(rows.every((row) => row.passed));
  assert.equal(rows.filter((row) => row.actual === 200).length, 2);
  assert.equal(rows.filter((row) => row.actual === 403).length, 2);
  assert.equal(rows.filter((row) => row.actual === 401).length, 2);
});
test('missing ownership check reveals both cross-user mistakes without bypassing sign-in', () => {
  const rows = checks(false);
  assert.equal(rows.filter((row) => !row.passed).length, 2);
  assert.ok(rows.filter((row) => row.identity === 'guest').every((row) => row.actual === 401));
});
test('unknown documents cannot accidentally return content', () => {
  assert.equal(
    evaluate({ identity: 'mira', documentId: '999', enforceOwnership: false }).status,
    404,
  );
});
