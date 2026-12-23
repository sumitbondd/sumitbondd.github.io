const fs = require('node:fs');
const path = require('node:path');
const express = require('express');
const archiverPkg = require('archiver');
const createZipArchive = () =>
  typeof archiverPkg === 'function'
    ? archiverPkg('zip', { zlib: { level: 6 } })
    : new archiverPkg.ZipArchive({ zlib: { level: 6 } });

const ROOT_DIR = __dirname;
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

function readFirebaseClientConfig() {
  const cfgPath = path.join(ROOT_DIR, 'firebase-applet-config.json');
  if (!fs.existsSync(cfgPath)) return null;
  try {
    const raw = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
    return {
      apiKey: raw.apiKey || '',
      authDomain: raw.authDomain || '',
      projectId: raw.projectId || '',
      storageBucket: raw.storageBucket || '',
      messagingSenderId: raw.messagingSenderId || '',
      appId: raw.appId || ''
    };
  } catch (_err) {
    return null;
  }
}

function createApp() {
  const app = express();

  app.disable('x-powered-by');

  app.get('/api/firebase-config', (_req, res) => {
    const cfg = readFirebaseClientConfig();
    if (!cfg || !cfg.apiKey) {
      return res.status(404).json({ error: 'Firebase client config not found.' });
    }
    res.set('Cache-Control', 'no-store');
    return res.json(cfg);
  });

  app.get('/api/export-zip', (req, res) => {
    const mode = req.query.mode === 'full' ? 'full' : 'static';
    const stamp = new Date().toISOString().slice(0, 10);
    const filename =
      mode === 'full'
        ? `sumit-portfolio-full-${stamp}.zip`
        : `sumit-portfolio-pages-${stamp}.zip`;

    res.setHeader('Content-Type', 'application/zip');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.setHeader('Cache-Control', 'no-store');

    const archive = createZipArchive();

    archive.on('error', (err) => {
      console.error('Archive error:', err);
      if (!res.headersSent) {
        res.status(500).json({ error: 'Failed to build zip archive.' });
      } else {
        res.end();
      }
    });

    archive.pipe(res);

    if (mode === 'static') {
      /* Ready to unzip directly into sumitbondd.github.io root */
      archive.directory(PUBLIC_DIR, false);
    } else {
      archive.directory(PUBLIC_DIR, 'public');
      const rootFiles = ['server.js', 'package.json', 'index.html', 'README.md', 'metadata.json'];
      rootFiles.forEach((file) => {
        const fullPath = path.join(ROOT_DIR, file);
        if (fs.existsSync(fullPath)) {
          archive.file(fullPath, { name: file });
        }
      });
      const workflowsDir = path.join(ROOT_DIR, '.github');
      if (fs.existsSync(workflowsDir)) {
        archive.directory(workflowsDir, '.github');
      }
    }

    archive.finalize();
  });

  app.use(express.static(PUBLIC_DIR, { extensions: ['html'] }));

  app.get('/', (_req, res) => {
    res.sendFile(path.join(PUBLIC_DIR, 'index.html'));
  });

  return app;
}

if (require.main === module) {
  const app = createApp();
  app.listen(PORT, HOST, () => {
    console.log(`Server listening on http://${HOST}:${PORT}`);
  });
}

module.exports = { createApp, PUBLIC_DIR, PORT, HOST };
