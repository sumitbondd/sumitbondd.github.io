(function () {
  'use strict';

  var SVG_NS = 'http://www.w3.org/2000/svg';
  var COLORS = [
    'pink', 'blue', 'paper', 'green', 'orange', 'paper',
    'pink', 'green', 'blue', 'orange', 'pink', 'paper', 'blue'
  ];
  var INTRO_MARKS = ['S', '✳', 'Y', 'CV', '/', '01', '+', 'AI', '≋', '05', '•', '×', '!'];
  var COL_GROUPS = [
    [0, 1],
    [2, 3, 4],
    [5, 6],
    [7, 8, 9],
    [10, 11, 12]
  ];
  var AREAS = [
    'name', 'face', 'craft', 'tape', 'wave', 'work',
    'skate', 'stack', 'notes', 'git', 'years', 'off', 'hello'
  ];
  var FREQS = [220, 330, 440, 392, 262, 392, 330, 494];
  var PORTRAIT_MQ = window.matchMedia('(max-aspect-ratio: 11/10)');
  var REDUCED_MQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  var COL_GAP = 32;

  var data = window.PORTFOLIO_DATA;
  var wallEl;
  var spreadEl;
  var lightboxEl;
  var homeTiles = [];
  var lightboxIndex = null;
  var lightboxReturnFocus = null;

  /* Spread state */
  var selectedIndex = null;
  var currentTopic = null;
  var isTransitioning = false;
  var currentLayoutMode = null;
  var pageIndex = 0;
  var pageCount = 1;

  /* Demo state */
  var tapeSteps = [true, false, true, true, false, false, true, false];
  var tapeBpm = 110;
  var tapePlaying = false;
  var audioCtx = null;
  var schedulerTimer = null;
  var nextNoteTime = 0;
  var currentStep = 0;
  var visualTimers = [];
  var activePadEls = [];
  var activePlayBtn = null;

  var signalCycles = 3;

  /* 6-Step CV Production Pipeline state */
  var activePipelineIdx = 2;
  var activePipelineRefs = null;

  /* Nordic Vision real-time client-side CV engine state */
  var cvSource = 'part'; /* 'part' | 'photo' | 'cam' */
  var cvMode = 'heatmap';
  var cvThreshold = 0.45;
  var cvPartIdx = 1;
  var cvScanStart = 0;
  var cvRaf = null;
  var cvInspected = 42;
  var cvPassed = 40;
  var cvLatency = 11.4;
  var cvLiveScore = 0.68;
  var cvNotice = '';
  var cvUploadedImg = null;
  var cvUploadedName = 'CUSTOM IMAGE';
  var cvVideoEl = null;
  var cvMediaStream = null;
  var cvProcCanvas = null;
  var cvOutCanvas = null;
  var cvPresets = [
    { name: 'PART #1042', angle: 0.2, od: '24.01mm', defects: [] },
    { name: 'PART #1043', angle: 1.1, od: '24.02mm', defects: [{ x: 196, y: 98, r: 16, type: 'scratch', severity: 0.68, angle: 0.6 }] },
    { name: 'PART #1044', angle: 2.3, od: '23.98mm', defects: [{ x: 112, y: 146, r: 18, type: 'chip', severity: 0.86, angle: -0.4 }, { x: 184, y: 158, r: 11, type: 'pit', severity: 0.54, angle: 0 }] },
    { name: 'PART #1045', angle: 0.7, od: '24.00mm', defects: [{ x: 132, y: 80, r: 12, type: 'scratch', severity: 0.39, angle: 1.2 }] }
  ];
  var cvDefects = [{ x: 196, y: 98, r: 16, type: 'scratch', severity: 0.68, angle: 0.6 }];
  var cvPartName = 'PART #1043';
  var cvPartAngle = 1.1;
  var cvPartOd = '24.02mm';
  var activeCvCanvas = null;
  var activeCvTelemetry = null;
  var activeCvTip = null;
  var homeAmbientResume = null;
  var homeAmbientRaf = null;

  var githubAbort = null;
  var cachedRepos = null;
  var TOPIC_TILE_INDEX = {
    intro: 0,
    about: 1,
    craft: 2,
    vision: 3,
    tape: 3,
    wave: 4,
    work: 5,
    pipeline: 6,
    skate: 6,
    stack: 7,
    notes: 8,
    spring: 8,
    github: 9,
    years: 10,
    gallery: 11,
    off: 11,
    hello: 12
  };

  /* Contact form preserved state */
  var draftEmail = '';
  var draftMessage = '';
  var draftStatus = '';

  /* Intro cover state */
  var introCleanup = null;

  function prefersReducedMotion() {
    return REDUCED_MQ.matches;
  }

  function isPortrait() {
    return PORTRAIT_MQ.matches;
  }

  function validGithubUsername() {
    var u = (data && data.profile && data.profile.githubUsername || '').trim();
    return /^[A-Za-z0-9-]{1,39}$/.test(u) ? u : '';
  }

  function configuredEmail() {
    return (data && data.profile && data.profile.contactEmail || '').trim();
  }

  function getStory(topicKey) {
    var key = topicKey === 'skate' ? 'pipeline' : topicKey;
    var story = data.stories[key];
    if (key === 'github' && validGithubUsername() && story.configured) {
      return story.configured;
    }
    return story;
  }

  function emitStateChange() {
    try {
      window.dispatchEvent(new CustomEvent('portfolio:statechange'));
    } catch (e) {}
  }

  /* ---- Waveform SVG ---- */
  function drawWaveform(svg, f) {
    svg.setAttribute('viewBox', '0 0 240 78');
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var frag = document.createDocumentFragment();
    for (var i = 0; i < 52; i++) {
      var u = i / 51;
      var h = 6 + 68 * Math.abs(Math.sin(u * f * Math.PI) * Math.cos(u * Math.PI * 1.35));
      var x = 4.62 * i;
      var y = 39 - h / 2;
      var rect = document.createElementNS(SVG_NS, 'rect');
      rect.setAttribute('x', x.toFixed(2));
      rect.setAttribute('y', y.toFixed(2));
      rect.setAttribute('width', '3');
      rect.setAttribute('height', h.toFixed(2));
      rect.setAttribute('fill', 'currentColor');
      frag.appendChild(rect);
    }
    svg.appendChild(frag);
  }

  /* ---- Live local clock ---- */
  function startClock() {
    var clockEl = document.getElementById('local-clock');
    if (!clockEl) return;
    var tz = (data && data.profile && data.profile.timeZone) || 'Asia/Kolkata';
    var fmt;
    try {
      fmt = new Intl.DateTimeFormat('en-GB', {
        timeZone: tz,
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
    } catch (e) {
      fmt = new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
    }
    function tick() {
      var str = fmt.format(new Date());
      clockEl.textContent = str;
      clockEl.setAttribute('datetime', str);
    }
    tick();
    window.setInterval(tick, 10000);
  }

  /* ---- Live home poster Vision Part Inspection feed & Lab Gallery reel ---- */
  function startHomeAmbient() {
    var homeCanvas = document.getElementById('home-cv-canvas');
    var statusEl = document.getElementById('hud-status');
    var visionTile = document.querySelector('.tile--vision');

    var homeParts = [
      { id: 'P-1042', od: '24.01mm', angle: 0.35, defect: null, latency: '10ms' },
      { id: 'P-1043', od: '24.02mm', angle: 1.25, defect: { dx: 36, dy: -20, r: 13, score: 0.78, ang: 0.65 }, latency: '11ms' },
      { id: 'P-1044', od: '24.00mm', angle: 2.1, defect: null, latency: '10ms' },
      { id: 'P-1045', od: '23.97mm', angle: 0.85, defect: { dx: -38, dy: 24, r: 14, score: 0.84, ang: -0.45 }, latency: '12ms' }
    ];

    function drawHomePartFrame(now) {
      homeAmbientRaf = null;
      if (!homeCanvas) return;
      if (document.hidden || selectedIndex !== null) return;
      var ctx = homeCanvas.getContext('2d');
      if (ctx) {
        var W = 320;
        var H = 240;
        var scaleX = homeCanvas.width / W;
        var scaleY = homeCanvas.height / H;
        ctx.setTransform(scaleX, 0, 0, scaleY, 0, 0);
        var cycleMs = 3000;
        var reduced = prefersReducedMotion();
        var partIdx = reduced ? 1 : Math.floor(now / cycleMs) % homeParts.length;
        var localT = reduced ? 0.55 : (now % cycleMs) / cycleMs;
        var part = homeParts[partIdx];

        /* Smooth rotary index motion: enter (0..0.16), hold & inspect (0.16..0.86), exit (0.86..1) */
        var offsetX = 0;
        if (!reduced) {
          if (localT < 0.16) {
            var eIn = 1 - Math.pow(1 - localT / 0.16, 3);
            offsetX = -W * (1 - eIn);
          } else if (localT > 0.86) {
            var eOut = Math.pow((localT - 0.86) / 0.14, 2);
            offsetX = W * eOut;
          }
        }

        var cx = W / 2 + offsetX;
        var cy = H / 2;
        var outerR = 62;
        var innerR = 26;
        var inspected = localT >= 0.32;
        var isFail = inspected && !!part.defect;

        /* Backlit rotary glass optical table */
        var bg = ctx.createRadialGradient(W / 2, H / 2, 16, W / 2, H / 2, 160);
        bg.addColorStop(0, '#222830');
        bg.addColorStop(0.68, '#13171d');
        bg.addColorStop(1, '#0b0e12');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, W, H);

        /* Subtle calibration ticks */
        ctx.strokeStyle = 'rgba(247, 243, 231, 0.07)';
        ctx.lineWidth = 1;
        for (var gx = 32; gx < W; gx += 32) {
          ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke();
        }
        for (var gy = 32; gy < H; gy += 32) {
          ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke();
        }

        /* Backlight stage ring */
        ctx.beginPath();
        ctx.arc(W / 2, H / 2, outerR + 22, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(247, 243, 231, 0.14)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        /* Precision machined metallic part */
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
        ctx.arc(cx, cy, innerR, 0, Math.PI * 2, true);
        ctx.clip();

        var metal = ctx.createLinearGradient(
          cx - outerR * Math.cos(part.angle),
          cy - outerR * Math.sin(part.angle),
          cx + outerR * Math.cos(part.angle),
          cy + outerR * Math.sin(part.angle)
        );
        metal.addColorStop(0, '#626a75');
        metal.addColorStop(0.32, '#c5cdd6');
        metal.addColorStop(0.52, '#edf2f7');
        metal.addColorStop(0.76, '#848d99');
        metal.addColorStop(1, '#4c535d');
        ctx.fillStyle = metal;
        ctx.fillRect(cx - outerR, cy - outerR, outerR * 2, outerR * 2);

        ctx.strokeStyle = 'rgba(15, 18, 22, 0.16)';
        ctx.lineWidth = 1;
        for (var rg = innerR + 6; rg < outerR - 3; rg += 6) {
          ctx.beginPath();
          ctx.arc(cx, cy, rg, 0, Math.PI * 2);
          ctx.stroke();
        }

        /* Render actual surface defect ON the part */
        if (part.defect) {
          var dfx = cx + part.defect.dx;
          var dfy = cy + part.defect.dy;
          if (inspected) {
            var heat = ctx.createRadialGradient(dfx, dfy, 2, dfx, dfy, part.defect.r * 2.1);
            heat.addColorStop(0, 'rgba(255, 240, 140, 0.92)');
            heat.addColorStop(0.4, 'rgba(255, 87, 57, 0.78)');
            heat.addColorStop(1, 'rgba(255, 87, 57, 0)');
            ctx.fillStyle = heat;
            ctx.beginPath();
            ctx.arc(dfx, dfy, part.defect.r * 2.1, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.save();
          ctx.translate(dfx, dfy);
          ctx.rotate(part.defect.ang);
          ctx.strokeStyle = '#181412';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(-part.defect.r, -2);
          ctx.lineTo(0, 2);
          ctx.lineTo(part.defect.r, -1);
          ctx.stroke();
          ctx.restore();
        }
        ctx.restore();

        /* Crisp part edges */
        ctx.beginPath();
        ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(247, 243, 231, 0.65)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
        ctx.stroke();

        /* Laser inspection scan sweeping STRICTLY across the part ROI */
        if (!reduced && localT >= 0.16 && localT < 0.34) {
          var scanProg = (localT - 0.16) / 0.18;
          var sy = (cy - outerR - 8) + scanProg * (outerR * 2 + 16);
          ctx.fillStyle = 'rgba(70, 217, 134, 0.25)';
          ctx.fillRect(cx - outerR - 8, sy - 10, (outerR + 8) * 2, 10);
          ctx.fillStyle = '#46D986';
          ctx.fillRect(cx - outerR - 8, sy, (outerR + 8) * 2, 2);
        }

        /* Accurate PART ROI bounding box locked tightly onto the inspected part */
        if (localT >= 0.16 && localT <= 0.86) {
          var roiPad = 8;
          var rx = cx - outerR - roiPad;
          var ry = cy - outerR - roiPad;
          var rw = (outerR + roiPad) * 2;
          var roiColor = isFail ? '#FF5739' : '#46D986';

          ctx.strokeStyle = roiColor;
          ctx.lineWidth = 1.8;
          ctx.strokeRect(rx, ry, rw, rw);

          /* Sub-pixel OD / ID center crosshair on part */
          ctx.strokeStyle = 'rgba(70, 217, 134, 0.55)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(cx - 8, cy); ctx.lineTo(cx + 8, cy);
          ctx.moveTo(cx, cy - 8); ctx.lineTo(cx, cy + 8);
          ctx.stroke();

          var partTag = part.id + ' · OD ' + part.od;
          ctx.font = '700 10px monospace';
          var ptw = ctx.measureText(partTag).width + 8;
          ctx.fillStyle = roiColor;
          ctx.fillRect(rx, ry - 14, ptw, 14);
          ctx.fillStyle = '#151210';
          ctx.fillText(partTag, rx + 4, ry - 3);

          /* Tight DEFECT ROI locked directly onto the surface anomaly on the part */
          if (isFail && part.defect) {
            var bx = cx + part.defect.dx;
            var by = cy + part.defect.dy;
            var bp = part.defect.r + 6;
            ctx.strokeStyle = '#FF5739';
            ctx.lineWidth = 2;
            ctx.strokeRect(bx - bp, by - bp, bp * 2, bp * 2);

            var dTag = 'DEF ' + part.defect.score.toFixed(2);
            var dtw = ctx.measureText(dTag).width + 6;
            ctx.fillStyle = '#FF5739';
            ctx.fillRect(bx - bp, by + bp + 2, dtw, 13);
            ctx.fillStyle = '#151210';
            ctx.fillText(dTag, bx - bp + 3, by + bp + 12);
          }
        }

        if (statusEl) {
          var nextStatus = !inspected
            ? 'SCAN · ' + part.id
            : (isFail ? 'REJECT · PLC' : 'PASS · ' + part.latency);
          if (statusEl.textContent !== nextStatus) {
            statusEl.textContent = nextStatus;
          }
        }
        if (visionTile) {
          visionTile.classList.toggle('is-alert', isFail);
        }
      }
      if (!prefersReducedMotion() && !document.hidden && selectedIndex === null) {
        homeAmbientRaf = window.requestAnimationFrame(drawHomePartFrame);
      }
    }

    homeAmbientResume = function () {
      if (!homeCanvas || homeAmbientRaf !== null || document.hidden || selectedIndex !== null) return;
      homeAmbientRaf = window.requestAnimationFrame(drawHomePartFrame);
    };

    if (homeCanvas) {
      homeAmbientResume();
      document.addEventListener('visibilitychange', function () {
        if (!document.hidden && homeAmbientResume) {
          homeAmbientResume();
        }
      });
    }

    var reelImgs = Array.prototype.slice.call(document.querySelectorAll('.tile--reel .reel-img'));
    var reelCount = document.getElementById('reel-count');
    var reelLabels = ['01 / 08', '02 / 08', '06 / 08'];
    var reelIdx = 0;

    if (reelImgs.length > 1 && !prefersReducedMotion()) {
      window.setInterval(function () {
        if (document.hidden || selectedIndex !== null) return;
        var nextIdx = (reelIdx + 1) % reelImgs.length;
        if (!reelImgs[nextIdx].complete || reelImgs[nextIdx].naturalWidth === 0) return;
        reelImgs[reelIdx].classList.remove('is-active');
        reelIdx = nextIdx;
        reelImgs[reelIdx].classList.add('is-active');
        if (reelCount) {
          reelCount.textContent = reelLabels[reelIdx] || ('0' + (reelIdx + 1) + ' / 07');
        }
      }, 4200);
    }
  }

  /* ---- Sync editable profile fields to home intro tile ---- */
  function syncProfileToHome() {
    if (!data || !data.profile) return;
    var introTile = homeTiles[0];
    if (!introTile) return;
    var locSpan = introTile.querySelector('.meta > span');
    if (locSpan && data.profile.location) {
      locSpan.textContent = data.profile.location;
    }
    var bigEl = introTile.querySelector('.intro-big');
    if (bigEl && data.profile.firstName && data.profile.lastName) {
      bigEl.textContent = '';
      bigEl.appendChild(document.createTextNode(data.profile.firstName));
      bigEl.appendChild(document.createElement('br'));
      bigEl.appendChild(document.createTextNode(data.profile.lastName));
      var burst = document.createElement('span');
      burst.className = 'burst';
      burst.setAttribute('aria-hidden', 'true');
      bigEl.appendChild(burst);
    }
  }

  /* ---- Intro cascade ---- */
  function runIntroIfFresh() {
    if (prefersReducedMotion()) return;
    var seen = false;
    try {
      seen = window.sessionStorage.getItem('sumitPrinted') === '1';
      window.sessionStorage.setItem('sumitPrinted', '1');
    } catch (e) {
      seen = false;
    }
    if (seen) return;

    var cover = document.createElement('div');
    cover.className = 'intro-cover grid-layer';
    cover.setAttribute('aria-hidden', 'true');

    var maskEls = new Array(13);
    COL_GROUPS.forEach(function (indices, cIdx) {
      var col = document.createElement('div');
      col.className = 'col col-' + (cIdx + 1);
      indices.forEach(function (i) {
        var mask = document.createElement('div');
        var color = COLORS[(3 * i + 4) % 13];
        mask.className = 'mask tile--' + color;
        mask.setAttribute('data-area', AREAS[i]);
        var mark = document.createElement('span');
        mark.className = 'mask-mark';
        mark.textContent = INTRO_MARKS[i];
        mask.appendChild(mark);
        col.appendChild(mask);
        maskEls[i] = mask;
      });
      cover.appendChild(col);
    });

    document.body.insertBefore(cover, document.querySelector('.grain'));

    var vw = window.innerWidth || 1;
    var vh = window.innerHeight || 1;
    var order = homeTiles.map(function (el, i) {
      var r = el.getBoundingClientRect();
      return { i: i, score: r.left / vw + 0.65 * (r.top / vh) };
    });
    order.sort(function (a, b) {
      return a.score - b.score || a.i - b.i;
    });

    var anims = [];
    order.forEach(function (entry, j) {
      var i = entry.i;
      var delay = 135 + 68 * j;
      var axis = i % 2 === 0 ? 'Y' : 'X';
      var a1 = maskEls[i].animate(
        [
          { transform: 'perspective(1100px) rotate' + axis + '(0deg)' },
          { transform: 'perspective(1100px) rotate' + axis + '(90deg)' }
        ],
        { delay: delay, duration: 200, easing: 'ease-in', fill: 'both' }
      );
      var a2 = homeTiles[i].animate(
        [
          { transform: 'perspective(1100px) rotate' + axis + '(-90deg)' },
          { transform: 'perspective(1100px) rotate' + axis + '(0deg)' }
        ],
        {
          delay: delay + 200,
          duration: 360,
          easing: 'cubic-bezier(0.14, 0.82, 0.25, 1)',
          fill: 'backwards'
        }
      );
      anims.push(a1, a2);
    });

    var cleaned = false;
    function finishIntro() {
      if (cleaned) return;
      cleaned = true;
      window.removeEventListener('keydown', onInterrupt, true);
      window.removeEventListener('pointerdown', onInterrupt, true);
      window.removeEventListener('resize', onInterrupt, true);
      anims.forEach(function (a) {
        try { a.cancel(); } catch (e) {}
      });
      homeTiles.forEach(function (t) {
        t.style.transform = '';
      });
      if (cover.parentNode) cover.parentNode.removeChild(cover);
      introCleanup = null;
    }

    function onInterrupt() {
      finishIntro();
    }

    introCleanup = finishIntro;
    window.addEventListener('keydown', onInterrupt, true);
    window.addEventListener('pointerdown', onInterrupt, true);
    window.addEventListener('resize', onInterrupt, true);

    Promise.all(
      anims.map(function (a) {
        return a.finished.catch(function () {});
      })
    ).then(finishIntro);
  }

  /* ---- Demo teardown ---- */
  function stopTapeAudio() {
    if (schedulerTimer !== null) {
      window.clearInterval(schedulerTimer);
      schedulerTimer = null;
    }
    visualTimers.forEach(function (id) {
      window.clearTimeout(id);
    });
    visualTimers = [];
    tapePlaying = false;
    if (audioCtx) {
      var ctx = audioCtx;
      audioCtx = null;
      try { ctx.close(); } catch (e) {}
    }
    activePadEls.forEach(function (p) {
      p.classList.remove('is-step');
    });
    if (activePlayBtn) {
      activePlayBtn.textContent = 'Play';
      activePlayBtn.setAttribute('aria-pressed', 'false');
    }
  }

  function stopCvCamera() {
    if (cvMediaStream) {
      try {
        cvMediaStream.getTracks().forEach(function (t) { t.stop(); });
      } catch (e) {}
      cvMediaStream = null;
    }
    if (cvVideoEl) {
      try {
        cvVideoEl.pause();
        cvVideoEl.srcObject = null;
      } catch (e) {}
      cvVideoEl = null;
    }
  }

  function stopCvInspector() {
    if (cvRaf !== null) {
      window.cancelAnimationFrame(cvRaf);
      cvRaf = null;
    }
  }

  function abortGithub() {
    if (githubAbort) {
      try { githubAbort.abort(); } catch (e) {}
      githubAbort = null;
    }
  }

  function teardownDemos() {
    stopTapeAudio();
    stopCvInspector();
    stopCvCamera();
    abortGithub();
    activePadEls = [];
    activePlayBtn = null;
    activeCvCanvas = null;
    activeCvTelemetry = null;
    activeCvTip = null;
    activePipelineRefs = null;
    if (cvSource === 'cam') cvSource = 'part';
  }

  /* ---- Interactive Nordic Vision Real-Time Pixel CV Engine ---- */
  function cvMaxScore() {
    if (cvSource !== 'part') {
      return cvLiveScore;
    }
    var score = 0.05;
    for (var i = 0; i < cvDefects.length; i++) {
      if (cvDefects[i].severity > score) score = cvDefects[i].severity;
    }
    return score;
  }

  function updateCvTelemetryUI() {
    if (!activeCvTelemetry) return;
    var score = cvMaxScore();
    var isFail = score >= cvThreshold;
    var yieldPct = cvInspected > 0 ? Math.round((cvPassed / cvInspected) * 100) : 100;
    activeCvTelemetry.badge.textContent = isFail ? 'REJECT' : 'PASS';
    activeCvTelemetry.badge.className = 'cv-status-pill ' + (isFail ? 'is-fail' : 'is-pass');
    activeCvTelemetry.score.textContent = 'SCORE ' + score.toFixed(2);
    if (cvSource === 'cam') {
      activeCvTelemetry.meta.textContent = cvLatency.toFixed(1) + 'ms · LIVE CAM';
    } else if (cvSource === 'photo') {
      activeCvTelemetry.meta.textContent = cvLatency.toFixed(1) + 'ms · LOCAL IMG';
    } else {
      activeCvTelemetry.meta.textContent = cvLatency.toFixed(1) + 'ms · YIELD ' + yieldPct + '%';
    }
  }

  function ensureCvBuffers() {
    if (!cvProcCanvas) {
      cvProcCanvas = document.createElement('canvas');
      cvProcCanvas.width = 160;
      cvProcCanvas.height = 120;
    }
    if (!cvOutCanvas) {
      cvOutCanvas = document.createElement('canvas');
      cvOutCanvas.width = 160;
      cvOutCanvas.height = 120;
    }
  }

  function drawRealPixelFrame(ctx, W, H, mediaEl, mediaW, mediaH, stampLabel) {
    ensureCvBuffers();
    var t0 = performance.now();
    var PW = 160;
    var PH = 120;
    var pCtx = cvProcCanvas.getContext('2d', { willReadFrequently: true });
    var oCtx = cvOutCanvas.getContext('2d');
    if (!pCtx || !oCtx) return;

    /* Cover-fit source frame into 160x120 processing buffer */
    var srcAspect = mediaW / Math.max(1, mediaH);
    var dstAspect = PW / PH;
    var sx = 0, sy = 0, sw = mediaW, sh = mediaH;
    if (srcAspect > dstAspect) {
      sw = mediaH * dstAspect;
      sx = (mediaW - sw) * 0.5;
    } else {
      sh = mediaW / dstAspect;
      sy = (mediaH - sh) * 0.5;
    }
    pCtx.drawImage(mediaEl, sx, sy, sw, sh, 0, 0, PW, PH);

    var srcImg = pCtx.getImageData(0, 0, PW, PH);
    var src = srcImg.data;
    var gray = new Float32Array(PW * PH);
    for (var i = 0, p = 0; i < src.length; i += 4, p += 1) {
      gray[p] = 0.299 * src[i] + 0.587 * src[i + 1] + 0.114 * src[i + 2];
    }

    /* Real 3x3 Sobel gradient magnitude */
    var grad = new Float32Array(PW * PH);
    for (var y = 1; y < PH - 1; y += 1) {
      var row = y * PW;
      for (var x = 1; x < PW - 1; x += 1) {
        var idx = row + x;
        var gx =
          -gray[idx - PW - 1] + gray[idx - PW + 1] -
          2 * gray[idx - 1] + 2 * gray[idx + 1] -
          gray[idx + PW - 1] + gray[idx + PW + 1];
        var gy =
          -gray[idx - PW - 1] - 2 * gray[idx - PW] - gray[idx - PW + 1] +
          gray[idx + PW - 1] + 2 * gray[idx + PW] + gray[idx + PW + 1];
        var mag = Math.abs(gx) + Math.abs(gy);
        grad[idx] = mag > 255 ? 255 : mag;
      }
    }

    /* PatchCore-inspired 10x10 patch energy & anomaly deviation map (16x12 grid) */
    var PS = 10;
    var GX = PW / PS;
    var GY = PH / PS;
    var patchVal = new Float32Array(GX * GY);
    var sumE = 0;
    for (var py = 0; py < GY; py += 1) {
      for (var px = 0; px < GX; px += 1) {
        var gSum = 0;
        var lSum = 0;
        var lSq = 0;
        var cnt = 0;
        for (var dy = 0; dy < PS; dy += 1) {
          var rOff = (py * PS + dy) * PW + px * PS;
          for (var dx = 0; dx < PS; dx += 1) {
            var k = rOff + dx;
            var lv = gray[k];
            gSum += grad[k];
            lSum += lv;
            lSq += lv * lv;
            cnt += 1;
          }
        }
        var meanG = gSum / cnt;
        var meanL = lSum / cnt;
        var stdL = Math.sqrt(Math.max(0, lSq / cnt - meanL * meanL));
        var energy = meanG * 0.65 + stdL * 0.9;
        patchVal[py * GX + px] = energy;
        sumE += energy;
      }
    }
    var avgE = sumE / patchVal.length;
    var varE = 0;
    for (var eIdx = 0; eIdx < patchVal.length; eIdx += 1) {
      var diff = patchVal[eIdx] - avgE;
      varE += diff * diff;
    }
    var stdE = Math.sqrt(varE / patchVal.length) || 1;

    var patchScores = new Float32Array(GX * GY);
    var topBoxes = [];
    var maxScore = 0.08;
    for (var sy2 = 0; sy2 < GY; sy2 += 1) {
      for (var sx2 = 0; sx2 < GX; sx2 += 1) {
        var pIdx = sy2 * GX + sx2;
        var z = (patchVal[pIdx] - avgE) / stdE;
        var sc = Math.max(0.05, Math.min(0.98, 0.28 + z * 0.24));
        patchScores[pIdx] = sc;
        if (sc > maxScore) maxScore = sc;
        if (sx2 > 0 && sx2 < GX - 1 && sy2 > 0 && sy2 < GY - 1 && sc >= 0.48) {
          topBoxes.push({ gx: sx2, gy: sy2, score: sc });
        }
      }
    }
    topBoxes.sort(function (a, b) { return b.score - a.score; });

    /* Non-max suppression so boxes stay crisp & non-overlapping */
    var picked = [];
    for (var tb = 0; tb < topBoxes.length && picked.length < 3; tb += 1) {
      var cand = topBoxes[tb];
      var tooClose = false;
      for (var pk = 0; pk < picked.length; pk += 1) {
        if (Math.abs(picked[pk].gx - cand.gx) <= 2 && Math.abs(picked[pk].gy - cand.gy) <= 2) {
          tooClose = true;
          break;
        }
      }
      if (!tooClose) picked.push(cand);
    }

    if (cvMode === 'rgb') {
      ctx.drawImage(mediaEl, sx, sy, sw, sh, 0, 0, W, H);
    } else {
      var outImg = oCtx.createImageData(PW, PH);
      var out = outImg.data;
      if (cvMode === 'edges') {
        var edgeCut = Math.max(36, Math.round(cvThreshold * 185));
        for (var j = 0, q = 0; j < out.length; j += 4, q += 1) {
          var m = grad[q];
          if (m > edgeCut) {
            out[j] = 255;
            out[j + 1] = 87;
            out[j + 2] = 57;
            out[j + 3] = 255;
          } else if (m > 24) {
            var boost = Math.min(1, m / 135);
            out[j] = Math.round(11 + 59 * boost);
            out[j + 1] = Math.round(17 + 200 * boost);
            out[j + 2] = Math.round(22 + 112 * boost);
            out[j + 3] = 255;
          } else {
            out[j] = 11;
            out[j + 1] = 17;
            out[j + 2] = 22;
            out[j + 3] = 255;
          }
        }
      } else {
        /* PatchCore-style bilinear thermal heatmap overlay */
        for (var hy = 0; hy < PH; hy += 1) {
          var gyF = Math.min(GY - 1.001, Math.max(0, (hy - PS * 0.5) / PS));
          var gy0 = Math.floor(gyF);
          var gy1 = Math.min(GY - 1, gy0 + 1);
          var fy = gyF - gy0;
          for (var hx = 0; hx < PW; hx += 1) {
            var gxF = Math.min(GX - 1.001, Math.max(0, (hx - PS * 0.5) / PS));
            var gx0 = Math.floor(gxF);
            var gx1 = Math.min(GX - 1, gx0 + 1);
            var fx = gxF - gx0;

            var s00 = patchScores[gy0 * GX + gx0];
            var s10 = patchScores[gy0 * GX + gx1];
            var s01 = patchScores[gy1 * GX + gx0];
            var s11 = patchScores[gy1 * GX + gx1];
            var scH = (s00 * (1 - fx) + s10 * fx) * (1 - fy) + (s01 * (1 - fx) + s11 * fx) * fy;

            var pOff = hy * PW + hx;
            var base = gray[pOff] * 0.42;
            var hr, hg, hb;
            if (scH < 0.42) {
              var u1 = scH / 0.42;
              hr = 22 + u1 * 12;
              hg = 40 + u1 * 88;
              hb = 104 + u1 * 54;
            } else if (scH < 0.7) {
              var u2 = (scH - 0.42) / 0.28;
              hr = 34 + u2 * 220;
              hg = 128 + u2 * 102;
              hb = 158 * (1 - u2) + 60 * u2;
            } else {
              var u3 = Math.min(1, (scH - 0.7) / 0.28);
              hr = 255;
              hg = 230 * (1 - u3) + 87 * u3;
              hb = 60 * (1 - u3) + 57 * u3;
            }
            var k4 = pOff * 4;
            out[k4] = Math.min(255, Math.round(base * 0.45 + hr * 0.75));
            out[k4 + 1] = Math.min(255, Math.round(base * 0.45 + hg * 0.75));
            out[k4 + 2] = Math.min(255, Math.round(base * 0.45 + hb * 0.75));
            out[k4 + 3] = 255;
          }
        }
      }
      oCtx.putImageData(outImg, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(cvOutCanvas, 0, 0, W, H);
    }

    /* Draw live detected patch anomaly ROI boxes */
    var scaleW = W / PW;
    var scaleH = H / PH;
    for (var bi = 0; bi < picked.length; bi += 1) {
      var bx0 = picked[bi];
      var trig = bx0.score >= cvThreshold;
      var col = trig ? '#FF5739' : '#46D986';
      var rx = (bx0.gx * PS - 4) * scaleW;
      var ry = (bx0.gy * PS - 4) * scaleH;
      var rw = (PS + 8) * scaleW;
      var rh = (PS + 8) * scaleH;
      ctx.strokeStyle = col;
      ctx.lineWidth = trig ? 2 : 1.4;
      ctx.strokeRect(rx, ry, rw, rh);

      var bTag = (trig ? 'DEF ' : 'LOW ') + bx0.score.toFixed(2);
      ctx.font = '700 10px monospace';
      var bw = ctx.measureText(bTag).width + 6;
      var lx = Math.max(6, Math.min(W - bw - 6, rx));
      var ly = Math.max(15, ry - 3);
      ctx.fillStyle = col;
      ctx.fillRect(lx, ly - 11, bw, 13);
      ctx.fillStyle = '#151210';
      ctx.fillText(bTag, lx + 3, ly - 1);
    }

    cvLiveScore = maxScore;
    cvLatency = Math.max(1.2, performance.now() - t0);
    updateCvTelemetryUI();

    /* Corner optical HUD brackets + stamp */
    var fail = cvLiveScore >= cvThreshold;
    ctx.strokeStyle = fail ? '#FF5739' : '#46D986';
    ctx.lineWidth = 2.5;
    var cL = 14;
    ctx.beginPath();
    ctx.moveTo(8, 8 + cL); ctx.lineTo(8, 8); ctx.lineTo(8 + cL, 8);
    ctx.moveTo(W - 8 - cL, 8); ctx.lineTo(W - 8, 8); ctx.lineTo(W - 8, 8 + cL);
    ctx.moveTo(8, H - 8 - cL); ctx.lineTo(8, H - 8); ctx.lineTo(8 + cL, H - 8);
    ctx.moveTo(W - 8 - cL, H - 8); ctx.lineTo(W - 8, H - 8); ctx.lineTo(W - 8, H - 8 - cL);
    ctx.stroke();

    ctx.fillStyle = 'rgba(21, 18, 16, 0.78)';
    ctx.fillRect(10, H - 26, 178, 17);
    ctx.fillStyle = '#F7F3E7';
    ctx.font = '600 10px monospace';
    ctx.fillText(stampLabel + ' · ' + cvMode.toUpperCase(), 15, H - 14);
  }

  function drawCvFrame(now) {
    if (!activeCvCanvas) {
      cvRaf = null;
      return;
    }
    var ctx = activeCvCanvas.getContext('2d');
    if (!ctx) return;
    var W = 320;
    var H = 240;
    ctx.setTransform(activeCvCanvas.width / W, 0, 0, activeCvCanvas.height / H, 0, 0);

    if (cvSource === 'cam') {
      if (cvVideoEl && cvVideoEl.readyState >= 2 && cvVideoEl.videoWidth > 0) {
        drawRealPixelFrame(ctx, W, H, cvVideoEl, cvVideoEl.videoWidth, cvVideoEl.videoHeight, 'LIVE CAM');
      } else {
        ctx.fillStyle = '#0B111A';
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#46D986';
        ctx.font = '700 11px monospace';
        ctx.fillText(cvNotice || 'INITIALIZING CAMERA…', 18, H / 2);
      }
      if (cvSource === 'cam' && activeCvCanvas) {
        cvRaf = window.requestAnimationFrame(drawCvFrame);
      }
      return;
    }

    if (cvSource === 'photo' && cvUploadedImg && cvUploadedImg.naturalWidth > 0) {
      drawRealPixelFrame(ctx, W, H, cvUploadedImg, cvUploadedImg.naturalWidth, cvUploadedImg.naturalHeight, cvUploadedName.slice(0, 14));
      cvRaf = null;
      return;
    }

    var cx = W / 2;
    var cy = H / 2;
    var outerR = 78;
    var innerR = 33;

    var scanT = prefersReducedMotion() ? 1 : Math.min(1, (now - cvScanStart) / 280);

    ctx.clearRect(0, 0, W, H);

    /* Background by vision mode */
    if (cvMode === 'edges') {
      ctx.fillStyle = '#0B1116';
      ctx.fillRect(0, 0, W, H);
    } else if (cvMode === 'heatmap') {
      ctx.fillStyle = '#101424';
      ctx.fillRect(0, 0, W, H);
    } else {
      var bgGrad = ctx.createRadialGradient(cx, cy, 18, cx, cy, 155);
      bgGrad.addColorStop(0, '#2A2F36');
      bgGrad.addColorStop(1, '#111317');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);
    }

    /* Optical calibration grid */
    ctx.strokeStyle = cvMode === 'edges' ? 'rgba(70, 217, 134, 0.14)' : 'rgba(247, 243, 231, 0.08)';
    ctx.lineWidth = 1;
    for (var gx = 32; gx < W; gx += 32) {
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, H);
      ctx.stroke();
    }
    for (var gy = 32; gy < H; gy += 32) {
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(W, gy);
      ctx.stroke();
    }

    /* Rotary glass backlight ring */
    ctx.beginPath();
    ctx.arc(cx, cy, outerR + 18, 0, Math.PI * 2);
    ctx.strokeStyle = cvMode === 'edges' ? 'rgba(70, 217, 134, 0.25)' : 'rgba(247, 243, 231, 0.2)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    /* Draw machined precision part */
    if (cvMode === 'edges') {
      ctx.beginPath();
      ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
      ctx.strokeStyle = '#46D986';
      ctx.lineWidth = 2.2;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
      ctx.strokeStyle = '#46D986';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, (outerR + innerR) / 2, 0, Math.PI * 2);
      ctx.setLineDash([4, 6]);
      ctx.strokeStyle = 'rgba(117, 159, 250, 0.65)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.setLineDash([]);

      /* Dimension callout lines */
      ctx.strokeStyle = 'rgba(247, 243, 231, 0.5)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx - outerR, cy - outerR - 12);
      ctx.lineTo(cx + outerR, cy - outerR - 12);
      ctx.stroke();
      ctx.fillStyle = '#F7F3E7';
      ctx.font = '600 10px monospace';
      ctx.fillText('OD ' + cvPartOd, cx - 28, cy - outerR - 16);
    } else {
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
      ctx.arc(cx, cy, innerR, 0, Math.PI * 2, true);
      ctx.clip();

      if (cvMode === 'heatmap') {
        var hmBase = ctx.createRadialGradient(cx, cy, innerR, cx, cy, outerR);
        hmBase.addColorStop(0, '#1B2D6E');
        hmBase.addColorStop(0.55, '#1D4D8F');
        hmBase.addColorStop(1, '#16285A');
        ctx.fillStyle = hmBase;
        ctx.fillRect(cx - outerR, cy - outerR, outerR * 2, outerR * 2);
      } else {
        var metal = ctx.createLinearGradient(
          cx - outerR * Math.cos(cvPartAngle),
          cy - outerR * Math.sin(cvPartAngle),
          cx + outerR * Math.cos(cvPartAngle),
          cy + outerR * Math.sin(cvPartAngle)
        );
        metal.addColorStop(0, '#6B727D');
        metal.addColorStop(0.32, '#C8CFD8');
        metal.addColorStop(0.52, '#E9EEF4');
        metal.addColorStop(0.75, '#8A929E');
        metal.addColorStop(1, '#555C66');
        ctx.fillStyle = metal;
        ctx.fillRect(cx - outerR, cy - outerR, outerR * 2, outerR * 2);

        /* Subtle lathe machining grooves */
        ctx.strokeStyle = 'rgba(21, 18, 16, 0.14)';
        ctx.lineWidth = 1;
        for (var rg = innerR + 6; rg < outerR - 4; rg += 7) {
          ctx.beginPath();
          ctx.arc(cx, cy, rg, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      /* Render defects on part surface */
      for (var d = 0; d < cvDefects.length; d++) {
        var df = cvDefects[d];
        if (cvMode === 'heatmap') {
          var rad = df.r * 2.2;
          var hGrad = ctx.createRadialGradient(df.x, df.y, 2, df.x, df.y, rad);
          hGrad.addColorStop(0, 'rgba(255, 245, 160, 0.98)');
          hGrad.addColorStop(0.32, 'rgba(255, 87, 57, 0.92)');
          hGrad.addColorStop(0.68, 'rgba(255, 144, 203, 0.45)');
          hGrad.addColorStop(1, 'rgba(29, 77, 143, 0)');
          ctx.fillStyle = hGrad;
          ctx.beginPath();
          ctx.arc(df.x, df.y, rad, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.save();
          ctx.translate(df.x, df.y);
          ctx.rotate(df.angle || 0);
          if (df.type === 'scratch') {
            ctx.strokeStyle = '#1E1A18';
            ctx.lineWidth = 2.6;
            ctx.beginPath();
            ctx.moveTo(-df.r, -2);
            ctx.lineTo(0, 2);
            ctx.lineTo(df.r, -1);
            ctx.stroke();
            ctx.strokeStyle = 'rgba(255,255,255,0.45)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(-df.r + 1, 0);
            ctx.lineTo(df.r - 1, 1);
            ctx.stroke();
          } else {
            ctx.fillStyle = '#241E1C';
            ctx.beginPath();
            ctx.arc(0, 0, df.r * 0.45, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      }

      ctx.restore();

      /* Crisp part bevel rings */
      ctx.beginPath();
      ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
      ctx.strokeStyle = cvMode === 'heatmap' ? 'rgba(117, 159, 250, 0.7)' : 'rgba(247, 243, 231, 0.65)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
      ctx.stroke();
    }

    /* Outer PART ROI bounding box tightly enclosing the inspected component */
    var partFail = cvMaxScore() >= cvThreshold;
    var partRoiColor = partFail ? '#FF5739' : '#46D986';
    var prPad = 8;
    ctx.strokeStyle = partRoiColor;
    ctx.lineWidth = 1.6;
    ctx.setLineDash([6, 4]);
    ctx.strokeRect(cx - outerR - prPad, cy - outerR - prPad, (outerR + prPad) * 2, (outerR + prPad) * 2);
    ctx.setLineDash([]);

    var prLabel = 'PART ROI · OD ' + cvPartOd;
    ctx.font = '700 10px monospace';
    var prw = ctx.measureText(prLabel).width + 8;
    ctx.fillStyle = partRoiColor;
    ctx.fillRect(cx - outerR - prPad, cy - outerR - prPad - 13, prw, 13);
    ctx.fillStyle = '#151210';
    ctx.fillText(prLabel, cx - outerR - prPad + 4, cy - outerR - prPad - 3);

    /* Draw anomaly bounding boxes & edge contours strictly on the part */
    for (var b = 0; b < cvDefects.length; b++) {
      var def = cvDefects[b];
      var triggered = def.severity >= cvThreshold;
      var boxColor = triggered ? '#FF5739' : '#46D986';
      var pad = def.r + 8;

      if (cvMode === 'edges') {
        ctx.save();
        ctx.translate(def.x, def.y);
        ctx.rotate(def.angle || 0);
        ctx.strokeStyle = triggered ? '#FF5739' : '#FF90CB';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-def.r, -3);
        ctx.lineTo(-def.r * 0.3, 4);
        ctx.lineTo(def.r * 0.4, -4);
        ctx.lineTo(def.r, 2);
        ctx.stroke();
        ctx.restore();
      }

      ctx.strokeStyle = boxColor;
      ctx.lineWidth = triggered ? 2 : 1.3;
      ctx.strokeRect(def.x - pad, def.y - pad, pad * 2, pad * 2);

      var tagText = (triggered ? 'DEF ' : 'LOW ') + def.severity.toFixed(2);
      ctx.font = '700 10px monospace';
      var tw = ctx.measureText(tagText).width + 8;
      var tx = Math.max(6, Math.min(W - tw - 6, def.x - pad));
      var ty = Math.max(16, def.y - pad - 4);
      ctx.fillStyle = boxColor;
      ctx.fillRect(tx, ty - 11, tw, 13);
      ctx.fillStyle = '#151210';
      ctx.fillText(tagText, tx + 4, ty - 1);
    }

    /* Animated laser scan bar */
    if (scanT < 1) {
      var sy = scanT * H;
      var sGrad = ctx.createLinearGradient(0, sy - 18, 0, sy + 2);
      sGrad.addColorStop(0, 'rgba(70, 217, 134, 0)');
      sGrad.addColorStop(1, 'rgba(70, 217, 134, 0.55)');
      ctx.fillStyle = sGrad;
      ctx.fillRect(0, sy - 18, W, 20);
      ctx.fillStyle = '#46D986';
      ctx.fillRect(0, sy, W, 2);
      cvRaf = window.requestAnimationFrame(drawCvFrame);
    } else {
      cvRaf = null;
    }

    /* HUD corner frame + live stamp */
    var overallFail = cvMaxScore() >= cvThreshold;
    ctx.strokeStyle = overallFail ? '#FF5739' : '#46D986';
    ctx.lineWidth = 2.5;
    var cLen = 14;
    ctx.beginPath();
    ctx.moveTo(8, 8 + cLen); ctx.lineTo(8, 8); ctx.lineTo(8 + cLen, 8);
    ctx.moveTo(W - 8 - cLen, 8); ctx.lineTo(W - 8, 8); ctx.lineTo(W - 8, 8 + cLen);
    ctx.moveTo(8, H - 8 - cLen); ctx.lineTo(8, H - 8); ctx.lineTo(8 + cLen, H - 8);
    ctx.moveTo(W - 8 - cLen, H - 8); ctx.lineTo(W - 8, H - 8); ctx.lineTo(W - 8, H - 8 - cLen);
    ctx.stroke();

    ctx.fillStyle = 'rgba(21, 18, 16, 0.72)';
    ctx.fillRect(10, H - 26, 138, 17);
    ctx.fillStyle = '#F7F3E7';
    ctx.font = '600 10px monospace';
    ctx.fillText(cvPartName + ' · ' + cvMode.toUpperCase(), 15, H - 14);
  }

  function triggerCvScan() {
    cvScanStart = performance.now();
    stopCvInspector();
    updateCvTelemetryUI();
    cvRaf = window.requestAnimationFrame(drawCvFrame);
  }

  function loadNextCvPart() {
    cvPartIdx = (cvPartIdx + 1) % cvPresets.length;
    var preset = cvPresets[cvPartIdx];
    cvPartName = preset.name;
    cvPartAngle = preset.angle;
    cvPartOd = preset.od;
    cvDefects = preset.defects.map(function (d) {
      return { x: d.x, y: d.y, r: d.r, type: d.type, severity: d.severity, angle: d.angle };
    });
    cvLatency = 9.4 + ((cvPartIdx * 1.7 + cvDefects.length * 0.9) % 4.6);
    cvInspected += 1;
    if (cvMaxScore() < cvThreshold) cvPassed += 1;
    triggerCvScan();
  }

  /* ---- Pocket Tape Web Audio scheduler ---- */
  function startTapeAudio() {
    var AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    stopTapeAudio();
    var ctx = new AudioCtx();
    audioCtx = ctx;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(function () {});
    }
    tapePlaying = true;
    currentStep = 0;
    nextNoteTime = ctx.currentTime + 0.03;
    if (activePlayBtn) {
      activePlayBtn.textContent = 'Stop';
      activePlayBtn.setAttribute('aria-pressed', 'true');
    }

    function schedule() {
      if (!tapePlaying || audioCtx !== ctx) return;
      var now = ctx.currentTime;
      if (nextNoteTime < now) {
        nextNoteTime = now + 0.01;
      }
      while (nextNoteTime < now + 0.11) {
        var stepIdx = currentStep;
        var t = nextNoteTime;
        if (tapeSteps[stepIdx]) {
          var osc = ctx.createOscillator();
          var gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(FREQS[stepIdx], t);
          gain.gain.setValueAtTime(0, t);
          gain.gain.linearRampToValueAtTime(0.13, t + 0.012);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t);
          osc.stop(t + 0.26);
        }
        (function (idx, targetCtx) {
          var waitMs = Math.max(0, (t - ctx.currentTime) * 1000);
          var tid = window.setTimeout(function () {
            if (!tapePlaying || audioCtx !== targetCtx) return;
            activePadEls.forEach(function (pad, pi) {
              pad.classList.toggle('is-step', pi === idx);
            });
          }, waitMs);
          visualTimers.push(tid);
        })(stepIdx, ctx);

        currentStep = (currentStep + 1) % 8;
        nextNoteTime += 30 / tapeBpm;
      }
    }

    schedule();
    schedulerTimer = window.setInterval(schedule, 25);
  }

  function startCvWebcam(onFallback) {
    stopCvCamera();
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      cvNotice = 'CAMERA API UNAVAILABLE';
      cvSource = 'part';
      if (onFallback) onFallback();
      triggerCvScan();
      return;
    }
    cvSource = 'cam';
    cvNotice = 'REQUESTING LOCAL CAMERA…';
    if (activeCvTip) activeCvTip.textContent = '100% local · zero upload';
    triggerCvScan();
    navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 320 }, height: { ideal: 240 } }, audio: false })
      .then(function (stream) {
        if (cvSource !== 'cam' || !activeCvCanvas) {
          stream.getTracks().forEach(function (t) { t.stop(); });
          return;
        }
        cvMediaStream = stream;
        var vid = document.createElement('video');
        vid.playsInline = true;
        vid.muted = true;
        vid.srcObject = stream;
        vid.play().catch(function () {});
        cvVideoEl = vid;
        cvNotice = '';
        triggerCvScan();
      })
      .catch(function () {
        cvNotice = 'CAMERA BLOCKED · USING PART';
        cvSource = 'part';
        if (activeCvTip) activeCvTip.textContent = 'Camera denied · tap ring';
        if (onFallback) onFallback();
        triggerCvScan();
      });
  }

  function loadCvImageFile(file, onLoaded) {
    if (!file || !file.type || file.type.indexOf('image/') !== 0) return;
    var url = URL.createObjectURL(file);
    var im = new Image();
    im.onload = function () {
      URL.revokeObjectURL(url);
      stopCvCamera();
      cvUploadedImg = im;
      cvUploadedName = (file.name || 'PHOTO').replace(/\.[^.]+$/, '').toUpperCase();
      cvSource = 'photo';
      if (activeCvTip) activeCvTip.textContent = 'Drop another photo or switch mode';
      if (onLoaded) onLoaded();
      triggerCvScan();
    };
    im.onerror = function () {
      URL.revokeObjectURL(url);
    };
    im.src = url;
  }

  function updatePipelineUI() {
    if (!activePipelineRefs || !data || !data.pipelineStages) return;
    var stages = data.pipelineStages;
    var st = stages[activePipelineIdx] || stages[0];
    activePipelineRefs.chips.forEach(function (el, idx) {
      var active = idx === activePipelineIdx;
      el.classList.toggle('is-active', active);
      el.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    if (activePipelineRefs.stepBtns) {
      activePipelineRefs.stepBtns.forEach(function (el, idx) {
        el.setAttribute('aria-pressed', idx === activePipelineIdx ? 'true' : 'false');
      });
    }
    if (activePipelineRefs.barLatency) {
      activePipelineRefs.barLatency.textContent = 'STAGE ' + st.num + ' / 06 · ' + st.latency;
    }
    if (activePipelineRefs.barTag) {
      activePipelineRefs.barTag.textContent = st.tagline.toUpperCase();
    }
    if (activePipelineRefs.head) {
      activePipelineRefs.head.textContent = st.num + ' · ' + st.title;
    }
    if (activePipelineRefs.stack) {
      activePipelineRefs.stack.textContent = st.stack;
    }
    if (activePipelineRefs.desc) {
      activePipelineRefs.desc.textContent = st.detail;
    }
  }

  /* ---- Layout placement calculation ---- */
  function getPlacement(s, portrait) {
    var cols = s <= 1 ? '2-3' : s <= 4 ? '4-5' : '1-2';
    var sheet;
    var reserved;
    if (portrait) {
      if (s === 7) {
        sheet = 'top3';
        reserved = [0, 1, 9, 10];
      } else if (s === 3 || s === 4 || s === 6 || s === 8 || s === 11 || s === 12) {
        sheet = 'top4';
        reserved = [0, 1, 2, 5, 9, 10];
      } else {
        sheet = 'bot3';
        reserved = [3, 4, 6, 8, 11, 12];
      }
    } else {
      sheet = s === 7 ? 'top3' : (s === 3 || s === 4 || s === 6 || s === 8 || s === 11 || s === 12) ? 'top4' : 'bot3';
      if (s <= 1) {
        reserved = [2, 3, 4, 5, 6];
      } else if (s <= 4) {
        reserved = [7, 8, 9, 10, 11, 12];
      } else {
        reserved = [0, 1, 2, 3, 4];
      }
    }
    return { cols: cols, sheet: sheet, reserved: new Set(reserved) };
  }

  /* ---- Build a single supporting block inside a back cell ---- */
  function renderBlock(cell, block, ctxRefs) {
    if (!block) return;

    if (block.type === 'title') {
      var h2 = document.createElement('h2');
      h2.className = 'back-title fit-text';
      h2.textContent = block.text;
      cell.appendChild(h2);
      return;
    }

    if (block.type === 'fact') {
      var p = document.createElement('div');
      p.className = 'back-fact fit-text';
      p.textContent = block.text;
      cell.appendChild(p);
      return;
    }

    if (block.type === 'photo') {
      var pBtn = document.createElement('button');
      pBtn.type = 'button';
      pBtn.className = 'photo-btn';
      pBtn.setAttribute('aria-label', 'Inspect photo: ' + (block.alt || 'Lab photo'));
      var img = document.createElement('img');
      img.src = block.src;
      img.alt = block.alt || '';
      img.decoding = 'async';
      if (block.pos) {
        img.style.objectPosition = block.pos;
      }
      pBtn.appendChild(img);
      pBtn.addEventListener('click', function () {
        var idx =
          typeof block.galleryIndex === 'number'
            ? block.galleryIndex
            : findGalleryIndex(block.src);
        openLightbox(idx, pBtn);
      });
      cell.appendChild(pBtn);
      return;
    }

    if (block.type === 'topic') {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pill';
      btn.textContent = block.label;
      btn.addEventListener('click', function () {
        switchTopic(block.to);
      });
      cell.appendChild(btn);
      return;
    }

    if (block.type === 'external') {
      var a = document.createElement('a');
      a.className = 'ext';
      a.href = block.href;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = block.label;
      cell.appendChild(a);
      return;
    }

    if (block.type === 'wave') {
      var svg = document.createElementNS(SVG_NS, 'svg');
      svg.setAttribute('class', 'back-svg');
      svg.setAttribute('aria-hidden', 'true');
      drawWaveform(svg, block.f || 5);
      cell.appendChild(svg);
      return;
    }

    if (block.type === 'code') {
      var code = document.createElement('div');
      code.className = 'back-code';
      code.textContent = block.text;
      cell.appendChild(code);
      return;
    }

    if (block.type === 'meter') {
      var m = document.createElement('div');
      m.className = 'meter';
      var num = document.createElement('div');
      num.className = 'meter-num';
      num.textContent = block.value + '%';
      var lbl = document.createElement('div');
      lbl.className = 'meter-label';
      lbl.textContent = block.label;
      var track = document.createElement('div');
      track.className = 'meter-track';
      var fill = document.createElement('div');
      fill.className = 'meter-fill';
      fill.style.width = block.value + '%';
      track.appendChild(fill);
      m.appendChild(num);
      m.appendChild(lbl);
      m.appendChild(track);
      cell.appendChild(m);
      return;
    }

    if (block.type === 'control') {
      if (block.kind === 'buttons') {
        var grid = document.createElement('div');
        grid.className = 'pads';
        activePadEls = [];
        for (var k = 0; k < 8; k++) {
          (function (idx) {
            var pad = document.createElement('button');
            pad.type = 'button';
            pad.className = 'pad';
            pad.textContent = String(idx + 1);
            pad.setAttribute('aria-label', 'Step ' + (idx + 1));
            pad.setAttribute('aria-pressed', tapeSteps[idx] ? 'true' : 'false');
            pad.addEventListener('click', function () {
              tapeSteps[idx] = !tapeSteps[idx];
              pad.setAttribute('aria-pressed', tapeSteps[idx] ? 'true' : 'false');
            });
            grid.appendChild(pad);
            activePadEls.push(pad);
          })(k);
        }
        cell.appendChild(grid);
        return;
      }

      if (block.kind === 'play') {
        var playBtn = document.createElement('button');
        playBtn.type = 'button';
        playBtn.className = 'pill';
        playBtn.textContent = tapePlaying ? 'Stop' : 'Play';
        playBtn.setAttribute('aria-pressed', tapePlaying ? 'true' : 'false');
        playBtn.addEventListener('click', function () {
          if (tapePlaying) {
            stopTapeAudio();
          } else {
            startTapeAudio();
          }
        });
        activePlayBtn = playBtn;
        cell.appendChild(playBtn);
        return;
      }

      if (block.kind === 'signal') {
        var sigSvg = document.createElementNS(SVG_NS, 'svg');
        sigSvg.setAttribute('class', 'back-svg');
        sigSvg.setAttribute('role', 'img');
        sigSvg.setAttribute('aria-label', 'Waveform');
        drawWaveform(sigSvg, signalCycles);
        ctxRefs.signalSvg = sigSvg;
        cell.appendChild(sigSvg);
        return;
      }

      if (block.kind === 'pipelineViz') {
        var stages = (data && data.pipelineStages) || [];
        var pViz = document.createElement('div');
        pViz.className = 'pipe-viz';
        var pTrack = document.createElement('div');
        pTrack.className = 'pipe-track';
        if (!activePipelineRefs) activePipelineRefs = { chips: [], stepBtns: [] };
        activePipelineRefs.chips = [];

        stages.forEach(function (st, sIdx) {
          var chip = document.createElement('button');
          chip.type = 'button';
          chip.className = 'pipe-chip';
          chip.setAttribute('aria-pressed', sIdx === activePipelineIdx ? 'true' : 'false');
          var numEl = document.createElement('strong');
          numEl.textContent = st.num + ' ' + st.short;
          var latEl = document.createElement('span');
          latEl.textContent = st.latency;
          chip.appendChild(numEl);
          chip.appendChild(latEl);
          chip.addEventListener('click', function () {
            activePipelineIdx = sIdx;
            updatePipelineUI();
          });
          activePipelineRefs.chips.push(chip);
          pTrack.appendChild(chip);
        });

        var pBar = document.createElement('div');
        pBar.className = 'pipe-bar';
        var barL = document.createElement('span');
        var barR = document.createElement('span');
        pBar.appendChild(barL);
        pBar.appendChild(barR);
        activePipelineRefs.barLatency = barL;
        activePipelineRefs.barTag = barR;

        pViz.appendChild(pTrack);
        pViz.appendChild(pBar);
        cell.appendChild(pViz);
        updatePipelineUI();
        return;
      }

      if (block.kind === 'pipelineSteps') {
        var stages2 = (data && data.pipelineStages) || [];
        var sWrap = document.createElement('div');
        sWrap.className = 'landings';
        sWrap.setAttribute('role', 'group');
        sWrap.setAttribute('aria-label', 'Select CV pipeline stage');
        if (!activePipelineRefs) activePipelineRefs = { chips: [], stepBtns: [] };
        activePipelineRefs.stepBtns = [];
        stages2.forEach(function (st, sIdx) {
          var sb = document.createElement('button');
          sb.type = 'button';
          sb.className = 'landing-btn';
          sb.textContent = st.num + ' ' + st.short;
          sb.setAttribute('aria-pressed', sIdx === activePipelineIdx ? 'true' : 'false');
          sb.addEventListener('click', function () {
            activePipelineIdx = sIdx;
            updatePipelineUI();
          });
          activePipelineRefs.stepBtns.push(sb);
          sWrap.appendChild(sb);
        });
        cell.appendChild(sWrap);
        updatePipelineUI();
        return;
      }

      if (block.kind === 'pipelineMeta') {
        var pm = document.createElement('div');
        pm.className = 'pipe-meta';
        var pmH = document.createElement('div');
        pmH.className = 'pipe-meta-head';
        var pmS = document.createElement('div');
        pmS.className = 'pipe-meta-stack';
        var pmD = document.createElement('div');
        pmD.className = 'pipe-meta-desc';
        pm.appendChild(pmH);
        pm.appendChild(pmS);
        pm.appendChild(pmD);
        if (!activePipelineRefs) activePipelineRefs = { chips: [], stepBtns: [] };
        activePipelineRefs.head = pmH;
        activePipelineRefs.stack = pmS;
        activePipelineRefs.desc = pmD;
        cell.appendChild(pm);
        updatePipelineUI();
        return;
      }

      if (block.kind === 'openGallery') {
        var gBtn = document.createElement('button');
        gBtn.type = 'button';
        gBtn.className = 'pill';
        var total = (data && data.gallery && data.gallery.length) || 8;
        gBtn.textContent = 'View all ' + total;
        gBtn.addEventListener('click', function () {
          openLightbox(0, gBtn);
        });
        cell.appendChild(gBtn);
        return;
      }

      if (block.kind === 'cvCanvas') {
        var cvWrap = document.createElement('div');
        cvWrap.className = 'cv-stage';
        var cvs = document.createElement('canvas');
        cvs.width = 640;
        cvs.height = 480;
        cvs.tabIndex = 0;
        cvs.className = 'cv-canvas';
        cvs.setAttribute('role', 'button');
        cvs.setAttribute('aria-label', 'Interactive Nordic Vision inspection viewport. Click ring to inject defect, or drop an image to inspect.');

        function injectDefectAt(rx, ry) {
          if (cvSource !== 'part') return;
          if (cvDefects.length >= 4) cvDefects.shift();
          var sev = Math.round((0.52 + Math.random() * 0.4) * 100) / 100;
          cvDefects.push({
            x: rx,
            y: ry,
            r: 13 + Math.round(Math.random() * 6),
            type: Math.random() > 0.45 ? 'scratch' : 'pit',
            severity: sev,
            angle: (Math.random() - 0.5) * Math.PI
          });
          cvLatency = 10.6 + cvDefects.length * 1.1;
          triggerCvScan();
        }

        cvs.addEventListener('click', function (ev) {
          if (cvSource !== 'part') return;
          var rect = cvs.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          var rx = ((ev.clientX - rect.left) / rect.width) * 320;
          var ry = ((ev.clientY - rect.top) / rect.height) * 240;
          var dist = Math.hypot(rx - 160, ry - 120);
          if (dist >= 28 && dist <= 82) {
            injectDefectAt(rx, ry);
          } else {
            loadNextCvPart();
          }
        });

        cvs.addEventListener('keydown', function (ev) {
          if (ev.key === 'Enter' || ev.key === ' ') {
            ev.preventDefault();
            if (cvSource === 'part') {
              var ang = Math.random() * Math.PI * 2;
              var rad = 44 + Math.random() * 26;
              injectDefectAt(160 + Math.cos(ang) * rad, 120 + Math.sin(ang) * rad);
            }
          }
        });

        /* Drag-and-drop any image directly onto the CV inspection viewport */
        cvWrap.addEventListener('dragover', function (ev) {
          ev.preventDefault();
          cvWrap.classList.add('is-dragover');
        });
        cvWrap.addEventListener('dragleave', function () {
          cvWrap.classList.remove('is-dragover');
        });
        cvWrap.addEventListener('drop', function (ev) {
          ev.preventDefault();
          cvWrap.classList.remove('is-dragover');
          if (ev.dataTransfer && ev.dataTransfer.files && ev.dataTransfer.files[0]) {
            loadCvImageFile(ev.dataTransfer.files[0], ctxRefs.syncCvSourceBtns);
          }
        });

        var tip = document.createElement('span');
        tip.className = 'cv-tip';
        tip.textContent = cvSource === 'cam' ? '100% local · zero upload' : 'Tap ring or drop photo';
        activeCvTip = tip;
        cvWrap.appendChild(cvs);
        cvWrap.appendChild(tip);
        activeCvCanvas = cvs;
        cell.appendChild(cvWrap);
        window.requestAnimationFrame(function () {
          triggerCvScan();
        });
        return;
      }

      if (block.kind === 'cvTelemetry') {
        var tel = document.createElement('div');
        tel.className = 'cv-telemetry';
        var badge = document.createElement('div');
        badge.className = 'cv-status-pill';
        var scoreEl = document.createElement('div');
        scoreEl.className = 'cv-score';
        var metaEl = document.createElement('div');
        metaEl.className = 'cv-meta';
        tel.appendChild(badge);
        tel.appendChild(scoreEl);
        tel.appendChild(metaEl);
        activeCvTelemetry = { badge: badge, score: scoreEl, meta: metaEl };
        updateCvTelemetryUI();
        cell.appendChild(tel);
        return;
      }

      if (block.kind === 'cvSources') {
        var srcWrap = document.createElement('div');
        srcWrap.className = 'landings';
        srcWrap.setAttribute('role', 'group');
        srcWrap.setAttribute('aria-label', 'Inspection input source');

        var fileInput = document.createElement('input');
        fileInput.type = 'file';
        fileInput.accept = 'image/*';
        fileInput.style.display = 'none';
        fileInput.addEventListener('change', function () {
          if (fileInput.files && fileInput.files[0]) {
            loadCvImageFile(fileInput.files[0], syncSrcBtns);
          }
          fileInput.value = '';
        });

        var srcDefs = [
          { id: 'part', label: 'Next Part' },
          { id: 'photo', label: 'Photo' },
          { id: 'cam', label: 'Live Cam' }
        ];
        var srcBtns = [];

        function syncSrcBtns() {
          srcBtns.forEach(function (b, idx) {
            b.setAttribute('aria-pressed', srcDefs[idx].id === cvSource ? 'true' : 'false');
          });
        }
        ctxRefs.syncCvSourceBtns = syncSrcBtns;

        srcDefs.forEach(function (sd) {
          var sb = document.createElement('button');
          sb.type = 'button';
          sb.className = 'landing-btn';
          sb.textContent = sd.label;
          sb.setAttribute('aria-pressed', cvSource === sd.id ? 'true' : 'false');
          sb.addEventListener('click', function () {
            if (sd.id === 'part') {
              stopCvCamera();
              var wasPart = cvSource === 'part';
              cvSource = 'part';
              if (activeCvTip) activeCvTip.textContent = 'Tap ring or drop photo';
              syncSrcBtns();
              if (wasPart) {
                loadNextCvPart();
              } else {
                triggerCvScan();
              }
            } else if (sd.id === 'photo') {
              fileInput.click();
            } else if (sd.id === 'cam') {
              if (cvSource === 'cam') {
                stopCvCamera();
                cvSource = 'part';
                if (activeCvTip) activeCvTip.textContent = 'Tap ring or drop photo';
                syncSrcBtns();
                triggerCvScan();
              } else {
                startCvWebcam(syncSrcBtns);
                syncSrcBtns();
              }
            }
          });
          srcBtns.push(sb);
          srcWrap.appendChild(sb);
        });

        srcWrap.appendChild(fileInput);
        cell.appendChild(srcWrap);
        return;
      }

      if (block.kind === 'cvModes') {
        var mWrap = document.createElement('div');
        mWrap.className = 'landings';
        mWrap.setAttribute('role', 'group');
        mWrap.setAttribute('aria-label', 'Vision overlay mode');
        var modes = [
          { id: 'rgb', label: 'RGB' },
          { id: 'heatmap', label: 'Heatmap' },
          { id: 'edges', label: 'Edges' }
        ];
        var mBtns = [];
        modes.forEach(function (m) {
          var mb = document.createElement('button');
          mb.type = 'button';
          mb.className = 'landing-btn';
          mb.textContent = m.label;
          mb.setAttribute('aria-pressed', cvMode === m.id ? 'true' : 'false');
          mb.addEventListener('click', function () {
            cvMode = m.id;
            mBtns.forEach(function (other, oi) {
              other.setAttribute('aria-pressed', modes[oi].id === m.id ? 'true' : 'false');
            });
            triggerCvScan();
          });
          mBtns.push(mb);
          mWrap.appendChild(mb);
        });
        cell.appendChild(mWrap);
        return;
      }
    }

    if (block.type === 'stepper') {
      var st = document.createElement('div');
      st.className = 'stepper';
      var val = document.createElement('div');
      val.className = 'stepper-val';
      val.setAttribute('aria-live', 'polite');

      var row = document.createElement('div');
      row.className = 'stepper-row';
      var dec = document.createElement('button');
      dec.type = 'button';
      dec.className = 'step-btn';
      dec.textContent = '−';
      var incBtn = document.createElement('button');
      incBtn.type = 'button';
      incBtn.className = 'step-btn';
      incBtn.textContent = '+';

      if (block.kind === 'tempo') {
        dec.setAttribute('aria-label', 'Decrease tempo');
        incBtn.setAttribute('aria-label', 'Increase tempo');
        function syncTempo() {
          val.textContent = tapeBpm + ' bpm';
          dec.disabled = tapeBpm <= 70;
          incBtn.disabled = tapeBpm >= 160;
        }
        dec.addEventListener('click', function () {
          if (tapeBpm > 70) {
            tapeBpm = Math.max(70, tapeBpm - 5);
            syncTempo();
          }
        });
        incBtn.addEventListener('click', function () {
          if (tapeBpm < 160) {
            tapeBpm = Math.min(160, tapeBpm + 5);
            syncTempo();
          }
        });
        syncTempo();
      } else if (block.kind === 'cvThresh') {
        dec.setAttribute('aria-label', 'Decrease anomaly threshold');
        incBtn.setAttribute('aria-label', 'Increase anomaly threshold');
        function syncThresh() {
          val.textContent = 'th ' + cvThreshold.toFixed(2);
          dec.disabled = cvThreshold <= 0.2;
          incBtn.disabled = cvThreshold >= 0.9;
          updateCvTelemetryUI();
          if (activeCvCanvas) drawCvFrame(performance.now() + 999);
        }
        dec.addEventListener('click', function () {
          if (cvThreshold > 0.2) {
            cvThreshold = Math.max(0.2, Math.round((cvThreshold - 0.05) * 100) / 100);
            syncThresh();
          }
        });
        incBtn.addEventListener('click', function () {
          if (cvThreshold < 0.9) {
            cvThreshold = Math.min(0.9, Math.round((cvThreshold + 0.05) * 100) / 100);
            syncThresh();
          }
        });
        syncThresh();
      } else {
        dec.setAttribute('aria-label', 'Decrease cycles');
        incBtn.setAttribute('aria-label', 'Increase cycles');
        function formatCycles(v) {
          var sVal = Number(v.toFixed(1));
          return String(sVal) + ' cycles';
        }
        function syncCycles() {
          val.textContent = formatCycles(signalCycles);
          dec.disabled = signalCycles <= 1;
          incBtn.disabled = signalCycles >= 12;
          if (ctxRefs.signalSvg) {
            drawWaveform(ctxRefs.signalSvg, signalCycles);
          }
        }
        dec.addEventListener('click', function () {
          if (signalCycles > 1) {
            signalCycles = Math.max(1, Math.round((signalCycles - 0.5) * 10) / 10);
            syncCycles();
          }
        });
        incBtn.addEventListener('click', function () {
          if (signalCycles < 12) {
            signalCycles = Math.min(12, Math.round((signalCycles + 0.5) * 10) / 10);
            syncCycles();
          }
        });
        syncCycles();
      }

      row.appendChild(dec);
      row.appendChild(incBtn);
      st.appendChild(val);
      st.appendChild(row);
      cell.appendChild(st);
      return;
    }

    if (block.type === 'repos') {
      var username = validGithubUsername();
      var list = document.createElement('div');
      list.className = 'repo-list';

      function renderFallback() {
        list.textContent = '';
        var link = document.createElement('a');
        link.className = 'ext';
        link.href = 'https://github.com/' + encodeURIComponent(username);
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = 'Visit GitHub';
        list.appendChild(link);
      }

      function renderRepos(repos) {
        if (!Array.isArray(repos) || repos.length === 0) return;
        if (!list.isConnected) return;
        list.textContent = '';
        repos.slice(0, 3).forEach(function (repo) {
          if (!repo || typeof repo.name !== 'string' || !repo.name) return;
          var aLink = document.createElement('a');
          aLink.className = 'ext';
          aLink.href =
            'https://github.com/' +
            encodeURIComponent(username) +
            '/' +
            encodeURIComponent(repo.name);
          aLink.target = '_blank';
          aLink.rel = 'noopener noreferrer';
          aLink.textContent = repo.name;
          list.appendChild(aLink);
        });
        if (!list.firstChild) renderFallback();
      }

      renderFallback();
      cell.appendChild(list);

      if (cachedRepos) {
        renderRepos(cachedRepos);
        return;
      }

      abortGithub();
      if (typeof AbortController !== 'undefined') {
        githubAbort = new AbortController();
      }
      var signal = githubAbort ? githubAbort.signal : undefined;
      window.fetch(
        'https://api.github.com/users/' + encodeURIComponent(username) + '/repos?sort=updated&per_page=3',
        { signal: signal }
      )
        .then(function (res) {
          if (!res.ok) throw new Error('HTTP ' + res.status);
          return res.json();
        })
        .then(function (repos) {
          if (Array.isArray(repos) && repos.length > 0) {
            cachedRepos = repos.slice(0, 3);
            renderRepos(cachedRepos);
          }
        })
        .catch(function () {
          /* Keep Visit GitHub fallback on network error, abort or rate limit. */
        });
      return;
    }

    if (block.type === 'field') {
      var label = document.createElement('label');
      label.className = 'field';
      var textSpan = document.createElement('span');
      textSpan.className = 'field-label';
      if (block.kind === 'email') {
        textSpan.textContent = 'Your email';
        var input = document.createElement('input');
        input.type = 'email';
        input.name = 'email';
        input.required = true;
        input.autocomplete = 'email';
        input.maxLength = 150;
        input.setAttribute('form', 'contact-form');
        input.value = draftEmail;
        input.addEventListener('input', function () {
          draftEmail = input.value;
        });
        ctxRefs.emailInput = input;
        label.appendChild(textSpan);
        label.appendChild(input);
      } else {
        textSpan.textContent = 'Project idea';
        var ta = document.createElement('textarea');
        ta.name = 'message';
        ta.required = true;
        ta.maxLength = 1500;
        ta.setAttribute('form', 'contact-form');
        ta.value = draftMessage;
        ta.addEventListener('input', function () {
          ta.setCustomValidity('');
          draftMessage = ta.value;
        });
        ctxRefs.messageInput = ta;
        label.appendChild(textSpan);
        label.appendChild(ta);
      }
      cell.appendChild(label);
      return;
    }

    if (block.type === 'submit') {
      var emailAddr = configuredEmail();
      var subBtn = document.createElement('button');
      subBtn.type = 'submit';
      subBtn.className = 'pill';
      subBtn.setAttribute('form', 'contact-form');
      subBtn.textContent = emailAddr ? 'Write email' : 'Save draft';
      cell.appendChild(subBtn);
      return;
    }

    if (block.type === 'status') {
      var stWrap = document.createElement('div');
      stWrap.className = 'status-wrap';
      var stEl = document.createElement('div');
      stEl.className = 'status-text';
      stEl.setAttribute('aria-live', 'polite');
      var configured = configuredEmail();
      var initialMsg = configured
        ? 'Review in your mail app before sending.'
        : 'Demo only. A draft saves to your device.';
      stEl.textContent = draftStatus || initialMsg;
      ctxRefs.statusEl = stEl;
      stWrap.appendChild(stEl);

      if (configured) {
        var copyBtn = document.createElement('button');
        copyBtn.type = 'button';
        copyBtn.className = 'status-copy-btn';
        copyBtn.textContent = 'Copy email';
        copyBtn.addEventListener('click', function () {
          function onCopied() {
            draftStatus = 'Copied ' + configured;
            stEl.textContent = draftStatus;
            copyBtn.textContent = 'Copied!';
            window.setTimeout(function () {
              if (copyBtn.isConnected) copyBtn.textContent = 'Copy email';
            }, 2200);
          }
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(configured).then(onCopied, function () {
              draftStatus = configured;
              stEl.textContent = draftStatus;
            });
          } else {
            draftStatus = configured;
            stEl.textContent = draftStatus;
          }
        });
        stWrap.appendChild(copyBtn);
      }

      cell.appendChild(stWrap);
    }
  }

  /* ---- Build the entire spread DOM ---- */
  function buildSpreadDOM(s, topicKey, openedByKey) {
    var portrait = isPortrait();
    currentLayoutMode = portrait ? 'portrait' : 'wide';
    var placement = getPlacement(s, portrait);
    var story = getStory(topicKey);
    var titleBlock = story.blocks[0];
    var titleText = titleBlock && titleBlock.text ? titleBlock.text : topicKey;

    spreadEl.innerHTML = '';
    spreadEl.setAttribute('data-cols', placement.cols);
    spreadEl.setAttribute('data-sheet', placement.sheet);
    spreadEl.setAttribute('aria-label', titleText);

    var ctxRefs = {};

    /* Semantic form element for contact topic */
    if (topicKey === 'hello') {
      var form = document.createElement('form');
      form.id = 'contact-form';
      form.style.position = 'absolute';
      form.style.width = '0';
      form.style.height = '0';
      form.style.overflow = 'hidden';
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var em = ctxRefs.emailInput;
        var ms = ctxRefs.messageInput;
        var st = ctxRefs.statusEl;
        if (!em || !ms) return;
        if (!em.checkValidity()) {
          em.reportValidity();
          em.focus();
          return;
        }
        if (ms.value.trim().length === 0) {
          ms.setCustomValidity('Please enter a project idea.');
          ms.reportValidity();
          ms.focus();
          return;
        }
        ms.setCustomValidity('');
        var body = ms.value + '\n\nReply to ' + em.value;
        var addr = configuredEmail();
        if (addr && /^[^\s@?&]+@[^\s@?&]+$/.test(addr)) {
          var addrParts = addr.split('@');
          var mailto =
            'mailto:' +
            encodeURIComponent(addrParts[0]) +
            '@' +
            encodeURIComponent(addrParts[1]) +
            '?subject=' +
            encodeURIComponent('Project enquiry') +
            '&body=' +
            encodeURIComponent(body);
          var link = document.createElement('a');
          link.href = mailto;
          link.style.display = 'none';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          draftStatus = 'Opening mail app for ' + addr + '…';
          if (st) st.textContent = draftStatus;
        } else {
          var blob = new Blob([body], { type: 'text/plain;charset=utf-8' });
          var url = URL.createObjectURL(blob);
          var dl = document.createElement('a');
          dl.href = url;
          dl.download = 'project-draft.txt';
          dl.style.display = 'none';
          document.body.appendChild(dl);
          dl.click();
          document.body.removeChild(dl);
          window.setTimeout(function () {
            URL.revokeObjectURL(url);
          }, 1000);
          draftStatus = 'Draft saved. Nothing sent.';
          if (st) st.textContent = draftStatus;
        }
      });
      spreadEl.appendChild(form);
    }

    var backCells = new Array(13);
    var closeBtn = null;
    var blockCursor = 0;

    COL_GROUPS.forEach(function (indices, cIdx) {
      var col = document.createElement('div');
      col.className = 'col col-' + (cIdx + 1);
      indices.forEach(function (j) {
        var cell = document.createElement('div');
        cell.setAttribute('data-i', String(j));
        cell.setAttribute('data-area', AREAS[j]);

        if (j === s) {
          cell.className = 'back back--selected';
          closeBtn = document.createElement('button');
          closeBtn.type = 'button';
          closeBtn.className = 'pill' + (openedByKey ? ' is-key-focus' : '');
          closeBtn.setAttribute('aria-label', 'Close and return to portfolio');
          var xSpan = document.createElement('span');
          xSpan.className = 'close-x';
          xSpan.setAttribute('aria-hidden', 'true');
          xSpan.textContent = '×';
          closeBtn.appendChild(xSpan);
          closeBtn.appendChild(document.createTextNode('Close'));
          closeBtn.addEventListener('blur', function () {
            closeBtn.classList.remove('is-key-focus');
          });
          closeBtn.addEventListener('click', function () {
            closeSpread(false);
          });
          cell.appendChild(closeBtn);
        } else if (placement.reserved.has(j)) {
          cell.className = 'back back--blank';
          cell.setAttribute('aria-hidden', 'true');
        } else {
          var color = COLORS[(j + 2 * s) % 13];
          cell.className = 'back back--' + color;
          var block = story.blocks[blockCursor];
          blockCursor += 1;
          renderBlock(cell, block, ctxRefs);
        }

        col.appendChild(cell);
        backCells[j] = cell;
      });
      spreadEl.appendChild(col);
    });

    /* Reading sheet */
    var sheet = document.createElement('article');
    sheet.className = 'sheet';
    sheet.setAttribute('aria-label', titleText);

    var inner = document.createElement('div');
    inner.className = 'sheet-inner';

    var prose = document.createElement('div');
    prose.className = 'prose';
    story.article.forEach(function (para) {
      var p = document.createElement('p');
      var pipeIdx = para.indexOf('|');
      if (pipeIdx !== -1) {
        var strong = document.createElement('strong');
        strong.className = 'subhead';
        strong.textContent = para.slice(0, pipeIdx);
        p.appendChild(strong);
        p.appendChild(document.createTextNode(para.slice(pipeIdx + 1)));
      } else {
        p.textContent = para;
      }
      prose.appendChild(p);
    });

    prose.addEventListener(
      'wheel',
      function (e) {
        e.preventDefault();
      },
      { passive: false }
    );
    prose.addEventListener('scroll', function () {
      var expected = pageIndex * (prose.clientWidth + COL_GAP);
      if (Math.abs(prose.scrollLeft - expected) > 1) {
        prose.scrollLeft = expected;
      }
    });

    var pager = document.createElement('div');
    pager.className = 'pager';
    pager.hidden = true;

    var backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'pager-btn';
    backBtn.textContent = 'Back';

    var countEl = document.createElement('span');
    countEl.className = 'pager-count';
    countEl.setAttribute('aria-live', 'polite');
    countEl.textContent = '1 / 1';

    var nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'pager-btn';
    nextBtn.textContent = 'Next';

    backBtn.addEventListener('click', function () {
      goPage(pageIndex - 1, backBtn, nextBtn);
    });
    nextBtn.addEventListener('click', function () {
      goPage(pageIndex + 1, nextBtn, backBtn);
    });

    pager.appendChild(backBtn);
    pager.appendChild(countEl);
    pager.appendChild(nextBtn);

    inner.appendChild(prose);
    inner.appendChild(pager);
    sheet.appendChild(inner);
    spreadEl.appendChild(sheet);

    return {
      backCells: backCells,
      sheet: sheet,
      closeBtn: closeBtn,
      prose: prose,
      pager: pager,
      backBtn: backBtn,
      nextBtn: nextBtn,
      countEl: countEl
    };
  }

  /* ---- Binary-search text fitting for titles & short fact cells ---- */
  function fitShortLabels() {
    var nodes = Array.prototype.slice.call(spreadEl.querySelectorAll('.fit-text'));
    if (!nodes.length) return;

    var items = [];
    for (var idx = 0; idx < nodes.length; idx++) {
      var el = nodes[idx];
      var parent = el.parentElement;
      if (!parent || parent.clientHeight === 0 || parent.clientWidth === 0) continue;
      items.push({
        el: el,
        lo: 6,
        hi: Math.min(155, parent.clientHeight * 0.74),
        maxH: parent.clientHeight * 0.93
      });
    }
    if (!items.length) return;

    for (var step = 0; step < 9; step++) {
      /* Batch writes */
      for (var w = 0; w < items.length; w++) {
        var mid = (items[w].lo + items[w].hi) / 2;
        items[w].mid = mid;
        items[w].el.style.fontSize = mid + 'px';
      }
      /* Batch reads */
      for (var r = 0; r < items.length; r++) {
        var it = items[r];
        var fits =
          it.el.scrollWidth <= it.el.clientWidth &&
          it.el.scrollHeight <= it.maxH;
        if (fits) {
          it.lo = it.mid;
        } else {
          it.hi = it.mid;
        }
      }
    }

    /* Final batch write: 98% of highest passing size rounded down to 0.1 */
    for (var f = 0; f < items.length; f++) {
      var finalSize = Math.floor(items[f].lo * 0.98 * 10) / 10;
      items[f].el.style.fontSize = finalSize + 'px';
    }
  }

  /* ---- Pagination measurement ---- */
  function paginateArticle() {
    var prose = spreadEl.querySelector('.prose');
    var pager = spreadEl.querySelector('.pager');
    if (!prose || !pager) return;
    var backBtn = pager.children[0];
    var countEl = pager.children[1];
    var nextBtn = pager.children[2];

    pager.hidden = true;
    prose.scrollLeft = 0;

    if (prose.scrollWidth > prose.clientWidth + 2) {
      pager.hidden = false;
    }

    var cw = prose.clientWidth;
    var sw = prose.scrollWidth;
    if (cw > 0) {
      pageCount = Math.max(1, Math.round((sw + COL_GAP) / (cw + COL_GAP)));
    } else {
      pageCount = 1;
    }

    if (pageCount <= 1) {
      pager.hidden = true;
      pageIndex = 0;
      prose.scrollLeft = 0;
      return;
    }

    pager.hidden = false;
    pageIndex = Math.max(0, Math.min(pageIndex, pageCount - 1));
    prose.scrollLeft = pageIndex * (prose.clientWidth + COL_GAP);
    countEl.textContent = (pageIndex + 1) + ' / ' + pageCount;
    backBtn.disabled = pageIndex === 0;
    nextBtn.disabled = pageIndex >= pageCount - 1;
  }

  function goPage(nextIdx, pressedBtn, otherBtn) {
    var prose = spreadEl.querySelector('.prose');
    var pager = spreadEl.querySelector('.pager');
    if (!prose || !pager || pager.hidden) return;
    var clamped = Math.max(0, Math.min(nextIdx, pageCount - 1));
    if (clamped === pageIndex) return;
    pageIndex = clamped;
    prose.scrollLeft = pageIndex * (prose.clientWidth + COL_GAP);
    var backBtn = pager.children[0];
    var countEl = pager.children[1];
    var nextBtn = pager.children[2];
    countEl.textContent = (pageIndex + 1) + ' / ' + pageCount;
    backBtn.disabled = pageIndex === 0;
    nextBtn.disabled = pageIndex >= pageCount - 1;
    if (pressedBtn && pressedBtn.disabled && otherBtn) {
      otherBtn.focus({ preventScroll: true });
    }
  }

  /* ---- URL hash sync for deep-linking & browser Back ---- */
  function setTopicHash(topicKey, replace) {
    if (!window.history || !window.location) return;
    var nextHash = topicKey ? '#' + encodeURIComponent(topicKey) : '';
    if (window.location.hash === nextHash) return;
    var nextUrl = window.location.pathname + window.location.search + nextHash;
    try {
      if (replace) {
        window.history.replaceState({ topic: topicKey || null }, '', nextUrl);
      } else {
        window.history.pushState({ topic: topicKey || null }, '', nextUrl);
      }
    } catch (e) {}
  }

  function topicFromHash() {
    var raw = (window.location.hash || '').replace(/^#/, '').trim();
    if (raw === 'skate') raw = 'pipeline';
    if (!raw || !data || !data.stories || !data.stories[raw]) return null;
    return raw;
  }

  /* ---- Open spread from home ---- */
  function openSpread(s, topicKey, openedByKey, options) {
    if (isTransitioning || selectedIndex !== null) return;
    if (introCleanup) introCleanup();
    var opts = options || {};

    selectedIndex = s;
    currentTopic = topicKey;
    pageIndex = 0;
    draftStatus = '';
    emitStateChange();

    if (!opts.skipHash) {
      setTopicHash(topicKey, !!opts.replaceHash);
    }

    var vw = window.innerWidth || 1;
    var vh = window.innerHeight || 1;
    var rects = homeTiles.map(function (t) {
      return t.getBoundingClientRect();
    });

    wallEl.inert = true;
    wallEl.setAttribute('aria-hidden', 'true');

    var built = buildSpreadDOM(s, topicKey, openedByKey);
    spreadEl.hidden = false;

    fitShortLabels();
    paginateArticle();

    if (built.closeBtn) {
      built.closeBtn.focus({ preventScroll: true });
    }

    if (prefersReducedMotion() || opts.instant) {
      wallEl.classList.add('wall--covered');
      return;
    }

    isTransitioning = true;
    var xs = rects[s].left;
    var ys = rects[s].top;
    var anims = [];

    for (var i = 0; i < 13; i++) {
      var delay = 290 * Math.hypot((rects[i].left - xs) / vw, (rects[i].top - ys) / vh);
      var dir = i < s ? -1 : 1;
      var outAnim = homeTiles[i].animate(
        [
          { transform: 'perspective(1100px) rotateY(0deg)' },
          { transform: 'perspective(1100px) rotateY(' + (dir * 90) + 'deg)' }
        ],
        { delay: delay, duration: 185, easing: 'ease-in', fill: 'both' }
      );
      var inAnim = built.backCells[i].animate(
        [
          { transform: 'perspective(1100px) rotateY(' + (-dir * 90) + 'deg)' },
          { transform: 'perspective(1100px) rotateY(0deg)' }
        ],
        {
          delay: delay + 185,
          duration: 270,
          easing: 'cubic-bezier(0.16, 0.72, 0.32, 1)',
          fill: 'backwards'
        }
      );
      anims.push(outAnim, inAnim);
    }

    var sheetAnim = built.sheet.animate(
      [{ opacity: 0 }, { opacity: 1 }],
      { delay: 380, duration: 270, easing: 'ease-out', fill: 'backwards' }
    );
    anims.push(sheetAnim);

    Promise.all(
      anims.map(function (a) {
        return a.finished.catch(function () {});
      })
    ).then(function () {
      wallEl.classList.add('wall--covered');
      anims.forEach(function (a) {
        try { a.cancel(); } catch (e) {}
      });
      isTransitioning = false;
    });
  }

  /* ---- Switch topic inside open spread ---- */
  function switchTopic(nextTopic, skipHash) {
    if (isTransitioning || selectedIndex === null) return;
    teardownDemos();
    currentTopic = nextTopic;
    pageIndex = 0;
    draftStatus = '';
    if (!skipHash) {
      setTopicHash(nextTopic, true);
    }

    var built = buildSpreadDOM(selectedIndex, nextTopic, false);
    fitShortLabels();
    paginateArticle();

    if (built.closeBtn) {
      built.closeBtn.focus({ preventScroll: true });
    }

    if (prefersReducedMotion()) return;

    isTransitioning = true;
    var anims = [];
    anims.push(
      built.sheet.animate(
        [{ opacity: 0 }, { opacity: 1 }],
        { duration: 320, easing: 'ease-out', fill: 'backwards' }
      )
    );

    var staggerIdx = 0;
    for (var i = 0; i < 13; i++) {
      if (i === selectedIndex) continue;
      anims.push(
        built.backCells[i].animate(
          [
            { transform: 'perspective(1000px) rotateX(85deg)' },
            { transform: 'perspective(1000px) rotateX(0deg)' }
          ],
          {
            delay: staggerIdx * 12,
            duration: 360,
            easing: 'ease-out',
            fill: 'backwards'
          }
        )
      );
      staggerIdx += 1;
    }

    Promise.all(
      anims.map(function (a) {
        return a.finished.catch(function () {});
      })
    ).then(function () {
      anims.forEach(function (a) {
        try { a.cancel(); } catch (e) {}
      });
      isTransitioning = false;
    });
  }

  /* ---- Close spread back to home poster ---- */
  function closeSpread(skipHash) {
    if (isTransitioning || selectedIndex === null) return;
    teardownDemos();

    var s = selectedIndex;
    wallEl.classList.remove('wall--covered');
    if (!skipHash) {
      setTopicHash('', true);
    }

    function finishClose() {
      spreadEl.hidden = true;
      spreadEl.innerHTML = '';
      spreadEl.removeAttribute('data-cols');
      spreadEl.removeAttribute('data-sheet');
      spreadEl.removeAttribute('aria-label');
      homeTiles.forEach(function (t) {
        t.style.transform = '';
      });
      wallEl.inert = false;
      wallEl.removeAttribute('aria-hidden');
      selectedIndex = null;
      currentTopic = null;
      currentLayoutMode = null;
      isTransitioning = false;
      emitStateChange();
      if (homeAmbientResume) {
        homeAmbientResume();
      }
      if (homeTiles[s]) {
        homeTiles[s].focus({ preventScroll: true });
      }
    }

    if (prefersReducedMotion()) {
      finishClose();
      return;
    }

    isTransitioning = true;
    var vw = window.innerWidth || 1;
    var vh = window.innerHeight || 1;
    var rects = homeTiles.map(function (t) {
      return t.getBoundingClientRect();
    });
    var xs = rects[s].left;
    var ys = rects[s].top;

    var backCells = new Array(13);
    spreadEl.querySelectorAll('.back').forEach(function (el) {
      var idx = parseInt(el.getAttribute('data-i'), 10);
      backCells[idx] = el;
    });
    var sheet = spreadEl.querySelector('.sheet');
    var anims = [];

    if (sheet) {
      anims.push(
        sheet.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: 115,
          easing: 'ease-out',
          fill: 'forwards'
        })
      );
    }

    for (var i = 0; i < 13; i++) {
      var delay = 290 * Math.hypot((rects[i].left - xs) / vw, (rects[i].top - ys) / vh);
      var dir = i < s ? 1 : -1;
      if (backCells[i]) {
        anims.push(
          backCells[i].animate(
            [
              { transform: 'perspective(1100px) rotateY(0deg)' },
              { transform: 'perspective(1100px) rotateY(' + (dir * 90) + 'deg)' }
            ],
            { delay: delay, duration: 185, easing: 'ease-in', fill: 'both' }
          )
        );
      }
      anims.push(
        homeTiles[i].animate(
          [
            { transform: 'perspective(1100px) rotateY(' + (-dir * 90) + 'deg)' },
            { transform: 'perspective(1100px) rotateY(0deg)' }
          ],
          {
            delay: delay + 185,
            duration: 270,
            easing: 'cubic-bezier(0.16, 0.72, 0.32, 1)',
            fill: 'backwards'
          }
        )
      );
    }

    Promise.all(
      anims.map(function (a) {
        return a.finished.catch(function () {});
      })
    ).then(function () {
      anims.forEach(function (a) {
        try { a.cancel(); } catch (e) {}
      });
      finishClose();
    });
  }

  /* ---- Resize & orientation handling ---- */
  var resizeRaf = null;
  function handleResize() {
    if (selectedIndex === null) return;
    if (resizeRaf !== null) window.cancelAnimationFrame(resizeRaf);
    resizeRaf = window.requestAnimationFrame(function () {
      resizeRaf = null;
      if (selectedIndex === null) return;
      var nextMode = isPortrait() ? 'portrait' : 'wide';
      if (nextMode !== currentLayoutMode) {
        var wasFocusedField = null;
        if (document.activeElement && document.activeElement.name) {
          wasFocusedField = document.activeElement.name;
        }
        var wasPlaying = tapePlaying;
        if (wasPlaying) stopTapeAudio();
        stopCvInspector();
        abortGithub();
        buildSpreadDOM(selectedIndex, currentTopic, false);
        if (wasPlaying) startTapeAudio();
        if (wasFocusedField) {
          var fieldEl = spreadEl.querySelector('[name="' + wasFocusedField + '"]');
          if (fieldEl) fieldEl.focus({ preventScroll: true });
        }
      }
      fitShortLabels();
      paginateArticle();
    });
  }

  /* ---- Full-screen Photo Lightbox ---- */
  function findGalleryIndex(src) {
    var items = (data && data.gallery) || [];
    for (var i = 0; i < items.length; i++) {
      if (items[i].src === src) return i;
    }
    return 0;
  }

  function renderLightbox() {
    if (!lightboxEl || lightboxIndex === null) return;
    var items = (data && data.gallery) || [];
    if (!items.length) return;
    var total = items.length;
    var idx = ((lightboxIndex % total) + total) % total;
    lightboxIndex = idx;
    var item = items[idx];

    lightboxEl.innerHTML = '';

    var frame = document.createElement('div');
    frame.className = 'lightbox-frame';

    var topBar = document.createElement('div');
    topBar.className = 'lightbox-bar';

    var count = document.createElement('span');
    count.className = 'lightbox-count';
    count.textContent = (idx + 1) + ' / ' + total;

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'lightbox-btn';
    closeBtn.textContent = '× Close';
    closeBtn.addEventListener('click', closeLightbox);

    topBar.appendChild(count);
    topBar.appendChild(closeBtn);

    var stage = document.createElement('div');
    stage.className = 'lightbox-stage';
    var img = document.createElement('img');
    img.src = item.src;
    img.alt = item.alt || item.title || '';
    img.decoding = 'async';
    stage.appendChild(img);

    var touchStartX = null;
    stage.addEventListener('touchstart', function (ev) {
      if (ev.touches && ev.touches.length === 1) {
        touchStartX = ev.touches[0].clientX;
      }
    }, { passive: true });
    stage.addEventListener('touchend', function (ev) {
      if (touchStartX === null || !ev.changedTouches || !ev.changedTouches.length) return;
      var dx = ev.changedTouches[0].clientX - touchStartX;
      touchStartX = null;
      if (Math.abs(dx) >= 48) {
        lightboxIndex = dx < 0 ? idx + 1 : idx - 1;
        renderLightbox();
      }
    }, { passive: true });

    var footer = document.createElement('div');
    footer.className = 'lightbox-footer';

    var meta = document.createElement('div');
    meta.className = 'lightbox-meta';
    var title = document.createElement('h3');
    title.className = 'lightbox-title';
    title.textContent = item.title || '';
    var cap = document.createElement('p');
    cap.className = 'lightbox-caption';
    cap.textContent = item.caption || '';
    meta.appendChild(title);
    meta.appendChild(cap);

    var nav = document.createElement('div');
    nav.className = 'lightbox-nav';
    var prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'lightbox-btn';
    prevBtn.textContent = '← Prev';
    prevBtn.addEventListener('click', function () {
      lightboxIndex = idx - 1;
      renderLightbox();
    });
    var nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'lightbox-btn';
    nextBtn.textContent = 'Next →';
    nextBtn.addEventListener('click', function () {
      lightboxIndex = idx + 1;
      renderLightbox();
    });
    nav.appendChild(prevBtn);
    nav.appendChild(nextBtn);

    footer.appendChild(meta);
    footer.appendChild(nav);

    /* Clickable 7-photo thumbnail filmstrip */
    var strip = document.createElement('div');
    strip.className = 'lightbox-strip';
    strip.setAttribute('role', 'tablist');
    strip.setAttribute('aria-label', 'Gallery thumbnails');
    items.forEach(function (gItem, gIdx) {
      var tb = document.createElement('button');
      tb.type = 'button';
      tb.className = 'lightbox-thumb' + (gIdx === idx ? ' is-current' : '');
      tb.setAttribute('aria-label', (gIdx + 1) + ': ' + (gItem.title || 'Photo'));
      tb.setAttribute('aria-selected', gIdx === idx ? 'true' : 'false');
      var tImg = document.createElement('img');
      tImg.src = gItem.src;
      tImg.alt = '';
      tImg.decoding = 'async';
      if (gItem.pos) tImg.style.objectPosition = gItem.pos;
      tb.appendChild(tImg);
      tb.addEventListener('click', function () {
        lightboxIndex = gIdx;
        renderLightbox();
      });
      strip.appendChild(tb);
    });

    frame.appendChild(topBar);
    frame.appendChild(stage);
    frame.appendChild(footer);
    frame.appendChild(strip);
    lightboxEl.appendChild(frame);
    closeBtn.focus({ preventScroll: true });
  }

  function openLightbox(idx, triggerEl) {
    if (!lightboxEl || !data || !data.gallery || !data.gallery.length) return;
    lightboxReturnFocus = triggerEl || document.activeElement;
    lightboxIndex = typeof idx === 'number' ? idx : 0;
    if (spreadEl && !spreadEl.hidden) {
      spreadEl.inert = true;
      spreadEl.setAttribute('aria-hidden', 'true');
    }
    lightboxEl.hidden = false;
    emitStateChange();
    renderLightbox();
  }

  function closeLightbox() {
    if (!lightboxEl || lightboxIndex === null) return;
    lightboxEl.hidden = true;
    lightboxEl.innerHTML = '';
    lightboxIndex = null;
    if (spreadEl) {
      spreadEl.inert = false;
      spreadEl.removeAttribute('aria-hidden');
    }
    emitStateChange();
    if (lightboxReturnFocus && typeof lightboxReturnFocus.focus === 'function') {
      lightboxReturnFocus.focus({ preventScroll: true });
    }
    lightboxReturnFocus = null;
  }

  /* ---- Keyboard navigation inside open spread & lightbox ---- */
  function handleKeydown(e) {
    if (lightboxIndex !== null) {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        lightboxIndex += 1;
        renderLightbox();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        lightboxIndex -= 1;
        renderLightbox();
      }
      return;
    }
    if (selectedIndex === null || isTransitioning) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeSpread(false);
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    var active = document.activeElement;
    if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA')) return;

    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goPage(pageIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPage(pageIndex - 1);
    }
  }

  /* ---- Init ---- */
  function init() {
    wallEl = document.getElementById('wall');
    spreadEl = document.getElementById('spread');
    lightboxEl = document.getElementById('lightbox');
    if (!wallEl || !spreadEl || !data) return;

    if (lightboxEl) {
      lightboxEl.addEventListener('click', function (e) {
        if (e.target === lightboxEl) closeLightbox();
      });
    }

    homeTiles = Array.prototype.slice.call(wallEl.querySelectorAll('.tile'));
    homeTiles.sort(function (a, b) {
      return parseInt(a.getAttribute('data-i'), 10) - parseInt(b.getAttribute('data-i'), 10);
    });

    syncProfileToHome();

    var homeWave = document.getElementById('home-waveform');
    if (homeWave) {
      drawWaveform(homeWave, 3);
    }

    startClock();
    startHomeAmbient();

    homeTiles.forEach(function (tile) {
      tile.addEventListener('click', function (e) {
        var idx = parseInt(tile.getAttribute('data-i'), 10);
        var topic = tile.getAttribute('data-topic');
        var openedByKey = e.detail === 0;
        openSpread(idx, topic, openedByKey);
      });
    });

    function syncFromLocation() {
      var hashTopic = topicFromHash();
      if (lightboxIndex !== null) closeLightbox();
      if (!hashTopic) {
        if (selectedIndex !== null) closeSpread(true);
      } else if (selectedIndex === null) {
        var tileIdx = typeof TOPIC_TILE_INDEX[hashTopic] === 'number' ? TOPIC_TILE_INDEX[hashTopic] : 0;
        openSpread(tileIdx, hashTopic, false, { skipHash: true });
      } else if (currentTopic !== hashTopic) {
        switchTopic(hashTopic, true);
      }
    }

    window.addEventListener('resize', handleResize);
    window.addEventListener('keydown', handleKeydown);
    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        if (selectedIndex !== null) {
          fitShortLabels();
          paginateArticle();
        }
      });
    }

    window.PORTFOLIO_API = {
      openTopic: function (topicKey) {
        var key = topicKey === 'skate' ? 'pipeline' : topicKey;
        if (!data || !data.stories || !data.stories[key]) return;
        if (lightboxIndex !== null) closeLightbox();
        if (selectedIndex === null) {
          var tileIdx = typeof TOPIC_TILE_INDEX[key] === 'number' ? TOPIC_TILE_INDEX[key] : 0;
          openSpread(tileIdx, key, false);
        } else if (currentTopic !== key) {
          switchTopic(key);
        }
      },
      isSpreadOpen: function () {
        return selectedIndex !== null;
      },
      isLightboxOpen: function () {
        return lightboxIndex !== null;
      }
    };

    var initialTopic = topicFromHash();
    if (initialTopic) {
      var startIdx = typeof TOPIC_TILE_INDEX[initialTopic] === 'number' ? TOPIC_TILE_INDEX[initialTopic] : 0;
      openSpread(startIdx, initialTopic, false, { skipHash: true, instant: true });
    } else {
      runIntroIfFresh();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
