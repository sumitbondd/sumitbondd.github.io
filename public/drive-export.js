import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.1.0/firebase-app.js';
import {
  getAuth,
  signInWithPopup,
  GoogleAuthProvider,
  onAuthStateChanged,
  signOut
} from 'https://www.gstatic.com/firebasejs/11.1.0/firebase-auth.js';

const SCOPES = [
  'https://www.googleapis.com/auth/drive',
  'https://www.googleapis.com/auth/drive.activity',
  'https://www.googleapis.com/auth/drive.activity.readonly',
  'https://www.googleapis.com/auth/drive.appdata',
  'https://www.googleapis.com/auth/drive.apps.readonly',
  'https://www.googleapis.com/auth/drive.file',
  'https://www.googleapis.com/auth/drive.install',
  'https://www.googleapis.com/auth/drive.meet.readonly',
  'https://www.googleapis.com/auth/drive.metadata',
  'https://www.googleapis.com/auth/drive.metadata.readonly',
  'https://www.googleapis.com/auth/drive.photos.readonly',
  'https://www.googleapis.com/auth/drive.readonly',
  'https://www.googleapis.com/auth/drive.scripts'
];

let auth = null;
let provider = null;
let firebaseReady = false;
let isSigningIn = false;
/* In-memory token cache only — never persisted in localStorage or sessionStorage. */
let cachedAccessToken = null;
let currentUser = null;

let modalEl = null;
let triggerBtn = null;
let isCheckingAuth = true;
let needsAuth = true;
let exportMode = 'static';
let authNotice = '';
let statusMessage = '';
let statusTone = 'neutral';
let isBusy = false;
let uploadedLink = null;
let driveFiles = [];
let isLoadingFiles = false;
let filesError = '';
let pendingConfirm = null;

function formatBytes(bytes) {
  const n = Number(bytes);
  if (!Number.isFinite(n) || n <= 0) return '—';
  if (n < 1024 * 1024) return (n / 1024).toFixed(0) + ' KB';
  return (n / (1024 * 1024)).toFixed(2) + ' MB';
}

function formatDate(iso) {
  if (!iso) return '';
  try {
    return new Intl.DateTimeFormat('en-GB', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(iso));
  } catch (_err) {
    return '';
  }
}

function buildZipFilename(mode) {
  const stamp = new Date().toISOString().slice(0, 10);
  return mode === 'full'
    ? `sumit-portfolio-full-${stamp}.zip`
    : `sumit-portfolio-pages-${stamp}.zip`;
}

function createGoogleButton(onClick, disabled) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'gsi-material-button';
  btn.disabled = !!disabled;
  btn.innerHTML =
    '<div class="gsi-material-button-state"></div>' +
    '<div class="gsi-material-button-content-wrapper">' +
      '<div class="gsi-material-button-icon">' +
        '<svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" style="display:block;">' +
          '<path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>' +
          '<path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>' +
          '<path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>' +
          '<path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>' +
          '<path fill="none" d="M0 0h48v48H0z"></path>' +
        '</svg>' +
      '</div>' +
      '<span class="gsi-material-button-contents">' +
        (disabled ? 'Connecting…' : 'Sign in with Google') +
      '</span>' +
    '</div>';
  btn.addEventListener('click', onClick);
  return btn;
}

async function initFirebaseAuth() {
  try {
    const res = await fetch('/api/firebase-config', { cache: 'no-store' });
    if (!res.ok) {
      isCheckingAuth = false;
      needsAuth = true;
      renderModal();
      return;
    }
    const cfg = await res.json();
    const app = initializeApp(cfg);
    auth = getAuth(app);
    provider = new GoogleAuthProvider();
    SCOPES.forEach((scope) => provider.addScope(scope));
    firebaseReady = true;

    onAuthStateChanged(auth, (user) => {
      if (user) {
        if (cachedAccessToken) {
          currentUser = user;
          needsAuth = false;
          isCheckingAuth = false;
          renderModal();
        } else if (!isSigningIn) {
          cachedAccessToken = null;
          currentUser = null;
          needsAuth = true;
          isCheckingAuth = false;
          renderModal();
        }
      } else {
        cachedAccessToken = null;
        currentUser = null;
        driveFiles = [];
        needsAuth = true;
        isCheckingAuth = false;
        renderModal();
      }
    });
  } catch (err) {
    console.error('Firebase init error:', err);
    isCheckingAuth = false;
    needsAuth = true;
    renderModal();
  }
}

