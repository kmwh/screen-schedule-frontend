import test from 'node:test';
import assert from 'node:assert/strict';
import {
  parseDriveApiError,
  createDriveError,
  loadFromGoogleDrive,
} from '../src/features/google-sync/services/googleDrive.js';

test('parseDriveApiError maps 401 and 403 Drive errors to actionable Korean messages', () => {
  const msg401 = parseDriveApiError(401, JSON.stringify({ error: { message: 'Invalid credential' } }));
  assert.match(msg401, /토큰이 만료/);

  const msgDisabled = parseDriveApiError(
    403,
    JSON.stringify({ error: { errors: [{ reason: 'accessNotConfigured' }], message: 'API disabled' } })
  );
  assert.match(msgDisabled, /Google Drive API/);

  const msgScope = parseDriveApiError(
    403,
    JSON.stringify({ error: { errors: [{ reason: 'insufficientPermissions' }] } })
  );
  assert.match(msgScope, /권한이 부족/);

  const msgGeneric = parseDriveApiError(500, 'Internal failure');
  assert.match(msgGeneric, /500/);
});

test('createDriveError attaches structured HTTP status and auth flag', () => {
  const err401 = createDriveError(401, JSON.stringify({ error: { message: 'Invalid credential' } }));
  assert.equal(err401.status, 401);
  assert.equal(err401.isAuthError, true);
  assert.match(err401.message, /토큰이 만료/);

  const err403 = createDriveError(403, JSON.stringify({ error: { message: 'Forbidden' } }));
  assert.equal(err403.status, 403);
  assert.equal(err403.isAuthError, false);
});

test('loadFromGoogleDrive propagates HTTP 401 instead of swallowing it as empty data', async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => ({
    ok: false,
    status: 401,
    text: async () => JSON.stringify({ error: { message: 'Invalid Credentials' } }),
  });

  try {
    await assert.rejects(
      () => loadFromGoogleDrive('expired-token'),
      (err) => err.status === 401 && err.isAuthError === true
    );
  } finally {
    globalThis.fetch = originalFetch;
  }
});
