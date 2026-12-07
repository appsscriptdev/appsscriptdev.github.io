(function () {
  "use strict";

  const SAMPLE_RATE = 48000;
  const BASE_HW_RTL_MS = 1.8; // 64-smp hardware buffer round-trip baseline @ 48 kHz

  // ---------------------------------------------------------------------------
  // Toast notification helper
  // ---------------------------------------------------------------------------
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("site-toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.hidden = true;
    }, 2400);
  }

  // ---------------------------------------------------------------------------
  // Clipboard helper with graceful fallback
  // ---------------------------------------------------------------------------
  function copyText(text, onDone) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard
        .writeText(text)
        .then(onDone)
        .catch(function () {
          fallbackCopy(text, onDone);
        });
    } else {
      fallbackCopy(text, onDone);
    }
  }

  function fallbackCopy(text, onDone) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch (_) {
      // Ignore if blocked
    }
    document.body.removeChild(ta);
    onDone();
  }

  // ---------------------------------------------------------------------------
  // Copy buttons for $tylerneedsdollars and code blocks
  // ---------------------------------------------------------------------------
  function initCopyButtons() {
    document.querySelectorAll("[data-copy-text]").forEach(function (btn) {
      const originalLabel = btn.textContent;
      btn.addEventListener("click", function () {
        const text = btn.getAttribute("data-copy-text") || "";
        const confirmLabel =
          btn.getAttribute("data-copy-label") || "Copied!";
        copyText(text, function () {
          btn.textContent = confirmLabel;
          showToast(confirmLabel);
          window.setTimeout(function () {
            btn.textContent = originalLabel;
          }, 2000);
        });
      });
    });
  }

  // ---------------------------------------------------------------------------
  // Mobile Navigation Drawer
  // ---------------------------------------------------------------------------
  function initMobileNav() {
    const toggle = document.getElementById("mobile-menu-toggle");
    const drawer = document.getElementById("mobile-nav-drawer");
    if (!toggle || !drawer) return;

    toggle.addEventListener("click", function () {
      const isOpen = drawer.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    drawer.querySelectorAll("a, button").forEach(function (item) {
      item.addEventListener("click", function () {
        drawer.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ---------------------------------------------------------------------------
  // Cash App Donate Modal
  // ---------------------------------------------------------------------------
  function initDonateModal() {
    const modal = document.getElementById("donate-modal");
    const closeBtn = document.getElementById("donate-modal-close");
    if (!modal || !closeBtn) return;

    let lastFocused = null;

    function openModal(trigger) {
      lastFocused = trigger || document.activeElement;
      modal.hidden = false;
      closeBtn.focus();
    }

    function closeModal() {
      modal.hidden = true;
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    }

    document.querySelectorAll("[data-open-donate-modal]").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        openModal(btn);
      });
    });

    closeBtn.addEventListener("click", closeModal);

    modal.addEventListener("click", function (e) {
      if (e.target === modal) {
        closeModal();
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !modal.hidden) {
        closeModal();
      }
    });
  }

  // ---------------------------------------------------------------------------
  // Interactive PlugitLive Studio Rack Simulator
  // ---------------------------------------------------------------------------
  function initRackSimulator() {
    const rack = document.getElementById("plugitlive-rack");
    if (!rack) return;

    const strips = Array.from(rack.querySelectorAll("[data-channel]"));
    const cpuTextEl = document.getElementById("rack-cpu-text");
    const cpuFillEl = document.getElementById("rack-cpu-fill");
    const rtlReadoutEl = document.getElementById("rack-rtl-readout");
    const snapshotBtns = Array.from(rack.querySelectorAll("[data-snapshot-id]"));
    const prevCueBtn = document.getElementById("cue-prev-btn");
    const nextCueBtn = document.getElementById("cue-next-btn");

    const snapshots = [
      {
        id: "verse",
        label: "01 Verse — Dry",
        slots: {
          "slot-vocal-tune": true, // bypassed in verse
          "slot-vocal-1176": false,
          "slot-vocal-eq": false,
          "slot-keys-comp": false,
          "slot-keys-verb": true, // bypassed
          "slot-gtr-pre": false,
          "slot-gtr-delay": true // bypassed
        },
        gains: {
          vocal: 0.0,
          keys: -2.0,
          gtr: -1.5
        }
      },
      {
        id: "chorus",
        label: "02 Chorus — Big Verb",
        slots: {
          "slot-vocal-tune": true,
          "slot-vocal-1176": false,
          "slot-vocal-eq": false,
          "slot-keys-comp": false,
          "slot-keys-verb": false, // engaged
          "slot-gtr-pre": false,
          "slot-gtr-delay": false // engaged
        },
        gains: {
          vocal: 1.5,
          keys: 0.0,
          gtr: 0.5
        }
      },
      {
        id: "bridge",
        label: "03 Bridge — Auto-Key",
        slots: {
          "slot-vocal-tune": false, // engaged (adds 64 smp PDC!)
          "slot-vocal-1176": false,
          "slot-vocal-eq": false,
          "slot-keys-comp": false,
          "slot-keys-verb": false,
          "slot-gtr-pre": false,
          "slot-gtr-delay": false
        },
        gains: {
          vocal: 2.0,
          keys: -1.0,
          gtr: 0.0
        }
      }
    ];

    let activeSnapshotIdx = 0;

    function formatDb(val) {
      const n = parseFloat(val);
      if (Math.abs(n) < 0.05) return "0.0 dB";
      return (n > 0 ? "+" : "") + n.toFixed(1) + " dB";
    }

    function recalculateRack() {
      let globalMax = 0;
      let activePlugins = 0;

      const stripTotals = strips.map(function (strip) {
        const slots = Array.from(strip.querySelectorAll("[data-plugin-slot]"));
        let chainLatency = 0;
        slots.forEach(function (slot) {
          const bypassed = slot.classList.contains("is-bypassed");
          const smp = parseInt(slot.getAttribute("data-latency-smp") || "0", 10);
          if (!bypassed) {
            chainLatency += smp;
            activePlugins += 1;
          }
        });
        if (chainLatency > globalMax) {
          globalMax = chainLatency;
        }
        return { strip: strip, chainLatency: chainLatency };
      });

      stripTotals.forEach(function (item) {
        const strip = item.strip;
        const chainLatency = item.chainLatency;
        const compDelay = globalMax - chainLatency;
        const chainMs = ((chainLatency / SAMPLE_RATE) * 1000).toFixed(1);

        const topEl = strip.querySelector("[data-delay-top]");
        const ownBar = strip.querySelector("[data-delay-own]");
        const compBar = strip.querySelector("[data-delay-comp]");
        const statusEl = strip.querySelector("[data-delay-status]");

        if (topEl) {
          topEl.textContent = "Delay: " + chainLatency + " smp (" + chainMs + " ms)";
        }

        if (globalMax === 0) {
          if (ownBar) ownBar.style.width = "0%";
          if (compBar) compBar.style.width = "0%";
          if (statusEl) {
            statusEl.textContent = "0 smp • In Sync";
            statusEl.className = "delay-status";
          }
        } else {
          const ownPct = (chainLatency / globalMax) * 100;
          const compPct = (compDelay / globalMax) * 100;
          if (ownBar) ownBar.style.width = ownPct.toFixed(1) + "%";
          if (compBar) compBar.style.width = compPct.toFixed(1) + "%";

          if (statusEl) {
            if (compDelay === 0) {
              statusEl.textContent = "SYNC REF • Highest Latency";
              statusEl.className = "delay-status is-ref";
            } else {
              statusEl.textContent =
                "+" + compDelay + " smp PDC → " + globalMax + " smp";
              statusEl.className = "delay-status is-pdc";
            }
          }
        }
      });

      const pdcMs = (globalMax / SAMPLE_RATE) * 1000;
      const totalRtlMs = (BASE_HW_RTL_MS + pdcMs).toFixed(1);
      if (rtlReadoutEl) {
        rtlReadoutEl.textContent =
          "RTL " + totalRtlMs + " ms (PDC " + globalMax + " smp)";
      }

      const cpuPct = Math.min(35, 6.2 + activePlugins * 1.4).toFixed(1);
      if (cpuTextEl) {
        cpuTextEl.textContent = "CPU " + cpuPct + "%";
      }
      if (cpuFillEl) {
        cpuFillEl.style.width = cpuPct + "%";
      }
    }

    function applySnapshot(idx) {
      activeSnapshotIdx = (idx + snapshots.length) % snapshots.length;
      const snap = snapshots[activeSnapshotIdx];

      snapshotBtns.forEach(function (btn) {
        const isMatch = btn.getAttribute("data-snapshot-id") === snap.id;
        btn.classList.toggle("is-active", isMatch);
        btn.setAttribute("aria-pressed", String(isMatch));
      });

      Object.keys(snap.slots).forEach(function (slotId) {
        const slotEl = document.getElementById(slotId);
        if (!slotEl) return;
        const bypassed = snap.slots[slotId];
        slotEl.classList.toggle("is-bypassed", bypassed);
        const bypassBtn = slotEl.querySelector("[data-bypass-btn]");
        if (bypassBtn) {
          bypassBtn.setAttribute("aria-pressed", String(bypassed));
        }
      });

      Object.keys(snap.gains).forEach(function (chKey) {
        const strip = rack.querySelector('[data-channel="' + chKey + '"]');
        if (!strip) return;
        const slider = strip.querySelector("[data-gain-slider]");
        const readout = strip.querySelector("[data-gain-readout]");
        if (slider) {
          slider.value = String(snap.gains[chKey]);
        }
        if (readout) {
          readout.textContent = formatDb(snap.gains[chKey]);
        }
      });

      recalculateRack();
    }

    // Bypass button clicks
    rack.querySelectorAll("[data-bypass-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const slot = btn.closest("[data-plugin-slot]");
        if (!slot) return;
        const bypassed = slot.classList.toggle("is-bypassed");
        btn.setAttribute("aria-pressed", String(bypassed));
        recalculateRack();
      });
    });

    // Mute button clicks
    rack.querySelectorAll("[data-mute-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const strip = btn.closest("[data-channel]");
        if (!strip) return;
        const muted = strip.classList.toggle("is-muted");
        btn.setAttribute("aria-pressed", String(muted));
      });
    });

    // Gain sliders
    rack.querySelectorAll("[data-gain-slider]").forEach(function (slider) {
      slider.addEventListener("input", function () {
        const strip = slider.closest("[data-channel]");
        if (!strip) return;
        const readout = strip.querySelector("[data-gain-readout]");
        if (readout) {
          readout.textContent = formatDb(slider.value);
        }
      });
    });

    // Snapshot recall buttons
    snapshotBtns.forEach(function (btn, index) {
      btn.addEventListener("click", function () {
        applySnapshot(index);
      });
    });

    if (prevCueBtn) {
      prevCueBtn.addEventListener("click", function () {
        applySnapshot(activeSnapshotIdx - 1);
      });
    }
    if (nextCueBtn) {
      nextCueBtn.addEventListener("click", function () {
        applySnapshot(activeSnapshotIdx + 1);
      });
    }

    // Initialize default Verse snapshot
    applySnapshot(0);

    // Subtle live meter movement unless user prefers reduced motion
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!reducedMotion) {
      const meterLevels = [64, 52, 48];
      window.setInterval(function () {
        strips.forEach(function (strip, idx) {
          const fill = strip.querySelector("[data-meter-fill]");
          if (!fill || strip.classList.contains("is-muted")) return;
          const slider = strip.querySelector("[data-gain-slider]");
          const gainOffset = slider ? parseFloat(slider.value) * 1.1 : 0;
          const jitter = (Math.random() - 0.5) * 16;
          const pct = Math.max(18, Math.min(92, meterLevels[idx] + gainOffset + jitter));
          fill.style.width = pct.toFixed(0) + "%";
        });
      }, 260);
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initCopyButtons();
    initMobileNav();
    initDonateModal();
    initRackSimulator();
  });
})();
