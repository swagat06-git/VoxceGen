(() => {
  "use strict";

  // ---------------------------------------------------------------------------
  // 1. Card Data (6 steps forming a seamless infinite loop, visual only)
  // ---------------------------------------------------------------------------
  const CARDS = [
    {
      id: "intro",
      kicker: "VCE-00 // GNANI.AI",
      title: "VOICE STUDIO",
      badge: "00",
      footerTitle: "VoxceGen Voice Studio",
      footerSub: "AI Voice Interview Platform • Powered by Gnani.ai",
      renderBody: () => `
        <div class="hero-lockup">
          <span class="hero-brand">VoxceGen</span>
          <span class="hero-sep" aria-hidden="true"></span>
          <span class="hero-partner">gnani.ai</span>
        </div>
        <div class="hero-sub">HOW IT WORKS • 4-STEP WALKTHROUGH</div>
      `,
    },
    {
      id: "step-01",
      kicker: "STEP-01",
      title: "EVOLVE LLM",
      badge: "01",
      footerTitle: "Generate Questions From Brief",
      footerSub: "Role • Rubrics • Adaptive Follow-ups",
      renderBody: () => `
        <div class="step-list">
          <div class="step-row">
            <div class="step-row-left">
              <span class="step-index">01</span>
              <span class="step-row-text">System Architecture &amp; Scale</span>
            </div>
            <span class="depth-tag">DEPTH #1</span>
          </div>
          <div class="step-row">
            <div class="step-row-left">
              <span class="step-index">02</span>
              <span class="step-row-text">Production Latency Debugging</span>
            </div>
            <span class="depth-tag">DEPTH #2</span>
          </div>
          <div class="step-row">
            <div class="step-row-left">
              <span class="step-index">03</span>
              <span class="step-row-text">Cross-Team Technical Tradeoffs</span>
            </div>
            <span class="depth-tag">DEPTH #3</span>
          </div>
        </div>
      `,
    },
    {
      id: "step-02",
      kicker: "STEP-02",
      title: "TIMBRE TTS",
      badge: "02",
      footerTitle: "Pick or Clone Any Voice",
      footerSub: "Expressive Neural Synthesis • Visual Preview",
      renderBody: () => {
        const bars = [
          [16, 44], [24, 62], [18, 52], [28, 70], [14, 40],
          [26, 66], [20, 56], [30, 72], [18, 48], [24, 64],
          [16, 46], [28, 68], [20, 54], [24, 60], [16, 42],
        ]
          .map(
            ([minH, maxH], idx) =>
              `<span class="wave-bar" style="--i:${idx};--min-h:${minH}px;--max-h:${maxH}px;"></span>`
          )
          .join("");

        return `
          <div class="waveform-box" aria-hidden="true">${bars}</div>
          <div class="chip-row">
            <span class="voice-chip">Balanced</span>
            <span class="voice-chip is-cyan">Conversational</span>
            <span class="voice-chip">Studio Clone</span>
          </div>
        `;
      },
    },
    {
      id: "step-03",
      kicker: "STEP-03",
      title: "PHONIC STT",
      badge: "03",
      footerTitle: "Real-Time Speech-to-Text",
      footerSub: "How It Works: 11+ Live Languages",
      renderBody: () => `
        <div class="stt-stream">
          <div class="stt-line">
            <span>Acoustic Stream &amp; VAD</span>
            <span class="stt-status">STREAMING</span>
          </div>
          <div class="stt-line">
            <span>Multi-Speaker Diarization</span>
            <span class="stt-status">ACTIVE</span>
          </div>
          <div class="stt-line">
            <span>Sub-150ms Live Transcripts</span>
            <span class="stt-status">11+ LANGS</span>
          </div>
        </div>
      `,
    },
    {
      id: "step-04",
      kicker: "STEP-04",
      title: "ANALYTICS",
      badge: "04",
      footerTitle: "Instant Scores & Transcripts",
      footerSub: "Structured Rubrics • Signal Extraction",
      renderBody: () => `
        <div class="metrics-grid">
          <div class="metric-tile">
            <span class="metric-tag metric-tag--cyan">RESUME FIT</span>
            <span class="metric-value">92</span>
          </div>
          <div class="metric-tile">
            <span class="metric-tag metric-tag--pink">CLARITY</span>
            <span class="metric-value">9.4</span>
          </div>
          <div class="metric-tile">
            <span class="metric-tag metric-tag--purple">SENTIMENT</span>
            <span class="metric-value metric-value--sm">Positive</span>
          </div>
        </div>
      `,
    },
    {
      id: "outro",
      kicker: "GNANI.AI // PIPELINE",
      title: "VOICEGEN × GNANI.AI",
      badge: "∞",
      footerTitle: "VoxceGen × Gnani.ai",
      footerSub: "Seamless End-to-End Voice Intelligence",
      renderBody: () => `
        <div class="hero-lockup">
          <span class="hero-brand">VoxceGen</span>
          <span class="hero-sep" aria-hidden="true"></span>
          <span class="hero-partner">Gnani.ai</span>
        </div>
        <div class="pipeline-strip">
          <span class="pipeline-chip">01 EVOLVE</span>
          <span class="pipeline-chip">02 TTS</span>
          <span class="pipeline-chip">03 STT</span>
          <span class="pipeline-chip">04 INSIGHTS</span>
        </div>
      `,
    },
  ];

  const TOTAL = CARDS.length;

  // ---------------------------------------------------------------------------
  // 2. DOM Setup
  // ---------------------------------------------------------------------------
  const canvas = document.getElementById("synthwave-canvas");
  const ctx = canvas.getContext("2d");
  const stage = document.querySelector(".stage");
  const track = document.getElementById("carousel-track");
  const dotsContainer = document.getElementById("pagination-dots");
  const autoplayBtn = document.getElementById("toggle-autoplay");
  const autoplayLabel = document.getElementById("autoplay-label");
  const nextStepBtn = document.getElementById("next-step-btn");

  const cardElements = CARDS.map((card, index) => {
    const slot = document.createElement("article");
    slot.className = "card-slot";
    slot.dataset.index = String(index);
    slot.innerHTML = `
      <div class="card-frame">
        <header class="card-header">
          <div class="card-step-meta">
            <span class="card-kicker">${card.kicker}</span>
            <h2 class="card-title">${card.title}</h2>
          </div>
          <span class="card-badge-num">${card.badge}</span>
        </header>
        <div class="card-body">${card.renderBody()}</div>
        <footer class="card-footer">
          <span class="card-footer-title">${card.footerTitle}</span>
          <span class="card-footer-sub">${card.footerSub}</span>
        </footer>
      </div>
      <div class="card-reflection" aria-hidden="true"></div>
    `;
    slot.addEventListener("click", () => {
      if (dragDistance > 8) return;
      goToIndex(index);
    });
    track.appendChild(slot);
    return slot;
  });

  const dotButtons = CARDS.map((card, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "dot-btn";
    btn.setAttribute("aria-label", `Go to ${card.title}`);
    btn.addEventListener("click", () => goToIndex(index));
    dotsContainer.appendChild(btn);
    return btn;
  });

  // ---------------------------------------------------------------------------
  // 3. Infinite Scroll State & Physics
  // ---------------------------------------------------------------------------
  let currentScroll = 0;
  let targetScroll = 0;
  let autoGlide = true;
  let lastInteractionAt = 0;
  let isDragging = false;
  let dragStartX = 0;
  let dragStartScroll = 0;
  let dragDistance = 0;
  let lastPointerX = 0;
  let pointerVelocity = 0;

  const AUTO_GLIDE_SPEED = 0.24; // cards per second
  const SNAP_IDLE_MS = 240;

  function clamp(val, min, max) {
    return Math.min(max, Math.max(min, val));
  }

  /**
   * Shortest signed modular distance from `from` to `index` on a ring of size TOTAL.
   * Always returns a value in [-TOTAL / 2, TOTAL / 2].
   */
  function shortestCyclicDelta(index, from) {
    let d = (((index - from) % TOTAL) + TOTAL) % TOTAL;
    if (d > TOTAL / 2) d -= TOTAL;
    return d;
  }

  function goToIndex(index) {
    const delta = shortestCyclicDelta(index, targetScroll);
    targetScroll += delta;
    lastInteractionAt = performance.now();
  }

  function setAutoGlide(enabled) {
    autoGlide = enabled;
    autoplayBtn.setAttribute("aria-pressed", String(enabled));
    autoplayLabel.textContent = enabled ? "AUTO GLIDE: ON" : "AUTO GLIDE: OFF";
  }

  autoplayBtn.addEventListener("click", () => {
    setAutoGlide(!autoGlide);
    lastInteractionAt = performance.now();
  });

  nextStepBtn.addEventListener("click", () => {
    targetScroll = Math.round(targetScroll) + 1;
    lastInteractionAt = performance.now();
  });

  // Mouse wheel / trackpad (supports both vertical & horizontal gestures smoothly)
  window.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      const dominant =
        Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      targetScroll += dominant * 0.0022;
      lastInteractionAt = performance.now();
    },
    { passive: false }
  );

  // Pointer drag / touch swipe
  stage.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button")) return;
    isDragging = true;
    dragStartX = e.clientX;
    lastPointerX = e.clientX;
    dragStartScroll = targetScroll;
    dragDistance = 0;
    pointerVelocity = 0;
    stage.classList.add("is-dragging");
    stage.setPointerCapture(e.pointerId);
    lastInteractionAt = performance.now();
  });

  stage.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartX;
    dragDistance = Math.abs(dx);
    const stepDx = e.clientX - lastPointerX;
    lastPointerX = e.clientX;
    pointerVelocity = -stepDx * 0.0032;
    targetScroll = dragStartScroll - dx * 0.0032;
    lastInteractionAt = performance.now();
  });

  function endDrag(e) {
    if (!isDragging) return;
    isDragging = false;
    stage.classList.remove("is-dragging");
    if (stage.hasPointerCapture(e.pointerId)) {
      stage.releasePointerCapture(e.pointerId);
    }
    // Apply gentle momentum throw
    targetScroll += clamp(pointerVelocity * 4.5, -1.2, 1.2);
    lastInteractionAt = performance.now();
  }

  stage.addEventListener("pointerup", endDrag);
  stage.addEventListener("pointercancel", endDrag);

  // Keyboard navigation
  window.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      targetScroll = Math.round(targetScroll) + 1;
      lastInteractionAt = performance.now();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      targetScroll = Math.round(targetScroll) - 1;
      lastInteractionAt = performance.now();
    } else if (e.key === " ") {
      e.preventDefault();
      setAutoGlide(!autoGlide);
    }
  });

  // ---------------------------------------------------------------------------
  // 4. Synthwave Backdrop (Stars, Sun, City Skyline, Perspective Cyan Grid)
  // ---------------------------------------------------------------------------
  let width = 0;
  let height = 0;
  let dpr = 1;
  let stars = [];
  let buildings = [];

  function initSceneAssets() {
    stars = Array.from({ length: 95 }, () => ({
      x: Math.random(),
      y: Math.random() * 0.5,
      r: 0.6 + Math.random() * 1.4,
      phase: Math.random() * Math.PI * 2,
      speed: 0.6 + Math.random() * 1.4,
    }));

    // Procedural skyline silhouettes across full width
    buildings = [];
    let cursor = 0;
    while (cursor < 1.05) {
      const w = 0.018 + Math.random() * 0.032;
      const h = 0.04 + Math.random() * 0.14;
      const windows = [];
      const cols = Math.max(2, Math.floor(w * 150));
      const rows = Math.max(3, Math.floor(h * 110));
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (Math.random() > 0.58) {
            windows.push({
              rx: (c + 0.35) / cols,
              ry: (r + 0.35) / rows,
              color:
                Math.random() > 0.72
                  ? "rgba(236, 72, 153, 0.7)"
                  : "rgba(56, 189, 248, 0.55)",
            });
          }
        }
      }
      buildings.push({ x: cursor, w, h, windows });
      cursor += w * (0.72 + Math.random() * 0.32);
    }
  }

  function resizeCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  initSceneAssets();
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  function drawSynthwave(timeSec, scrollOffset) {
    const horizonY = height * 0.52;

    // 1. Sky Gradient
    const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
    skyGrad.addColorStop(0, "#050210");
    skyGrad.addColorStop(0.45, "#190836");
    skyGrad.addColorStop(0.8, "#431060");
    skyGrad.addColorStop(1, "#791f7a");
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, width, horizonY + 2);

    // 2. Twinkling Stars
    for (const s of stars) {
      const alpha = 0.28 + 0.55 * (0.5 + 0.5 * Math.sin(timeSec * s.speed + s.phase));
      ctx.fillStyle = `rgba(226, 232, 240, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(s.x * width, s.y * height, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. Retro Sun (left-center on horizon)
    const sunX = width * 0.17;
    const sunR = Math.min(width, height) * 0.145;
    const sunY = horizonY - sunR * 0.1;

    const sunGlow = ctx.createRadialGradient(sunX, sunY, sunR * 0.2, sunX, sunY, sunR * 2.1);
    sunGlow.addColorStop(0, "rgba(255, 110, 150, 0.42)");
    sunGlow.addColorStop(0.55, "rgba(236, 72, 153, 0.14)");
    sunGlow.addColorStop(1, "transparent");
    ctx.fillStyle = sunGlow;
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunR * 2.1, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
    ctx.clip();

    const sunGrad = ctx.createLinearGradient(sunX, sunY - sunR, sunX, sunY + sunR);
    sunGrad.addColorStop(0, "#fde047");
    sunGrad.addColorStop(0.42, "#fb7185");
    sunGrad.addColorStop(1, "#db2777");
    ctx.fillStyle = sunGrad;
    ctx.fillRect(sunX - sunR, sunY - sunR, sunR * 2, sunR * 2);
    ctx.restore();

    // 4. City Skyline
    ctx.fillStyle = "#090418";
    for (const b of buildings) {
      const bx = b.x * width;
      const bw = b.w * width;
      const bh = b.h * height;
      ctx.fillStyle = "#0a051d";
      ctx.fillRect(bx, horizonY - bh, bw, bh + 1);

      for (const win of b.windows) {
        ctx.fillStyle = win.color;
        ctx.fillRect(
          bx + win.rx * bw,
          horizonY - bh + win.ry * bh,
          Math.max(1.5, bw * 0.12),
          Math.max(1.5, bh * 0.04)
        );
      }
    }

    // 5. Ground Floor Base Gradient
    const floorGrad = ctx.createLinearGradient(0, horizonY, 0, height);
    floorGrad.addColorStop(0, "#240a42");
    floorGrad.addColorStop(0.25, "#0d0624");
    floorGrad.addColorStop(1, "#04020e");
    ctx.fillStyle = floorGrad;
    ctx.fillRect(0, horizonY, width, height - horizonY);

    // Subtle Sun Reflection on Floor
    const reflGrad = ctx.createRadialGradient(
      sunX,
      horizonY + 12,
      8,
      sunX,
      horizonY + 120,
      sunR * 1.9
    );
    reflGrad.addColorStop(0, "rgba(244, 114, 182, 0.35)");
    reflGrad.addColorStop(1, "transparent");
    ctx.fillStyle = reflGrad;
    ctx.fillRect(0, horizonY, width, height - horizonY);

    // 6. Perspective Neon Cyan Grid (rushes forward toward camera as you go inside!)
    const floorH = height - horizonY;
    const vanishX = width * 0.5;
    const gridSpan = width * 3.4;
    const numCols = 32;
    const cellSpacing = gridSpan / numCols;

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, horizonY, width, floorH);
    ctx.clip();

    // Horizon neon line
    ctx.strokeStyle = "rgba(0, 229, 255, 0.85)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, horizonY);
    ctx.lineTo(width, horizonY);
    ctx.stroke();

    // Converging perspective lines anchored to the vanishing point
    ctx.lineWidth = 1.25;
    for (let i = -numCols / 2 - 2; i <= numCols / 2 + 2; i++) {
      const bottomX = vanishX + i * cellSpacing;
      const topX = vanishX + (bottomX - vanishX) * 0.06;
      const lineGrad = ctx.createLinearGradient(topX, horizonY, bottomX, height);
      lineGrad.addColorStop(0, "rgba(168, 85, 247, 0.25)");
      lineGrad.addColorStop(0.25, "rgba(0, 229, 255, 0.68)");
      lineGrad.addColorStop(1, "rgba(0, 229, 255, 0.92)");
      ctx.strokeStyle = lineGrad;

      ctx.beginPath();
      ctx.moveTo(topX, horizonY);
      ctx.lineTo(bottomX, height);
      ctx.stroke();
    }

    // Horizontal receding depth lines moving toward the viewer with scrollOffset
    const hLines = 16;
    const depthStep = (((scrollOffset * 0.85) % 1) + 1) % 1;
    for (let j = 0; j < hLines; j++) {
      const t = (j + depthStep) / hLines;
      const y = horizonY + Math.pow(t, 2.35) * floorH;
      const alpha = 0.16 + t * 0.72;
      ctx.strokeStyle = `rgba(0, 229, 255, ${alpha.toFixed(3)})`;
      ctx.lineWidth = 0.75 + t * 1.25;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    ctx.restore();
  }

  // ---------------------------------------------------------------------------
  // 5. Render Loop (60/120fps Smooth Damping + 3D Z-Tunnel Infinite Flight)
  // ---------------------------------------------------------------------------
  let lastTime = performance.now();

  function updateCarousel(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    const idleMs = now - lastInteractionAt;

    if (autoGlide && !isDragging && idleMs > 600) {
      targetScroll += AUTO_GLIDE_SPEED * dt;
    } else if (!autoGlide && !isDragging && idleMs > SNAP_IDLE_MS) {
      // Gentle magnetic snap to nearest card when idle
      const nearest = Math.round(targetScroll);
      targetScroll += (nearest - targetScroll) * (1 - Math.exp(-8 * dt));
    }

    // Smooth exponential damping
    const stiffness = isDragging ? 18 : 8.5;
    currentScroll += (targetScroll - currentScroll) * (1 - Math.exp(-stiffness * dt));

    // Alternating Left / Right Z-corridor offset
    const sideOffset = Math.min(width * 0.32, 360);

    // Determine active card index for HUD dots
    const activeIndex = ((Math.round(currentScroll) % TOTAL) + TOTAL) % TOTAL;

    for (let i = 0; i < TOTAL; i++) {
      const d = shortestCyclicDelta(i, currentScroll);
      const absD = Math.abs(d);
      // Even cards enter from the LEFT (-1), odd cards enter from the RIGHT (+1)
      const side = i % 2 === 0 ? -1 : 1;

      let x, y, z, rotateY, scale, opacity, zIndex;

      if (d >= 0) {
        // Ahead of us inside the corridor:
        // At d = 0 it is centered; for d > 0 it sits on its alternating side (left/right)
        // and glides diagonally inward & forward toward the camera as d -> 0.
        const lateralEase = 1 - Math.exp(-d * 2.1);
        z = -d * 480;
        x = side * lateralEase * sideOffset;
        y = -d * 14;
        rotateY = -side * lateralEase * 22;
        scale = Math.max(0.32, 1 - d * 0.19);
        opacity = clamp(1 - Math.pow(d / 2.85, 1.9), 0, 1);
        zIndex = Math.round(200 - d * 30);
      } else {
        // Passing the camera as we go inside:
        // Zooms past the lens and clears outward to its side
        const passEase = 1 - Math.exp(-absD * 2.4);
        z = -d * 560; // positive Z
        x = side * passEase * (sideOffset * 0.85);
        y = absD * 10;
        rotateY = side * passEase * 16;
        scale = 1 + absD * 0.32;
        opacity = clamp(1 - Math.pow(absD / 0.85, 1.4), 0, 1);
        zIndex = Math.round(200 + absD * 30);
      }

      const el = cardElements[i];
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(
        2
      )}px, ${z.toFixed(2)}px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(
        4
      )})`;
      el.style.opacity = opacity.toFixed(3);
      el.style.zIndex = String(zIndex);
      el.style.pointerEvents = opacity > 0.25 && d >= -0.3 ? "auto" : "none";
      el.classList.toggle("is-active", absD < 0.35);
    }

    for (let i = 0; i < TOTAL; i++) {
      dotButtons[i].classList.toggle("is-active", i === activeIndex);
    }

    drawSynthwave(now / 1000, currentScroll);
    requestAnimationFrame(updateCarousel);
  }

  requestAnimationFrame(updateCarousel);
})();
