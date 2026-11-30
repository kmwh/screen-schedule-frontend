import test from 'node:test';
import assert from 'node:assert/strict';
import { parseDriveApiError } from '../src/features/google-sync/services/googleDrive.js';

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
