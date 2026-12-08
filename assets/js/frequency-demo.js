(function () {
  "use strict";

  const root = document.getElementById("frequency-trainer-demo");
  if (!root) return;

  const playBtn = document.getElementById("ft-play-btn");
  const abBtn = document.getElementById("ft-ab-btn");
  const modeSineBtn = document.getElementById("ft-mode-sine");
  const modePinkBtn = document.getElementById("ft-mode-pink");
  const slider = document.getElementById("ft-freq-slider");
  const readoutEl = document.getElementById("ft-guess-readout");
  const bandEl = document.getElementById("ft-band-readout");
  const lockBtn = document.getElementById("ft-lock-btn");
  const nextBtn = document.getElementById("ft-next-btn");
  const isoBtns = Array.from(root.querySelectorAll("[data-iso-hz]"));
  const guessMarker = document.getElementById("ft-guess-marker");
  const targetMarker = document.getElementById("ft-target-marker");
  const resultBox = document.getElementById("ft-result-box");
  const gradeBadge = document.getElementById("ft-grade-badge");
  const resultSummary = document.getElementById("ft-result-summary");
  const resultMetrics = document.getElementById("ft-result-metrics");
  const roundLabel = document.getElementById("ft-round-label");

  // Curated targets audible across laptops, phones, studio monitors & headphones
  const TARGETS = [1000, 250, 4000, 500, 2000, 125, 3150, 800, 6300, 160];
  let roundIdx = 0;
  let targetHz = TARGETS[0];
  let signalMode = "sine"; // "sine" | "pink-eq"
  let eqBypassed = false;
  let isPlaying = false;
  let hasLocked = false;

  // Web Audio nodes (lazily created on user click)
  let audioCtx = null;
  let masterGain = null;
  let oscNode = null;
  let noiseNode = null;
  let eqFilter = null;
  let pinkBuffer = null;

  function posToHz(pos) {
    return 20 * Math.pow(1000, pos / 1000);
  }

  function hzToPos(hz) {
    const clamped = Math.max(20, Math.min(20000, hz));
    return (Math.log(clamped / 20) / Math.log(1000)) * 1000;
  }

  function formatHz(hz) {
    if (hz >= 1000) {
      const k = hz / 1000;
      return (k >= 10 ? k.toFixed(1) : k.toFixed(2)).replace(/\.00$/, "") + " kHz";
    }
    return Math.round(hz) + " Hz";
  }

  function getBandName(hz) {
    if (hz < 60) return "Sub-Bass (20–60 Hz)";
    if (hz < 250) return "Bass (60–250 Hz)";
    if (hz < 500) return "Low Mids (250–500 Hz)";
    if (hz < 2000) return "Mids (500 Hz–2 kHz)";
    if (hz < 4000) return "Upper Mids (2–4 kHz)";
    if (hz < 6000) return "Presence (4–6 kHz)";
    return "Brilliance / Air (6–20 kHz)";
  }

  function getGrade(octErr) {
    if (octErr <= 0.04) return "S";
    if (octErr <= 0.08) return "A+";
    if (octErr <= 0.14) return "A";
    if (octErr <= 0.22) return "B+";
    if (octErr <= 0.33) return "B";
    if (octErr <= 0.5) return "C";
    if (octErr <= 0.75) return "D";
    return "F";
  }

  function buildPinkNoiseBuffer(ctx) {
    const length = ctx.sampleRate * 3;
    const buf = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buf.getChannelData(0);
    // Paul Kellet 7-pole -3 dB/octave pink noise filter
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.08;
      b6 = white * 0.115926;
    }
    return buf;
  }

  function stopAudio() {
    isPlaying = false;
    if (oscNode) {
      try { oscNode.stop(); oscNode.disconnect(); } catch (_) {}
      oscNode = null;
    }
    if (noiseNode) {
      try { noiseNode.stop(); noiseNode.disconnect(); } catch (_) {}
      noiseNode = null;
    }
    if (eqFilter) {
      try { eqFilter.disconnect(); } catch (_) {}
      eqFilter = null;
    }
    if (masterGain && audioCtx) {
      try { masterGain.disconnect(); } catch (_) {}
      masterGain = null;
    }
    playBtn.textContent = "Play Target";
    playBtn.classList.remove("is-active");
    playBtn.setAttribute("aria-pressed", "false");
  }

  function startAudio() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!audioCtx) {
      audioCtx = new AudioCtx();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    stopAudio();

    masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(0.001, audioCtx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(
      signalMode === "sine" ? 0.14 : 0.35,
      audioCtx.currentTime + 0.04
    );
    masterGain.connect(audioCtx.destination);

    if (signalMode === "sine") {
      oscNode = audioCtx.createOscillator();
      oscNode.type = "sine";
      oscNode.frequency.setValueAtTime(targetHz, audioCtx.currentTime);
      oscNode.connect(masterGain);
      oscNode.start();
    } else {
      if (!pinkBuffer) {
        pinkBuffer = buildPinkNoiseBuffer(audioCtx);
      }
      noiseNode = audioCtx.createBufferSource();
      noiseNode.buffer = pinkBuffer;
      noiseNode.loop = true;

      eqFilter = audioCtx.createBiquadFilter();
      eqFilter.type = "peaking";
      eqFilter.frequency.setValueAtTime(targetHz, audioCtx.currentTime);
      eqFilter.Q.setValueAtTime(2.4, audioCtx.currentTime);
      eqFilter.gain.setValueAtTime(eqBypassed ? 0 : 8.5, audioCtx.currentTime);

      noiseNode.connect(eqFilter);
      eqFilter.connect(masterGain);
      noiseNode.start();
    }

    isPlaying = true;
    playBtn.textContent = "Stop Audio";
    playBtn.classList.add("is-active");
    playBtn.setAttribute("aria-pressed", "true");
  }

  function updateGuessDisplay() {
    const pos = parseFloat(slider.value);
    const guessHz = posToHz(pos);
    readoutEl.textContent = formatHz(guessHz);
    bandEl.textContent = getBandName(guessHz);
    if (guessMarker) {
      guessMarker.style.left = (pos / 10).toFixed(2) + "%";
    }
  }

  function setMode(nextMode) {
    signalMode = nextMode;
    modeSineBtn.classList.toggle("is-active", nextMode === "sine");
    modeSineBtn.setAttribute("aria-pressed", String(nextMode === "sine"));
    modePinkBtn.classList.toggle("is-active", nextMode === "pink-eq");
    modePinkBtn.setAttribute("aria-pressed", String(nextMode === "pink-eq"));
    abBtn.disabled = nextMode === "sine";
    if (nextMode === "sine") {
      eqBypassed = false;
      abBtn.classList.remove("is-active");
      abBtn.textContent = "A/B EQ: Boosted";
    }
    if (isPlaying) {
      startAudio();
    }
  }

  playBtn.addEventListener("click", function () {
    if (isPlaying) {
      stopAudio();
    } else {
      startAudio();
    }
  });

  modeSineBtn.addEventListener("click", function () {
    setMode("sine");
  });

  modePinkBtn.addEventListener("click", function () {
    setMode("pink-eq");
  });

  abBtn.addEventListener("click", function () {
    if (signalMode !== "pink-eq") return;
    eqBypassed = !eqBypassed;
    abBtn.classList.toggle("is-active", eqBypassed);
    abBtn.setAttribute("aria-pressed", String(eqBypassed));
    abBtn.textContent = eqBypassed ? "A/B EQ: Flat Pink" : "A/B EQ: Boosted";
    if (eqFilter && audioCtx) {
      eqFilter.gain.setTargetAtTime(eqBypassed ? 0 : 8.5, audioCtx.currentTime, 0.015);
    }
  });

  slider.addEventListener("input", updateGuessDisplay);

  isoBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const hz = parseFloat(btn.getAttribute("data-iso-hz") || "1000");
      slider.value = String(hzToPos(hz));
      updateGuessDisplay();
    });
  });

  lockBtn.addEventListener("click", function () {
    const guessHz = posToHz(parseFloat(slider.value));
    const ratio = guessHz / targetHz;
    const octErr = Math.abs(Math.log2(ratio));
    const cents = Math.round(1200 * Math.log2(ratio));
    const hzDelta = Math.round(guessHz - targetHz);
    const pctErr = Math.abs(((guessHz - targetHz) / targetHz) * 100);
    const grade = getGrade(octErr);

    hasLocked = true;
    if (targetMarker) {
      targetMarker.style.left = (hzToPos(targetHz) / 10).toFixed(2) + "%";
      targetMarker.hidden = false;
    }

    gradeBadge.textContent = grade;
    gradeBadge.setAttribute("data-grade", grade[0]);
    resultSummary.textContent =
      "Target: " + formatHz(targetHz) + " • Your Guess: " + formatHz(guessHz);
    resultMetrics.textContent =
      "Delta: " +
      (hzDelta >= 0 ? "+" : "") +
      hzDelta +
      " Hz (" +
      (cents >= 0 ? "+" : "") +
      cents +
      " cents • " +
      pctErr.toFixed(1) +
      "%)";
    resultBox.hidden = false;
  });

  nextBtn.addEventListener("click", function () {
    roundIdx = (roundIdx + 1) % TARGETS.length;
    targetHz = TARGETS[roundIdx];
    hasLocked = false;
    if (targetMarker) targetMarker.hidden = true;
    resultBox.hidden = true;
    roundLabel.textContent = "Target " + (roundIdx + 1) + " of " + TARGETS.length;
    if (isPlaying) {
      startAudio();
    }
  });

  document.addEventListener("visibilitychange", function () {
    if (document.hidden && isPlaying) {
      stopAudio();
    }
  });

  updateGuessDisplay();
})();