async function handleGoogleSignIn() {
  if (!firebaseReady || !auth || !provider) {
    authNotice = 'Google Drive sign-in is only available while running the app server.';
    renderModal();
    return;
  }
  isSigningIn = true;
  authNotice = '';
  renderModal();
  try {
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential || !credential.accessToken) {
      throw new Error('Missing Google Drive access token.');
    }
    cachedAccessToken = credential.accessToken;
    currentUser = result.user;
    needsAuth = false;
    isCheckingAuth = false;
    renderModal();
    await fetchDriveBackups();
  } catch (err) {
    console.error('Sign in failed:', err);
    authNotice = 'Sign-in was cancelled or blocked. Please allow pop-ups and try again.';
  } finally {
    isSigningIn = false;
    renderModal();
  }
}

async function handleSignOut() {
  if (auth) {
    try {
      await signOut(auth);
    } catch (_err) {}
  }
  cachedAccessToken = null;
  currentUser = null;
  driveFiles = [];
  uploadedLink = null;
  statusMessage = '';
  pendingConfirm = null;
  needsAuth = true;
  renderModal();
}

function handleUnauthorized() {
  cachedAccessToken = null;
  needsAuth = true;
  authNotice = 'Your Google Drive session expired. Sign in again to continue.';
  renderModal();
}

async function fetchDriveBackups() {
  if (!cachedAccessToken) return;
  isLoadingFiles = true;
  filesError = '';
  renderModal();
  try {
    const query = encodeURIComponent("name contains 'sumit-portfolio' and trashed = false");
    const fields = encodeURIComponent('files(id,name,size,modifiedTime,webViewLink)');
    const res = await fetch(
      `https://www.googleapis.com/drive/v3/files?q=${query}&fields=${fields}&orderBy=modifiedTime%20desc&pageSize=6`,
      {
        headers: { Authorization: `Bearer ${cachedAccessToken}` }
      }
    );
    if (res.status === 401) {
      handleUnauthorized();
      return;
    }
    if (!res.ok) {
      throw new Error(`Drive API error (${res.status})`);
    }
    const json = await res.json();
    driveFiles = Array.isArray(json.files) ? json.files : [];
  } catch (err) {
    console.error('Failed to list Drive backups:', err);
    filesError = 'Could not load existing Drive backups. Try refreshing.';
  } finally {
    isLoadingFiles = false;
    renderModal();
  }
}

async function downloadLocalZip() {
  if (isBusy) return;
  isBusy = true;
  statusTone = 'neutral';
  statusMessage = 'Packaging portfolio zip…';
  renderModal();
  try {
    const res = await fetch(`/api/export-zip?mode=${encodeURIComponent(exportMode)}`, {
      cache: 'no-store'
    });
    if (!res.ok) throw new Error('Zip generation failed');
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = buildZipFilename(exportMode);
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
    statusTone = 'success';
    statusMessage = `Downloaded ${buildZipFilename(exportMode)} (${formatBytes(blob.size)}).`;
  } catch (err) {
    console.error('Local zip export failed:', err);
    statusTone = 'error';
    statusMessage = 'Could not generate zip archive. Make sure the app server is running.';
  } finally {
    isBusy = false;
    renderModal();
  }
}

