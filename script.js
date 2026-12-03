/* ==========================================================================
   CYBERCORE // Interactive Cybernetic Landing Page Engine
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ------------------------------------------------------------------------
  // 1. Header Scroll State & Mobile Navigation
  // ------------------------------------------------------------------------
  const header = document.getElementById('top-nav');
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileLinks = document.querySelectorAll('.mobile-link');
  const navLinks = document.querySelectorAll('.desktop-nav .nav-link[href^="#"]');

  function setMobileMenu(open) {
    mobileToggle.classList.toggle('open', open);
    mobileDrawer.classList.toggle('open', open);
    mobileToggle.setAttribute('aria-expanded', String(open));
    mobileDrawer.setAttribute('aria-hidden', String(!open));
  }

  mobileToggle?.addEventListener('click', () => {
    const isOpen = mobileToggle.classList.contains('open');
    setMobileMenu(!isOpen);
  });

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => setMobileMenu(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      setMobileMenu(false);
      closeDiagnosticModal();
    }
  });

  window.addEventListener('scroll', () => {
    header?.classList.toggle('scrolled', window.scrollY > 24);
  }, { passive: true });

  // Scroll-spy for active navigation indicator
  const sections = document.querySelectorAll('main section[id]');
  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const targetId = `#${entry.target.id}`;
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === targetId);
      });
    });
  }, { rootMargin: '-40% 0px -45% 0px' });

  sections.forEach((sec) => spyObserver.observe(sec));

  // ------------------------------------------------------------------------
  // 2. Hero Cyborg Parallax Tilt & Interactive Node Hotspots
  // ------------------------------------------------------------------------
  const heroFrameWrap = document.getElementById('hero-parallax-frame');
  const hudFrame = heroFrameWrap?.querySelector('.hud-frame');
  const readoutCode = document.getElementById('readout-code');
  const readoutText = document.getElementById('readout-text');

  const cyborgNodeData = {
    visor: {
      code: 'OPTIC ARRAY V3 // CH-01',
      text: 'Dual-spectrum LIDAR + thermal neural visor operating at 240 Hz with zero-lag AR target tracking.'
    },
    spine: {
      code: 'SYNAPSE CONDUIT // CX-09',
      text: 'Liquid-cooled photonic dorsal bus linking cortical telemetry directly to titanium actuator clusters.'
    }
  };

  if (heroFrameWrap && hudFrame && !prefersReducedMotion) {
    heroFrameWrap.addEventListener('mousemove', (e) => {
      const rect = heroFrameWrap.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      hudFrame.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    });

    heroFrameWrap.addEventListener('mouseleave', () => {
      hudFrame.style.transform = 'rotateY(0deg) rotateX(0deg)';
    });
  }

  document.querySelectorAll('.cyborg-hotspot').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.node;
      const info = cyborgNodeData[key];
      if (!info) return;
      readoutCode.textContent = info.code;
      readoutText.textContent = info.text;
    });
  });

  // ------------------------------------------------------------------------
  // 3. Intro Architecture Tabs
  // ------------------------------------------------------------------------
  const archTabs = document.querySelectorAll('.hud-tab');
  const archTitle = document.getElementById('arch-title');
  const archDesc = document.getElementById('arch-desc');
  const archStat1 = document.getElementById('arch-stat-1');
  const archStat2 = document.getElementById('arch-stat-2');
  const archBar1 = document.getElementById('arch-bar-1');
  const archBar2 = document.getElementById('arch-bar-2');

  const archData = {
    synaptic: {
      title: 'Photonic Neural Mesh (PNM-9)',
      desc: '128,000 parallel optical waveguides route motor and sensory telemetry between cortex implants and actuator arrays without thermal throttling.',
      s1: '98.4%',
      s2: '94.8%'
    },
    enclave: {
      title: 'Aegis Lattice Vault (Q-512)',
      desc: 'Hardware-enforced post-quantum enclaves scrub external telemetry probes and isolate biological impulse channels under zero-trust verification.',
      s1: '99.9%',
      s2: '97.2%'
    },
    alloy: {
      title: 'Graphene-Titanium Bio-Mesh',
      desc: 'Micro-porous titanium lattices seeded with biocompatible polymers deliver 12x structural endurance at 40% less mass than standard alloys.',
      s1: '96.5%',
      s2: '99.1%'
    }
  };

  archTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.arch;
      const payload = archData[key];
      if (!payload) return;

      archTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });

      archTitle.textContent = payload.title;
      archDesc.textContent = payload.desc;
      archStat1.textContent = payload.s1;
      archStat2.textContent = payload.s2;
      archBar1.style.width = payload.s1;
      archBar2.style.width = payload.s2;
    });
  });

  // ------------------------------------------------------------------------
  // 4. Hardware Showcase Module Switcher & X-Ray Mode
  // ------------------------------------------------------------------------
  const moduleButtons = document.querySelectorAll('.module-btn');
  const xrayBtn = document.getElementById('xray-toggle-btn');
  const showcaseVisual = document.getElementById('showcase-visual-box');
  const showcaseImg = document.getElementById('showcase-img');
  const showcaseCaption = document.getElementById('showcase-caption');
  const modBadge = document.getElementById('mod-badge');
  const modTitle = document.getElementById('mod-title');
  const modDesc = document.getElementById('mod-desc');
  const spec1 = document.getElementById('spec-1');
  const spec2 = document.getElementById('spec-2');
  const spec3 = document.getElementById('spec-3');
  const spec4 = document.getElementById('spec-4');

  const moduleData = {
    core: {
      badge: 'QUANTUM PROCESSOR',
      title: 'NEURAL CORE M-IV',
      desc: 'Suspended inside a cryogenic sapphire prism, the M-IV performs trillion-parameter spatial reasoning locally with zero cloud dependency.',
      img: 'assets/neural-core.jpg',
      caption: 'RENDER // PHOTONIC CORE CHAMBER',
      specs: ['1,400 TOPS / Watt', 'Monolithic Sapphire-Graphene', '14.2 W Peak Load', 'Aegis Hardware Root']
    },
    exo: {
      badge: 'KINETIC ACTUATION',
      title: 'VALKYRIE EXO MK-VII',
      desc: 'Articulated carbon-titanium exoskeletal frame driven by electro-active synthetic muscle bundles for precision heavy-load amplification.',
      img: 'assets/hero-cyborg.jpg',
      caption: 'RENDER // VALKYRIE CHASSIS MK-VII',
      specs: ['620 Nm Peak Torque', 'Carbon-Titanium Lattice', '72 Hr Solid-State Cell', 'IP68 Extreme Seal']
    },
    optic: {
      badge: 'SENSOR FUSION',
      title: 'OPTIC HUD VISOR V3',
      desc: 'Wide-spectrum holographic optical array fusing thermal imaging, millimeter radar, and real-time environmental pathfinding.',
      img: 'assets/hero-cyborg.jpg',
      caption: 'RENDER // OPTIC ARRAY V3',
      specs: ['240 Hz Micro-OLED', '180° FoV Depth Lidar', '0.12 ms Overlay Sync', 'Adaptive Polarization']
    }
  };

  moduleButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const data = moduleData[btn.dataset.module];
      if (!data) return;

      moduleButtons.forEach((b) => {
        const isCurrent = b === btn;
        b.classList.toggle('active', isCurrent);
        b.setAttribute('aria-selected', String(isCurrent));
      });

      modBadge.textContent = data.badge;
      modTitle.textContent = data.title;
      modDesc.textContent = data.desc;
      showcaseImg.src = data.img;
      showcaseCaption.textContent = data.caption;
      [spec1.textContent, spec2.textContent, spec3.textContent, spec4.textContent] = data.specs;
    });
  });

  xrayBtn?.addEventListener('click', () => {
    const active = xrayBtn.getAttribute('aria-pressed') === 'true';
    xrayBtn.setAttribute('aria-pressed', String(!active));
    showcaseVisual?.classList.toggle('xray-active', !active);
  });

  // ------------------------------------------------------------------------
  // 5. Scroll Reveal & Animated Metric Counters
  // ------------------------------------------------------------------------
  const revealItems = document.querySelectorAll('.reveal-up');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.14 });

  revealItems.forEach((item) => revealObserver.observe(item));

  const counters = document.querySelectorAll('.counter');
  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.dataset.target || '0');
      const decimals = parseInt(el.dataset.decimals || '0', 10);

      if (prefersReducedMotion) {
        el.textContent = target.toLocaleString(undefined, {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals
        });
        observer.unobserve(el);
        return;
      }

      const duration = 1200;
      const start = performance.now();

      function tick(now) {
        const elapsed = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - elapsed, 3);
        const value = target * eased;
        el.textContent = value.toLocaleString(undefined, {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals
        });
        if (elapsed < 1) {
          requestAnimationFrame(tick);
        }
      }

      requestAnimationFrame(tick);
      observer.unobserve(el);
    });
  }, { threshold: 0.35 });

  counters.forEach((counter) => counterObserver.observe(counter));

  // ------------------------------------------------------------------------
  // 6. Animated Neural Mesh Background Canvas
  // ------------------------------------------------------------------------
  const bgCanvas = document.getElementById('neural-bg');
  const bgCtx = bgCanvas?.getContext('2d');
  let particles = [];
  let bgRaf = null;
  const mousePos = { x: -9999, y: -9999 };

  function initNeuralBg() {
    if (!bgCanvas || !bgCtx) return;
    const width = window.innerWidth;
    const height = window.innerHeight;
    bgCanvas.width = width;
    bgCanvas.height = height;

    const count = Math.min(Math.floor((width * height) / 26000), 56);
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.8 + 0.8
    }));
  }

  function drawNeuralBg() {
    if (!bgCanvas || !bgCtx) return;
    const width = bgCanvas.width;
    const height = bgCanvas.height;
    bgCtx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      bgCtx.beginPath();
      bgCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      bgCtx.fillStyle = 'rgba(0, 240, 255, 0.55)';
      bgCtx.fill();

      for (let j = i + 1; j < particles.length; j += 1) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 145) {
          bgCtx.beginPath();
          bgCtx.moveTo(p.x, p.y);
          bgCtx.lineTo(q.x, q.y);
          bgCtx.strokeStyle = `rgba(46, 107, 255, ${(1 - dist / 145) * 0.25})`;
          bgCtx.lineWidth = 1;
          bgCtx.stroke();
        }
      }

      const mdx = p.x - mousePos.x;
      const mdy = p.y - mousePos.y;
      const mDist = Math.hypot(mdx, mdy);
      if (mDist < 170) {
        bgCtx.beginPath();
        bgCtx.moveTo(p.x, p.y);
        bgCtx.lineTo(mousePos.x, mousePos.y);
        bgCtx.strokeStyle = `rgba(0, 240, 255, ${(1 - mDist / 170) * 0.45})`;
        bgCtx.lineWidth = 1;
        bgCtx.stroke();
      }
    }

    if (!prefersReducedMotion && !document.hidden) {
      bgRaf = requestAnimationFrame(drawNeuralBg);
    }
  }

  window.addEventListener('mousemove', (e) => {
    mousePos.x = e.clientX;
    mousePos.y = e.clientY;
  }, { passive: true });

  window.addEventListener('resize', () => {
    initNeuralBg();
    if (prefersReducedMotion) drawNeuralBg();
  });

  initNeuralBg();
  drawNeuralBg();

  // ------------------------------------------------------------------------
  // 7. Live Waveform Oscilloscope Canvas
  // ------------------------------------------------------------------------
  const waveCanvas = document.getElementById('waveform-canvas');
  const waveCtx = waveCanvas?.getContext('2d');
  const channelButtons = document.querySelectorAll('.channel-btn');
  let activeChannel = 'alpha';
  let wavePhase = 0;
  let waveRaf = null;

  const channelConfigs = {
    alpha: { freq: 0.022, amp: 28, speed: 0.045, color: '#00f0ff', harmonics: 2 },
    gamma: { freq: 0.048, amp: 36, speed: 0.085, color: '#9b4dff', harmonics: 4 },
    synapse: { freq: 0.032, amp: 42, speed: 0.065, color: '#ff2e54', harmonics: 3 }
  };

  channelButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeChannel = btn.dataset.channel || 'alpha';
      channelButtons.forEach((b) => b.classList.toggle('active', b === btn));
    });
  });

  function drawWaveform() {
    if (!waveCanvas || !waveCtx) return;
    const width = waveCanvas.parentElement?.clientWidth || 800;
    const height = 150;
    if (waveCanvas.width !== width) waveCanvas.width = width;

    waveCtx.clearRect(0, 0, width, height);

    // Subtle oscilloscope grid lines
    waveCtx.strokeStyle = 'rgba(0, 240, 255, 0.08)';
    waveCtx.lineWidth = 1;
    for (let y = 30; y < height; y += 30) {
      waveCtx.beginPath();
      waveCtx.moveTo(0, y);
      waveCtx.lineTo(width, y);
      waveCtx.stroke();
    }

    const cfg = channelConfigs[activeChannel];
    waveCtx.beginPath();
    for (let x = 0; x <= width; x += 3) {
      const primary = Math.sin(x * cfg.freq + wavePhase) * cfg.amp;
      const harmonic = Math.cos(x * cfg.freq * cfg.harmonics - wavePhase * 1.4) * (cfg.amp * 0.35);
      const y = height / 2 + primary + harmonic;
      if (x === 0) waveCtx.moveTo(x, y);
      else waveCtx.lineTo(x, y);
    }

    waveCtx.strokeStyle = cfg.color;
    waveCtx.lineWidth = 2.2;
    waveCtx.shadowBlur = 12;
    waveCtx.shadowColor = cfg.color;
    waveCtx.stroke();
    waveCtx.shadowBlur = 0;

    wavePhase += cfg.speed;
    if (!prefersReducedMotion && !document.hidden) {
      waveRaf = requestAnimationFrame(drawWaveform);
    }
  }

  drawWaveform();

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !prefersReducedMotion) {
      cancelAnimationFrame(bgRaf);
      cancelAnimationFrame(waveRaf);
      drawNeuralBg();
      drawWaveform();
    }
  });

  // ------------------------------------------------------------------------
  // 8. Interactive Diagnostic Scan Modal
  // ------------------------------------------------------------------------
  const diagModal = document.getElementById('diagnostic-modal');
  const openDiagBtn = document.getElementById('open-diagnostic-btn');
  const closeDiagBtn = document.getElementById('close-diagnostic-btn');
  const rerunDiagBtn = document.getElementById('rerun-diag-btn');
  const diagBackdrop = document.getElementById('diag-backdrop');
  const diagLog = document.getElementById('diag-log');
  const diagBar = document.getElementById('diag-progress-bar');
  const diagStatus = document.getElementById('diag-status-text');
  let diagTimers = [];

  const scanSteps = [
    { pct: 22, msg: '[01/04] Initializing photonic bus calibration... OK (0.18 ms)' },
    { pct: 48, msg: '[02/04] Verifying Cortex-X9 tensor weights... VERIFIED' },
    { pct: 76, msg: '[03/04] Probing Aegis Post-Quantum Enclave... LOCKED' },
    { pct: 100, msg: '[04/04] All 14,820 cybernetic subsystems nominal.' }
  ];

  function clearDiagTimers() {
    diagTimers.forEach((id) => clearTimeout(id));
    diagTimers = [];
  }

  function runDiagnosticSequence() {
    clearDiagTimers();
    if (!diagLog || !diagBar || !diagStatus) return;
    diagLog.innerHTML = '';
    diagBar.style.width = '0%';
    diagStatus.textContent = 'Scanning neural architecture...';

    scanSteps.forEach((step, idx) => {
      const id = setTimeout(() => {
        const line = document.createElement('div');
        line.textContent = step.msg;
        diagLog.appendChild(line);
        diagBar.style.width = `${step.pct}%`;
        if (step.pct === 100) {
          diagStatus.textContent = 'SCAN COMPLETE // INTEGRITY 100%';
        }
      }, idx * 420);
      diagTimers.push(id);
    });
  }

  function openDiagnosticModal() {
    if (!diagModal) return;
    diagModal.hidden = false;
    runDiagnosticSequence();
  }

  function closeDiagnosticModal() {
    if (!diagModal || diagModal.hidden) return;
    diagModal.hidden = true;
    clearDiagTimers();
  }

  openDiagBtn?.addEventListener('click', openDiagnosticModal);
  closeDiagBtn?.addEventListener('click', closeDiagnosticModal);
  diagBackdrop?.addEventListener('click', closeDiagnosticModal);
  rerunDiagBtn?.addEventListener('click', runDiagnosticSequence);

  // ------------------------------------------------------------------------
  // 9. Access Request Form Submission
  // ------------------------------------------------------------------------
  const accessForm = document.getElementById('access-form');
  const feedbackEl = document.getElementById('form-feedback');

  accessForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('operator-name');
    const emailInput = document.getElementById('operator-email');
    const trackSelect = document.getElementById('integration-track');

    const name = nameInput?.value.trim() || '';
    const email = emailInput?.value.trim() || '';
    const track = trackSelect?.value || 'neural-sdk';

    if (name.length < 2) {
      feedbackEl.textContent = 'ERROR: Enter a valid operator callsign or name.';
      feedbackEl.classList.add('error');
      nameInput?.focus();
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      feedbackEl.textContent = 'ERROR: Valid encrypted email address required.';
      feedbackEl.classList.add('error');
      emailInput?.focus();
      return;
    }

    feedbackEl.classList.remove('error');
    feedbackEl.textContent = 'ENCRYPTING HANDSHAKE KEY...';

    setTimeout(() => {
      const token = `CX-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;
      feedbackEl.textContent = `ACCESS QUEUED [${token}] for ${name} (${track.toUpperCase()}).`;
      accessForm.reset();
    }, 550);
  });
})();
