# Google Drive Sync Protocol Reference

## Environment & Script Loading

- `index.html` loads `https://accounts.google.com/gsi/client` (`async defer`).
- `vite.config.js` sets `envPrefix: ['VITE_', 'GOOGLE_']`.
- `getStoredClientId()` resolves `import.meta.env.GOOGLE_CLIENT_ID || import.meta.env.VITE_GOOGLE_CLIENT_ID` with a fallback client ID.

## Drive Storage Contract

- Folder name: `deskcanvas` (`mimeType: 'application/vnd.google-apps.folder'`).
- File name: `deskcanvas_data.json` (`mimeType: 'application/json'`).
- Endpoints used:
  - Search folder/file: `GET https://www.googleapis.com/drive/v3/files?q=...&spaces=drive`
  - Create folder/file metadata: `POST https://www.googleapis.com/drive/v3/files`
  - Upload/update JSON media: `PATCH https://www.googleapis.com/upload/drive/v3/files/{fileId}?uploadType=media`
  - Download JSON media: `GET https://www.googleapis.com/drive/v3/files/{fileId}?alt=media`

## Token Lifecycle & Recovery

1. **Expiry Buffer**: `isTokenExpired(60)` treats tokens with `< 60s` remaining as expired.
2. **Heartbeat**: While `user` is logged in, an interval runs every `30s`; if `isTokenExpiringSoon(300)` is true, it calls `refreshAccessToken(true)` (`prompt: ''`).
3. **Deduplication**: Concurrent refresh callers await the same `refreshingPromiseRef.current`.
4. **401 Auto-Retry**: Both `saveToDrive` and `loadFromDrive` catch `401` responses, perform a silent token refresh, and retry the Drive request once before surfacing an error and opening `GoogleAuthModal`.
5. **404 Recovery**: If `PATCH` to an existing `fileId` returns `404` (file manually deleted by user), `saveToGoogleDrive` falls through to `createNewDriveFile`.

## Error Mapping (`parseDriveApiError`)

- `401` / `authError`: Prompts re-login in sidebar.
- `403` + `accessNotConfigured`: Guides enabling Google Drive API in Google Cloud Console.
- `403` + `insufficientPermissions`: Guides re-authenticating with the Drive file/folder permission checkbox checked.