async function executeDriveUpload() {
  if (!cachedAccessToken || isBusy) return;
  pendingConfirm = null;
  isBusy = true;
  uploadedLink = null;
  statusTone = 'neutral';
  statusMessage = 'Step 1/2: Zipping portfolio files…';
  renderModal();

  try {
    const zipRes = await fetch(`/api/export-zip?mode=${encodeURIComponent(exportMode)}`, {
      cache: 'no-store'
    });
    if (!zipRes.ok) throw new Error('Failed to package zip archive.');
    const blob = await zipRes.blob();
    const filename = buildZipFilename(exportMode);

    statusMessage = `Step 2/2: Uploading ${filename} (${formatBytes(blob.size)}) to Google Drive…`;
    renderModal();

    const metadata = {
      name: filename,
      mimeType: 'application/zip',
      description:
        exportMode === 'full'
          ? 'Full source backup of Sumit Yadav interactive portfolio.'
          : 'GitHub Pages static site bundle (public/) for sumitbondd.github.io.'
    };

    const initRes = await fetch(
      'https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&fields=id,name,size,modifiedTime,webViewLink',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${cachedAccessToken}`,
          'Content-Type': 'application/json; charset=UTF-8',
          'X-Upload-Content-Type': 'application/zip',
          'X-Upload-Content-Length': String(blob.size)
        },
        body: JSON.stringify(metadata)
      }
    );

    if (initRes.status === 401) {
      handleUnauthorized();
      return;
    }
    if (!initRes.ok) {
      throw new Error(`Drive upload init failed (${initRes.status})`);
    }

    const uploadUrl = initRes.headers.get('Location');
    if (!uploadUrl) {
      throw new Error('Missing resumable upload session URL.');
    }

    const putRes = await fetch(uploadUrl, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/zip'
      },
      body: blob
    });

    if (putRes.status === 401) {
      handleUnauthorized();
      return;
    }
    if (!putRes.ok) {
      throw new Error(`Drive upload failed (${putRes.status})`);
    }

    const uploaded = await putRes.json();
    uploadedLink = uploaded.webViewLink || null;
    statusTone = 'success';
    statusMessage = `Uploaded ${uploaded.name || filename} (${formatBytes(uploaded.size || blob.size)}) to Google Drive.`;
    await fetchDriveBackups();
  } catch (err) {
    console.error('Drive upload error:', err);
    statusTone = 'error';
    statusMessage = err && err.message ? err.message : 'Upload to Google Drive failed.';
  } finally {
    isBusy = false;
    renderModal();
  }
}

async function executeDeleteFile(file) {
  if (!cachedAccessToken || !file || isBusy) return;
  pendingConfirm = null;
  isBusy = true;
  statusTone = 'neutral';
  statusMessage = `Removing ${file.name} from Google Drive…`;
  renderModal();
  try {
    const res = await fetch(`https://www.googleapis.com/drive/v3/files/${encodeURIComponent(file.id)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${cachedAccessToken}` }
    });
    if (res.status === 401) {
      handleUnauthorized();
      return;
    }
    if (!res.ok) throw new Error(`Delete failed (${res.status})`);
    statusTone = 'success';
    statusMessage = `Deleted ${file.name} from Google Drive.`;
    await fetchDriveBackups();
  } catch (err) {
    console.error('Delete file error:', err);
    statusTone = 'error';
    statusMessage = 'Could not delete the file from Google Drive.';
  } finally {
    isBusy = false;
    renderModal();
  }
}

