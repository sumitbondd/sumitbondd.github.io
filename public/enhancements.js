(function () {
  'use strict';

  var data = window.PORTFOLIO_DATA;
  var dockEl;
  var xrayBtn;
  var briefBtn;
  var themeBtn;
  var themeLabel;
  var cmdBtn;
  var xrayLayer;
  var briefModal;
  var cmdModal;

  var xrayActive = false;
  var xrayBoxes = [];
  var xrayLineH = null;
  var xrayLineV = null;
  var xrayTelemetry = null;
  var xrayRaf = null;
  var pointerX = -999;
  var pointerY = -999;

  var briefReturnFocus = null;
  var cmdReturnFocus = null;
  var cmdFiltered = [];
  var cmdSelectedIdx = 0;

  function api() {
    return window.PORTFOLIO_API || null;
  }

  function isTypingField(el) {
    if (!el) return false;
    var tag = el.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || el.isContentEditable;
  }

  /* ---- Dual Theme: Swiss Poster <-> Industrial Lab Dark ---- */
  function currentTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'poster';
  }

  function syncThemeUI() {
    var dark = currentTheme() === 'dark';
    if (themeBtn) {
      themeBtn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    }
    if (themeLabel) {
      themeLabel.textContent = dark ? 'Poster' : 'Lab Dark';
    }
    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', dark ? '#0B111A' : '#FF90CB');
    }
  }

  function toggleTheme() {
    var next = currentTheme() === 'dark' ? 'poster' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try {
      window.localStorage.setItem('sumitTheme', next);
    } catch (e) {}
    syncThemeUI();
  }

  /* ---- Live Machine-Vision X-Ray HUD Overlay ---- */
  function buildXrayBoxes() {
    if (!xrayLayer) return;
    xrayLayer.innerHTML = '';
    xrayBoxes = [];

    var tiles = Array.prototype.slice.call(document.querySelectorAll('#wall .tile'));
    tiles.forEach(function (tile) {
      var rect = tile.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      var idx = tile.getAttribute('data-i') || '0';
      var roiLabel = tile.getAttribute('data-roi') || (tile.getAttribute('data-topic') || '').toUpperCase();

      var box = document.createElement('div');
      box.className = 'xray-box';
      box.style.left = rect.left + 'px';
      box.style.top = rect.top + 'px';
      box.style.width = rect.width + 'px';
      box.style.height = rect.height + 'px';

      var tag = document.createElement('span');
      tag.className = 'xray-tag';
      tag.textContent = 'ROI_' + (idx.length < 2 ? '0' + idx : idx) + ' · ' + roiLabel;

      var dim = document.createElement('span');
      dim.className = 'xray-dim';
      dim.textContent = Math.round(rect.width) + '×' + Math.round(rect.height) + 'px';

      box.appendChild(tag);
      box.appendChild(dim);
      xrayLayer.appendChild(box);
      xrayBoxes.push({ el: box, rect: rect, id: 'ROI_' + (idx.length < 2 ? '0' + idx : idx), label: roiLabel });
    });

    xrayLineH = document.createElement('div');
    xrayLineH.className = 'xray-line-h';
    xrayLineV = document.createElement('div');
    xrayLineV.className = 'xray-line-v';

    xrayTelemetry = document.createElement('div');
    xrayTelemetry.className = 'xray-telemetry';
    xrayTelemetry.textContent = 'NORDIC VISION HUD · 13 ROIs ACTIVE · MOVE POINTER OR PRESS X TO EXIT';

    xrayLayer.appendChild(xrayLineH);
    xrayLayer.appendChild(xrayLineV);
    xrayLayer.appendChild(xrayTelemetry);
  }

  function paintXrayPointer() {
    xrayRaf = null;
    if (!xrayActive || !xrayLayer || xrayLayer.hidden) return;
    if (xrayLineH) xrayLineH.style.transform = 'translateY(' + pointerY + 'px)';
    if (xrayLineV) xrayLineV.style.transform = 'translateX(' + pointerX + 'px)';

    var locked = null;
    for (var i = 0; i < xrayBoxes.length; i++) {
      var b = xrayBoxes[i];
      var inside =
        pointerX >= b.rect.left &&
        pointerX <= b.rect.right &&
        pointerY >= b.rect.top &&
        pointerY <= b.rect.bottom;
      b.el.classList.toggle('is-locked', inside);
      if (inside) locked = b;
    }

    if (xrayTelemetry && pointerX >= 0 && pointerY >= 0) {
      var px = String(Math.round(pointerX)).padStart(4, '0');
      var py = String(Math.round(pointerY)).padStart(4, '0');
      var lockText = locked ? (locked.id + ' · ' + locked.label) : 'SCANNING';
      xrayTelemetry.textContent = 'X:' + px + ' Y:' + py + ' · ' + lockText;
    }
  }

  function onXrayPointerMove(ev) {
    if (!xrayActive) return;
    pointerX = ev.clientX;
    pointerY = ev.clientY;
    if (xrayRaf === null) {
      xrayRaf = window.requestAnimationFrame(paintXrayPointer);
    }
  }

  function setXray(next) {
    xrayActive = !!next;
    if (xrayBtn) xrayBtn.setAttribute('aria-pressed', xrayActive ? 'true' : 'false');
    if (!xrayLayer) return;

    var a = api();
    var blockedByOverlay = (a && a.isSpreadOpen && a.isSpreadOpen()) || isBriefOpen() || isCmdOpen();

    if (xrayActive && !blockedByOverlay) {
      xrayLayer.hidden = false;
      buildXrayBoxes();
      window.addEventListener('pointermove', onXrayPointerMove, { passive: true });
    } else {
      xrayLayer.hidden = true;
      xrayLayer.innerHTML = '';
      xrayBoxes = [];
      window.removeEventListener('pointermove', onXrayPointerMove);
      if (xrayRaf !== null) {
        window.cancelAnimationFrame(xrayRaf);
        xrayRaf = null;
      }
    }
  }

  function syncDockAndXray() {
    var a = api();
    var spreadOpen = !!(a && a.isSpreadOpen && a.isSpreadOpen());
    var lightboxOpen = !!(a && a.isLightboxOpen && a.isLightboxOpen());
    if (dockEl) {
      dockEl.classList.toggle('is-hidden', spreadOpen || lightboxOpen || isBriefOpen() || isCmdOpen());
    }
    if (xrayActive) {
      if (spreadOpen || lightboxOpen || isBriefOpen() || isCmdOpen()) {
        if (xrayLayer) xrayLayer.hidden = true;
      } else if (xrayLayer) {
        xrayLayer.hidden = false;
        buildXrayBoxes();
      }
    }
  }

  /* ---- 30-Second Recruiter Brief Modal ---- */
  function isBriefOpen() {
    return !!(briefModal && !briefModal.hidden);
  }

  function openBrief(triggerEl) {
    if (!briefModal || !data || !data.brief) return;
    if (isCmdOpen()) closeCmd();
    briefReturnFocus = triggerEl || document.activeElement;
    briefModal.innerHTML = '';

    var profile = data.profile || {};
    var brief = data.brief;

    var card = document.createElement('div');
    card.className = 'brief-card';

    /* Header */
    var top = document.createElement('div');
    top.className = 'brief-top';

    var idWrap = document.createElement('div');
    idWrap.className = 'brief-id';
    var avatar = document.createElement('img');
    avatar.className = 'brief-avatar';
    avatar.src = 'assets/sumit-headshot.jpg';
    avatar.alt = profile.name || 'Sumit Yadav';
    var idText = document.createElement('div');
    var nameEl = document.createElement('h2');
    nameEl.className = 'brief-name';
    nameEl.textContent = (profile.name || 'Sumit Yadav').toUpperCase();
    var roleEl = document.createElement('div');
    roleEl.className = 'brief-role';
    roleEl.textContent = (profile.jobTitle || '') + ' · ' + (profile.location || '');
    var badgeEl = document.createElement('div');
    badgeEl.className = 'brief-badge';
    badgeEl.textContent = '● ' + brief.availability;
    idText.appendChild(nameEl);
    idText.appendChild(roleEl);
    idText.appendChild(badgeEl);
    idWrap.appendChild(avatar);
    idWrap.appendChild(idText);

    var actions = document.createElement('div');
    actions.className = 'brief-actions';

    var resumeA = document.createElement('a');
    resumeA.className = 'brief-btn brief-btn--primary';
    resumeA.href = profile.resumeUrl || 'sumit-yadav-resume.pdf';
    resumeA.target = '_blank';
    resumeA.rel = 'noopener noreferrer';
    resumeA.textContent = 'Resume PDF ↗';

    var copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'brief-btn';
    copyBtn.textContent = 'Copy email';
    copyBtn.addEventListener('click', function () {
      var addr = profile.contactEmail || 'sumityadav329@gmail.com';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(addr).then(function () {
          copyBtn.textContent = 'Copied!';
          window.setTimeout(function () {
            if (copyBtn.isConnected) copyBtn.textContent = 'Copy email';
          }, 2000);
        });
      } else {
        copyBtn.textContent = addr;
      }
    });

    var liA = document.createElement('a');
    liA.className = 'brief-btn';
    liA.href = profile.linkedinUrl || 'https://linkedin.com/in/sumityadav329';
    liA.target = '_blank';
    liA.rel = 'noopener noreferrer';
    liA.textContent = 'LinkedIn ↗';

    var ghA = document.createElement('a');
    ghA.className = 'brief-btn';
    ghA.href = 'https://github.com/' + encodeURIComponent(profile.githubUsername || 'sumityadav329');
    ghA.target = '_blank';
    ghA.rel = 'noopener noreferrer';
    ghA.textContent = 'GitHub ↗';

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'brief-btn';
    closeBtn.textContent = '× Close';
    closeBtn.addEventListener('click', closeBrief);

    actions.appendChild(resumeA);
    actions.appendChild(copyBtn);
    actions.appendChild(liA);
    actions.appendChild(ghA);
    actions.appendChild(closeBtn);

    top.appendChild(idWrap);
    top.appendChild(actions);
    card.appendChild(top);

    /* Summary */
    var sum = document.createElement('p');
    sum.className = 'brief-summary';
    sum.textContent = brief.summary;
    card.appendChild(sum);

    /* Production Platforms */
    var projSec = document.createElement('section');
    var projHead = document.createElement('h3');
    projHead.className = 'brief-section-title';
    projHead.textContent = 'Shipped Production Systems (Click any card to open interactive spread)';
    var projGrid = document.createElement('div');
    projGrid.className = 'brief-projects';

    brief.projects.forEach(function (proj) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'brief-proj';
      btn.addEventListener('click', function () {
        closeBrief();
        var a = api();
        if (a && a.openTopic) a.openTopic(proj.topic);
      });

      var pHead = document.createElement('div');
      pHead.className = 'brief-proj-head';
      var pName = document.createElement('span');
      pName.className = 'brief-proj-name';
      pName.textContent = proj.name;
      var pRole = document.createElement('span');
      pRole.className = 'brief-proj-role';
      pRole.textContent = proj.role;
      pHead.appendChild(pName);
      pHead.appendChild(pRole);

      var pDesc = document.createElement('p');
      pDesc.className = 'brief-proj-desc';
      pDesc.textContent = proj.summary;

      var tags = document.createElement('div');
      tags.className = 'brief-tags';
      proj.tags.forEach(function (t) {
        var sp = document.createElement('span');
        sp.className = 'brief-tag';
        sp.textContent = t;
        tags.appendChild(sp);
      });

      btn.appendChild(pHead);
      btn.appendChild(pDesc);
      btn.appendChild(tags);
      projGrid.appendChild(btn);
    });
    projSec.appendChild(projHead);
    projSec.appendChild(projGrid);
    card.appendChild(projSec);

    /* 6-Step CV Production Pipeline Diagram */
    var diagSec = document.createElement('section');
    var diagHead = document.createElement('h3');
    diagHead.className = 'brief-section-title';
    diagHead.textContent = 'Production Computer Vision Architecture (Click to inspect interactive stages)';
    var diagBtn = document.createElement('button');
    diagBtn.type = 'button';
    diagBtn.className = 'brief-diagram-btn';
    diagBtn.setAttribute('aria-label', 'Open interactive 6-step CV pipeline');
    var diagImg = document.createElement('img');
    diagImg.src = 'assets/cv-pipeline.png';
    diagImg.alt = 'From demo to production: 6-step factory inspection pipeline';
    diagBtn.appendChild(diagImg);
    diagBtn.addEventListener('click', function () {
      closeBrief();
      var a = api();
      if (a && a.openTopic) a.openTopic('pipeline');
    });
    diagSec.appendChild(diagHead);
    diagSec.appendChild(diagBtn);
    card.appendChild(diagSec);

    /* Honest Career Progression Timeline */
    var tlSec = document.createElement('section');
    var tlHead = document.createElement('h3');
    tlHead.className = 'brief-section-title';
    tlHead.textContent = 'Career Progression (Operations & GIS Foundation → AI/CV & Full-Stack Engineering)';
    var tlList = document.createElement('div');
    tlList.className = 'brief-timeline';
    brief.timeline.forEach(function (row) {
      var r = document.createElement('div');
      r.className = 'brief-tl-row';
      var left = document.createElement('div');
      var per = document.createElement('div');
      per.className = 'brief-tl-period';
      per.textContent = row.period;
      var ph = document.createElement('span');
      ph.className = 'brief-tl-phase';
      ph.textContent = row.phase;
      left.appendChild(per);
      left.appendChild(ph);

      var right = document.createElement('div');
      var org = document.createElement('strong');
      org.textContent = row.org + ' — ';
      right.appendChild(org);
      right.appendChild(document.createTextNode(row.detail));

      r.appendChild(left);
      r.appendChild(right);
      tlList.appendChild(r);
    });
    tlSec.appendChild(tlHead);
    tlSec.appendChild(tlList);
    card.appendChild(tlSec);

    briefModal.appendChild(card);
    briefModal.hidden = false;
    var wall = document.getElementById('wall');
    if (wall) wall.inert = true;
    syncDockAndXray();
    closeBtn.focus({ preventScroll: true });
  }

  function closeBrief() {
    if (!isBriefOpen()) return;
    briefModal.hidden = true;
    briefModal.innerHTML = '';
    var a = api();
    var wall = document.getElementById('wall');
    if (wall && !(a && a.isSpreadOpen && a.isSpreadOpen())) {
      wall.inert = false;
    }
    syncDockAndXray();
    if (briefReturnFocus && typeof briefReturnFocus.focus === 'function') {
      briefReturnFocus.focus({ preventScroll: true });
    }
    briefReturnFocus = null;
  }

  /* ---- ⌘K Command Palette ---- */
  function isCmdOpen() {
    return !!(cmdModal && !cmdModal.hidden);
  }

  function buildCommands() {
    var profile = (data && data.profile) || {};
    return [
      { label: 'Open 30-Second Recruiter Brief', meta: 'Shortcut: B', keywords: 'recruiter summary dossier resume projects', run: function () { openBrief(); } },
      { label: 'Toggle Machine-Vision X-Ray HUD', meta: 'Shortcut: X', keywords: 'xray hud cv camera roi bounding box', run: function () { setXray(!xrayActive); } },
      { label: 'Toggle Theme (Poster ↔ Lab Dark)', meta: 'Shortcut: T', keywords: 'dark light theme color mode', run: function () { toggleTheme(); } },
      { label: 'Nordic Vision Real-Time Workbench', meta: '#vision', keywords: 'patchcore webcam photo sobel edge heatmap anomaly demo', run: function () { var a = api(); if (a) a.openTopic('vision'); } },
      { label: '6-Step Factory CV Production Pipeline', meta: '#pipeline', keywords: 'diagram optics dataset onnx plc architecture production', run: function () { var a = api(); if (a) a.openTopic('pipeline'); } },
      { label: 'Selected Work (5 Production Platforms)', meta: '#work', keywords: 'projects erp mes eqms busy nordic os chatbot', run: function () { var a = api(); if (a) a.openTopic('work'); } },
      { label: 'Lab & Hardware Gallery (8 Frames)', meta: '#gallery', keywords: 'photos lightbox rig whiteboard lab', run: function () { var a = api(); if (a) a.openTopic('gallery'); } },
      { label: 'Tech Stack & Hardware Protocols', meta: '#stack', keywords: 'python typescript pytorch fastapi react vue docker genicam plc', run: function () { var a = api(); if (a) a.openTopic('stack'); } },
      { label: 'Career Path (Ops → AI/CV)', meta: '#years', keywords: 'experience timeline nordic ineuron servo cyient', run: function () { var a = api(); if (a) a.openTopic('years'); } },
      { label: 'PLC Trigger Pulse Sequencer', meta: '#tape', keywords: 'audio strobe timing trigger clock', run: function () { var a = api(); if (a) a.openTopic('tape'); } },
      { label: 'Defect Signal Visualizer', meta: '#wave', keywords: 'waveform 52 channel signal demo', run: function () { var a = api(); if (a) a.openTopic('wave'); } },
      { label: 'Engineering Notes (2 Posts)', meta: '#notes', keywords: 'trigger timing patchcore onnx blog', run: function () { var a = api(); if (a) a.openTopic('notes'); } },
      { label: 'GitHub Repositories (@sumityadav329)', meta: '#github', keywords: 'code repos open source', run: function () { var a = api(); if (a) a.openTopic('github'); } },
      { label: 'Say Hello / Contact Sumit', meta: '#hello', keywords: 'email phone hire message', run: function () { var a = api(); if (a) a.openTopic('hello'); } },
      { label: 'Download Resume PDF', meta: 'PDF ↗', keywords: 'cv resume download', run: function () { window.open(profile.resumeUrl || 'sumit-yadav-resume.pdf', '_blank', 'noopener,noreferrer'); } },
      { label: 'Copy Email (sumityadav329@gmail.com)', meta: 'Clipboard', keywords: 'copy mail contact', run: function () { if (navigator.clipboard) navigator.clipboard.writeText(profile.contactEmail || 'sumityadav329@gmail.com'); } }
    ];
  }

  function renderCmdList(listEl, query) {
    var q = (query || '').trim().toLowerCase();
    var all = buildCommands();
    cmdFiltered = all.filter(function (item) {
      if (!q) return true;
      return (item.label + ' ' + item.meta + ' ' + item.keywords).toLowerCase().indexOf(q) !== -1;
    });
    cmdSelectedIdx = 0;
    paintCmdItems(listEl);
  }

  function paintCmdItems(listEl) {
    listEl.innerHTML = '';
    if (!cmdFiltered.length) {
      var empty = document.createElement('div');
      empty.className = 'cmd-empty';
      empty.textContent = 'No matching destination or tool.';
      listEl.appendChild(empty);
      return;
    }
    cmdFiltered.forEach(function (item, i) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cmd-item' + (i === cmdSelectedIdx ? ' is-selected' : '');
      var lbl = document.createElement('span');
      lbl.textContent = item.label;
      var meta = document.createElement('span');
      meta.className = 'cmd-item-meta';
      meta.textContent = item.meta;
      btn.appendChild(lbl);
      btn.appendChild(meta);
      btn.addEventListener('click', function () {
        closeCmd();
        item.run();
      });
      listEl.appendChild(btn);
    });
  }

  function openCmd(triggerEl) {
    if (!cmdModal) return;
    if (isBriefOpen()) closeBrief();
    cmdReturnFocus = triggerEl || document.activeElement;
    cmdModal.innerHTML = '';

    var card = document.createElement('div');
    card.className = 'cmd-card';

    var head = document.createElement('div');
    head.className = 'cmd-head';
    var input = document.createElement('input');
    input.type = 'search';
    input.className = 'cmd-input';
    input.placeholder = 'Jump to project, CV demo, pipeline, theme, resume…';
    input.setAttribute('aria-label', 'Filter commands');
    var escHint = document.createElement('span');
    escHint.className = 'cmd-item-meta';
    escHint.textContent = 'ESC';
    head.appendChild(input);
    head.appendChild(escHint);

    var listEl = document.createElement('div');
    listEl.className = 'cmd-list';

    input.addEventListener('input', function () {
      renderCmdList(listEl, input.value);
    });

    input.addEventListener('keydown', function (ev) {
      if (ev.key === 'ArrowDown') {
        ev.preventDefault();
        if (cmdFiltered.length) {
          cmdSelectedIdx = (cmdSelectedIdx + 1) % cmdFiltered.length;
          paintCmdItems(listEl);
        }
      } else if (ev.key === 'ArrowUp') {
        ev.preventDefault();
        if (cmdFiltered.length) {
          cmdSelectedIdx = (cmdSelectedIdx - 1 + cmdFiltered.length) % cmdFiltered.length;
          paintCmdItems(listEl);
        }
      } else if (ev.key === 'Enter') {
        ev.preventDefault();
        if (cmdFiltered[cmdSelectedIdx]) {
          var target = cmdFiltered[cmdSelectedIdx];
          closeCmd();
          target.run();
        }
      }
    });

    card.appendChild(head);
    card.appendChild(listEl);
    cmdModal.appendChild(card);
    cmdModal.hidden = false;
    renderCmdList(listEl, '');
    syncDockAndXray();
    input.focus({ preventScroll: true });
  }

  function closeCmd() {
    if (!isCmdOpen()) return;
    cmdModal.hidden = true;
    cmdModal.innerHTML = '';
    syncDockAndXray();
    if (cmdReturnFocus && typeof cmdReturnFocus.focus === 'function') {
      cmdReturnFocus.focus({ preventScroll: true });
    }
    cmdReturnFocus = null;
  }

  /* ---- Global Keyboard Shortcuts ---- */
  function onKeydown(e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (isCmdOpen()) closeCmd(); else openCmd();
      return;
    }

    if (e.key === 'Escape') {
      if (isCmdOpen()) {
        e.preventDefault();
        e.stopImmediatePropagation();
        closeCmd();
        return;
      }
      if (isBriefOpen()) {
        e.preventDefault();
        e.stopImmediatePropagation();
        closeBrief();
        return;
      }
      if (xrayActive) {
        var a = api();
        if (!(a && ((a.isSpreadOpen && a.isSpreadOpen()) || (a.isLightboxOpen && a.isLightboxOpen())))) {
          e.preventDefault();
          setXray(false);
          return;
        }
      }
    }

    if (e.metaKey || e.ctrlKey || e.altKey || isTypingField(document.activeElement)) return;
    if (isCmdOpen()) return;

    var key = e.key.toLowerCase();
    if (key === '/') {
      e.preventDefault();
      openCmd();
    } else if (key === 'x') {
      var a2 = api();
      if (!(a2 && a2.isSpreadOpen && a2.isSpreadOpen()) && !isBriefOpen()) {
        e.preventDefault();
        setXray(!xrayActive);
      }
    } else if (key === 'b') {
      e.preventDefault();
      if (isBriefOpen()) closeBrief(); else openBrief();
    } else if (key === 't') {
      e.preventDefault();
      toggleTheme();
    }
  }

  function initEnhancements() {
    dockEl = document.getElementById('hud-dock');
    xrayBtn = document.getElementById('btn-xray');
    briefBtn = document.getElementById('btn-brief');
    themeBtn = document.getElementById('btn-theme');
    themeLabel = document.getElementById('theme-label');
    cmdBtn = document.getElementById('btn-cmd');
    xrayLayer = document.getElementById('xray-layer');
    briefModal = document.getElementById('brief-modal');
    cmdModal = document.getElementById('cmd-modal');

    syncThemeUI();

    if (xrayBtn) {
      xrayBtn.addEventListener('click', function () {
        setXray(!xrayActive);
      });
    }
    if (briefBtn) {
      briefBtn.addEventListener('click', function () {
        openBrief(briefBtn);
      });
    }
    if (themeBtn) {
      themeBtn.addEventListener('click', toggleTheme);
    }
    if (cmdBtn) {
      cmdBtn.addEventListener('click', function () {
        openCmd(cmdBtn);
      });
    }
    if (briefModal) {
      briefModal.addEventListener('click', function (ev) {
        if (ev.target === briefModal) closeBrief();
      });
    }
    if (cmdModal) {
      cmdModal.addEventListener('click', function (ev) {
        if (ev.target === cmdModal) closeCmd();
      });
    }

    window.addEventListener('keydown', onKeydown, true);
    window.addEventListener('resize', function () {
      if (xrayActive && xrayLayer && !xrayLayer.hidden) {
        buildXrayBoxes();
      }
    });
    window.addEventListener('portfolio:statechange', syncDockAndXray);

    syncDockAndXray();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initEnhancements);
  } else {
    initEnhancements();
  }
})();