function renderModal() {
  if (!modalEl || modalEl.hidden) return;
  modalEl.innerHTML = '';

  const card = document.createElement('div');
  card.className = 'drive-card';

  const header = document.createElement('div');
  header.className = 'drive-header';
  const title = document.createElement('h2');
  title.className = 'drive-title';
  title.textContent = 'ZIP & GOOGLE DRIVE';
  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'drive-close';
  closeBtn.textContent = '× Close';
  closeBtn.addEventListener('click', closeDriveModal);
  header.appendChild(title);
  header.appendChild(closeBtn);
  card.appendChild(header);

  /* Mode selector */
  const modeWrap = document.createElement('div');
  modeWrap.className = 'drive-modes';
  const modes = [
    { id: 'static', title: 'GitHub Pages Static (.zip)', desc: 'Contents of public/ ready for sumitbondd.github.io' },
    { id: 'full', title: 'Full Project Source (.zip)', desc: 'Includes server.js, package.json, workflows & public/' }
  ];
  modes.forEach((m) => {
    const mb = document.createElement('button');
    mb.type = 'button';
    mb.className = 'drive-mode-btn' + (exportMode === m.id ? ' is-selected' : '');
    mb.disabled = isBusy;
    const t = document.createElement('strong');
    t.textContent = m.title;
    const d = document.createElement('span');
    d.textContent = m.desc;
    mb.appendChild(t);
    mb.appendChild(d);
    mb.addEventListener('click', () => {
      exportMode = m.id;
      pendingConfirm = null;
      renderModal();
    });
    modeWrap.appendChild(mb);
  });
  card.appendChild(modeWrap);

  /* Confirmation prompt banner (required before Drive upload/delete) */
  if (pendingConfirm) {
    const confirmBox = document.createElement('div');
    confirmBox.className = 'drive-confirm';
    const msg = document.createElement('p');
    msg.textContent = pendingConfirm.message;
    const actions = document.createElement('div');
    actions.className = 'drive-confirm-actions';
    const okBtn = document.createElement('button');
    okBtn.type = 'button';
    okBtn.className = 'drive-btn drive-btn--primary';
    okBtn.textContent = pendingConfirm.confirmLabel;
    okBtn.addEventListener('click', pendingConfirm.onConfirm);
    const cancelBtn = document.createElement('button');
    cancelBtn.type = 'button';
    cancelBtn.className = 'drive-btn';
    cancelBtn.textContent = 'Cancel';
    cancelBtn.addEventListener('click', () => {
      pendingConfirm = null;
      renderModal();
    });
    actions.appendChild(okBtn);
    actions.appendChild(cancelBtn);
    confirmBox.appendChild(msg);
    confirmBox.appendChild(actions);
    card.appendChild(confirmBox);
  }

  /* Auth-gated Google Drive panel */
  const driveSection = document.createElement('div');
  driveSection.className = 'drive-section';

  if (isCheckingAuth) {
    const loading = document.createElement('p');
    loading.className = 'drive-muted';
    loading.textContent = 'Checking Google Drive connection…';
    driveSection.appendChild(loading);
  } else if (needsAuth) {
    const desc = document.createElement('p');
    desc.className = 'drive-copy';
    desc.textContent =
      'Connect your Google Drive account to zip this portfolio and upload backups directly to Drive, or view your saved portfolio archives.';
    driveSection.appendChild(desc);

    if (authNotice) {
      const notice = document.createElement('p');
      notice.className = 'drive-alert';
      notice.textContent = authNotice;
      driveSection.appendChild(notice);
    }

    const row = document.createElement('div');
    row.className = 'drive-actions';
    row.appendChild(createGoogleButton(handleGoogleSignIn, isSigningIn));

    const dlBtn = document.createElement('button');
    dlBtn.type = 'button';
    dlBtn.className = 'drive-btn';
    dlBtn.disabled = isBusy;
    dlBtn.textContent = 'Download .zip locally';
    dlBtn.addEventListener('click', downloadLocalZip);
    row.appendChild(dlBtn);
    driveSection.appendChild(row);
  } else {
    const accountRow = document.createElement('div');
    accountRow.className = 'drive-account';
    const userSpan = document.createElement('span');
    userSpan.textContent = `Connected: ${currentUser && currentUser.email ? currentUser.email : 'Google Drive'}`;
    const outBtn = document.createElement('button');
    outBtn.type = 'button';
    outBtn.className = 'drive-link-btn';
    outBtn.textContent = 'Sign out';
    outBtn.addEventListener('click', handleSignOut);
    accountRow.appendChild(userSpan);
    accountRow.appendChild(outBtn);
    driveSection.appendChild(accountRow);

    const actions = document.createElement('div');
    actions.className = 'drive-actions';

    const upBtn = document.createElement('button');
    upBtn.type = 'button';
    upBtn.className = 'drive-btn drive-btn--primary';
    upBtn.disabled = isBusy;
    upBtn.textContent = isBusy ? 'Working…' : 'Zip & Upload to Google Drive';
    upBtn.addEventListener('click', () => {
      const targetName = buildZipFilename(exportMode);
      pendingConfirm = {
        message: `Create ${targetName} and upload it to your Google Drive?`,
        confirmLabel: 'Confirm upload',
        onConfirm: executeDriveUpload
      };
      renderModal();
    });

    const dlBtn = document.createElement('button');
    dlBtn.type = 'button';
    dlBtn.className = 'drive-btn';
    dlBtn.disabled = isBusy;
    dlBtn.textContent = 'Download .zip locally';
    dlBtn.addEventListener('click', downloadLocalZip);

    actions.appendChild(upBtn);
    actions.appendChild(dlBtn);
    driveSection.appendChild(actions);

    /* Real Drive backups list */
    const listHead = document.createElement('div');
    listHead.className = 'drive-list-head';
    const lhTitle = document.createElement('span');
    lhTitle.textContent = 'RECENT DRIVE BACKUPS';
    const refreshBtn = document.createElement('button');
    refreshBtn.type = 'button';
    refreshBtn.className = 'drive-link-btn';
    refreshBtn.disabled = isLoadingFiles;
    refreshBtn.textContent = isLoadingFiles ? 'Refreshing…' : 'Refresh';
    refreshBtn.addEventListener('click', fetchDriveBackups);
    listHead.appendChild(lhTitle);
    listHead.appendChild(refreshBtn);
    driveSection.appendChild(listHead);

    if (isLoadingFiles) {
      const skel = document.createElement('p');
      skel.className = 'drive-muted';
      skel.textContent = 'Loading files from Google Drive…';
      driveSection.appendChild(skel);
    } else if (filesError) {
      const errP = document.createElement('p');
      errP.className = 'drive-alert';
      errP.textContent = filesError;
      driveSection.appendChild(errP);
    } else if (!driveFiles.length) {
      const empty = document.createElement('p');
      empty.className = 'drive-muted';
      empty.textContent = 'No portfolio zips uploaded to Google Drive yet.';
      driveSection.appendChild(empty);
    } else {
      const ul = document.createElement('ul');
      ul.className = 'drive-list';
      driveFiles.forEach((f) => {
        const li = document.createElement('li');
        li.className = 'drive-item';
        const info = document.createElement('div');
        info.className = 'drive-item-info';
        const name = document.createElement('span');
        name.className = 'drive-item-name';
        name.textContent = f.name;
        const meta = document.createElement('span');
        meta.className = 'drive-item-meta';
        meta.textContent = `${formatBytes(f.size)} · ${formatDate(f.modifiedTime)}`;
        info.appendChild(name);
        info.appendChild(meta);

        const itemActions = document.createElement('div');
        itemActions.className = 'drive-item-actions';
        if (f.webViewLink) {
          const openLink = document.createElement('a');
          openLink.href = f.webViewLink;
          openLink.target = '_blank';
          openLink.rel = 'noopener noreferrer';
          openLink.className = 'drive-link-btn';
          openLink.textContent = 'Open ↗';
          itemActions.appendChild(openLink);
        }
        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'drive-link-btn drive-link-btn--danger';
        delBtn.disabled = isBusy;
        delBtn.textContent = 'Delete';
        delBtn.addEventListener('click', () => {
          pendingConfirm = {
            message: `Permanently delete "${f.name}" from your Google Drive? This cannot be undone.`,
            confirmLabel: 'Confirm delete',
            onConfirm: () => executeDeleteFile(f)
          };
          renderModal();
        });
        itemActions.appendChild(delBtn);

        li.appendChild(info);
        li.appendChild(itemActions);
        ul.appendChild(li);
      });
      driveSection.appendChild(ul);
    }
  }

  if (statusMessage) {
    const statusBox = document.createElement('div');
    statusBox.className = `drive-status drive-status--${statusTone}`;
    const stText = document.createElement('span');
    stText.textContent = statusMessage;
    statusBox.appendChild(stText);
    if (uploadedLink) {
      const a = document.createElement('a');
      a.href = uploadedLink;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.className = 'drive-open-pill';
      a.textContent = 'Open in Drive ↗';
      statusBox.appendChild(a);
    }
    driveSection.appendChild(statusBox);
  }

  card.appendChild(driveSection);
  modalEl.appendChild(card);
}

function openDriveModal() {
  if (!modalEl) return;
  modalEl.hidden = false;
  pendingConfirm = null;
  renderModal();
  if (!needsAuth && cachedAccessToken && !driveFiles.length) {
    fetchDriveBackups();
  }
}

function closeDriveModal() {
  if (!modalEl) return;
  modalEl.hidden = true;
  modalEl.innerHTML = '';
  pendingConfirm = null;
  if (triggerBtn) triggerBtn.focus({ preventScroll: true });
}

function initDriveExport() {
  modalEl = document.getElementById('drive-modal');
  triggerBtn = document.getElementById('drive-fab');
  if (!modalEl) return;

  if (triggerBtn) {
    triggerBtn.addEventListener('click', openDriveModal);
  }

  modalEl.addEventListener('click', (e) => {
    if (e.target === modalEl) closeDriveModal();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalEl && !modalEl.hidden) {
      e.preventDefault();
      e.stopImmediatePropagation();
      closeDriveModal();
    }
  }, true);

  window.openDriveExport = openDriveModal;
  initFirebaseAuth();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initDriveExport);
} else {
  initDriveExport();
}
