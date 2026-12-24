/* Compose Studio: Bouquet Builder (3–6 stems), Color Studio & Wax Seal Designer */

document.addEventListener("DOMContentLoaded", () => {
  const defaultTheme = getTheme("midnight-gold");

  // Load optional quick-compose draft handed over from the homepage card
  let draft = null;
  try {
    const raw = sessionStorage.getItem("pp_quick_draft");
    if (raw) {
      draft = JSON.parse(raw);
      sessionStorage.removeItem("pp_quick_draft");
    }
  } catch {}

  const state = {
    format: draft?.format === "short" ? "short" : "letter",
    recipient: draft?.recipient || "Someone Special",
    greeting: draft?.recipient ? `My dearest ${draft.recipient},` : "My dearest,",
    message: draft?.message || "",
    closing: "With love,",
    sender: draft?.sender || "",
    is_anonymous: Boolean(draft?.is_anonymous),
    theme: "midnight-gold",
    font: "playfair",
    paper: "deckle",
    bg_style: "corner-glow",
    card_bg: "",
    card_ink: "",
    env_color: "",
    accent_color: "",
    ribbon_color: "",
    flowers: Array.isArray(draft?.flowers) && draft.flowers.length ? draft.flowers.slice(0, 6) : ["rose", "daisy", "eucalyptus"],
    flower_layout: "bouquet",
    emojis: Array.isArray(draft?.emojis) && draft.emojis.length ? draft.emojis.slice(0, 6) : ["💌", "✨"],
    seal_color: defaultTheme.sealDefault,
    seal_emblem: "heart",
    seal_shape: "scallop",
    seal_style: "gold-rim",
    is_public: true,
    previewMode: "card"
  };

  // DOM refs
  const form = document.getElementById("compose-form");
  const inputRecipient = document.getElementById("input-recipient");
  const inputSender = document.getElementById("input-sender");
  const inputAnonymous = document.getElementById("input-anonymous");
  const inputGreeting = document.getElementById("input-greeting");
  const inputMessage = document.getElementById("input-message");
  const inputClosing = document.getElementById("input-closing");
  const inputPublic = document.getElementById("input-public");
  const charCounter = document.getElementById("char-counter");
  const flowerCount = document.getElementById("flower-count");
  const formError = document.getElementById("form-error");
  const submitBtn = document.getElementById("submit-btn");

  const colorCardBg = document.getElementById("color-card-bg");
  const colorCardInk = document.getElementById("color-card-ink");
  const colorEnv = document.getElementById("color-env");
  const colorAccent = document.getElementById("color-accent");
  const colorRibbon = document.getElementById("color-ribbon");

  const cardMount = document.getElementById("live-card-mount");
  const envMount = document.getElementById("live-envelope-mount");
  const previewCaption = document.getElementById("preview-caption");
  const sealMiniPreview = document.getElementById("seal-mini-preview");

  /* ------------------------------------------------------------------
     1. Bouquet Builder (3–6 flowers, repeats allowed + presets!)
     ------------------------------------------------------------------ */
  const bouquetPresets = document.getElementById("bouquet-presets");
  BOUQUET_PRESETS.forEach((preset) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "preset-pill";
    btn.textContent = preset.label;
    btn.addEventListener("click", () => {
      state.flowers = [...preset.flowers];
      state.flower_layout = "bouquet";
      syncPickers();
      renderPreview(true);
    });
    bouquetPresets.appendChild(btn);
  });

  const flowerPicker = document.getElementById("flower-picker");
  Object.entries(FLOWERS).forEach(([key, flower]) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "flower-btn";
    btn.dataset.flower = key;
    btn.innerHTML = `
      <span class="flower-count-badge" data-badge="${key}" hidden>0</span>
      <span class="flower-thumb">${flower.svg}</span>
      <span>${flower.name}</span>
    `;
    btn.addEventListener("click", () => {
      if (state.flowers.length >= 6) {
        showToast("Your bouquet is full at 6 stems! Tap a stem below to swap 💐");
        return;
      }
      state.flowers.push(key);
      syncPickers();
      renderPreview(true);
    });
    flowerPicker.appendChild(btn);
  });

  document.getElementById("clear-flowers").addEventListener("click", () => {
    state.flowers = [];
    syncPickers();
    renderPreview();
  });

  document.querySelectorAll("#flower-layout-picker .mini-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.flower_layout = btn.dataset.layout;
      syncPickers();
      renderPreview(true);
    });
  });

  colorRibbon.addEventListener("input", () => {
    state.ribbon_color = colorRibbon.value;
    renderPreview();
  });

  /* ------------------------------------------------------------------
     2. Emoji Tray
     ------------------------------------------------------------------ */
  const emojiTray = document.getElementById("emoji-tray");
  EMOJI_CHOICES.forEach((em) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "emoji-btn";
    btn.textContent = em;
    btn.setAttribute("aria-label", `Add emoji ${em}`);
    btn.addEventListener("click", () => {
      if (state.emojis.length >= 6) {
        showToast("Up to 6 decorative emojis per card ✨");
        return;
      }
      state.emojis.push(em);
      syncPickers();
      renderPreview(true);
    });
    emojiTray.appendChild(btn);
  });

  document.getElementById("clear-emojis").addEventListener("click", () => {
    state.emojis = [];
    syncPickers();
    renderPreview();
  });

  /* ------------------------------------------------------------------
     3. Color Studio (10 palettes + washes + custom colors)
     ------------------------------------------------------------------ */
  const themePicker = document.getElementById("theme-picker");
  Object.values(THEMES).forEach((t) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "theme-btn";
    btn.dataset.theme = t.id;
    btn.innerHTML = `
      <span class="theme-dots">
        ${t.swatch.map((c) => `<i style="background:${c}"></i>`).join("")}
      </span>
      <span class="theme-name">${t.name}</span>
      <span class="theme-harmony">${t.harmony}</span>
    `;
    btn.addEventListener("click", () => {
      state.theme = t.id;
      state.seal_color = t.sealDefault;
      state.card_bg = "";
      state.card_ink = "";
      state.env_color = "";
      state.accent_color = "";
      state.ribbon_color = "";
      syncColorInputs();
      syncPickers();
      renderPreview(true);
    });
    themePicker.appendChild(btn);
  });

  const bgStylePicker = document.getElementById("bg-style-picker");
  BG_STYLES.forEach((bs) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip-btn";
    btn.dataset.bgstyle = bs.id;
    btn.textContent = bs.label;
    btn.addEventListener("click", () => {
      state.bg_style = bs.id;
      syncPickers();
      renderPreview(true);
    });
    bgStylePicker.appendChild(btn);
  });

  colorCardBg.addEventListener("input", () => {
    state.card_bg = colorCardBg.value;
    renderPreview();
  });
  colorCardInk.addEventListener("input", () => {
    state.card_ink = colorCardInk.value;
    renderPreview();
  });
  colorEnv.addEventListener("input", () => {
    state.env_color = colorEnv.value;
    renderPreview();
  });
  colorAccent.addEventListener("input", () => {
    state.accent_color = colorAccent.value;
    renderPreview();
  });

  document.getElementById("reset-colors-btn").addEventListener("click", () => {
    const t = getTheme(state.theme);
    state.card_bg = "";
    state.card_ink = "";
    state.env_color = "";
    state.accent_color = "";
    state.ribbon_color = "";
    state.seal_color = t.sealDefault;
    syncColorInputs();
    syncPickers();
    renderPreview(true);
    showToast(`Reset to ${t.name} palette`);
  });

  function syncColorInputs() {
    const resolved = resolveColors(state);
    colorCardBg.value = resolved.cardBg;
    colorCardInk.value = resolved.cardInk;
    colorEnv.value = resolved.envOuter;
    colorAccent.value = resolved.accent;
    colorRibbon.value = resolved.ribbon;
  }

  /* ------------------------------------------------------------------
     4. Paper & Font
     ------------------------------------------------------------------ */
  const paperPicker = document.getElementById("paper-picker");
  PAPERS.forEach((p) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip-btn";
    btn.dataset.paper = p.id;
    btn.textContent = p.label;
    btn.addEventListener("click", () => {
      state.paper = p.id;
      syncPickers();
      renderPreview();
    });
    paperPicker.appendChild(btn);
  });

  const fontPicker = document.getElementById("font-picker");
  Object.values(FONTS).forEach((f) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip-btn";
    btn.dataset.font = f.id;
    btn.textContent = f.label;
    btn.style.fontFamily = f.family;
    btn.addEventListener("click", () => {
      state.font = f.id;
      syncPickers();
      renderPreview();
    });
    fontPicker.appendChild(btn);
  });

  /* ------------------------------------------------------------------
     5. Wax Seal Designer (5 Shapes × 4 Finishes × 9 Emblems × Colors)
     ------------------------------------------------------------------ */
  const sealShapePicker = document.getElementById("seal-shape-picker");
  SEAL_SHAPES.forEach((sh) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "seal-shape-btn";
    btn.dataset.shape = sh.id;
    btn.innerHTML = `
      ${renderWaxSealSVG(state.seal_color, state.seal_emblem, 34, sh.id, state.seal_style)}
      <span>${sh.label}</span>
    `;
    btn.addEventListener("click", () => {
      state.seal_shape = sh.id;
      syncPickers();
      renderPreview(true);
    });
    sealShapePicker.appendChild(btn);
  });

  const sealStylePicker = document.getElementById("seal-style-picker");
  SEAL_STYLES.forEach((st) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip-btn";
    btn.dataset.sealstyle = st.id;
    btn.textContent = st.label;
    btn.addEventListener("click", () => {
      state.seal_style = st.id;
      syncPickers();
      renderPreview(true);
    });
    sealStylePicker.appendChild(btn);
  });

  const sealColorPicker = document.getElementById("seal-color-picker");
  SEAL_COLORS.forEach((hex) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "seal-color-dot";
    btn.dataset.color = hex;
    btn.style.background = hex;
    btn.setAttribute("aria-label", `Wax seal color ${hex}`);
    btn.addEventListener("click", () => {
      state.seal_color = hex;
      syncPickers();
      renderPreview(true);
    });
    sealColorPicker.appendChild(btn);
  });

  // Add custom wax seal color picker dot
  const customSealWrap = document.createElement("label");
  customSealWrap.className = "seal-custom-picker";
  customSealWrap.title = "Pick any custom wax color";
  customSealWrap.innerHTML = `<input type="color" id="color-seal-custom" value="${state.seal_color}" /><span>+</span>`;
  sealColorPicker.appendChild(customSealWrap);
  const customSealInput = document.getElementById("color-seal-custom");
  customSealInput.addEventListener("input", () => {
    state.seal_color = customSealInput.value.toUpperCase();
    syncPickers();
    renderPreview();
  });

  const sealEmblemPicker = document.getElementById("seal-emblem-picker");
  Object.entries(SEAL_EMBLEMS).forEach(([key, em]) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "seal-emblem-btn";
    btn.dataset.emblem = key;
    btn.title = em.label;
    btn.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">${em.svg}</svg>`;
    btn.addEventListener("click", () => {
      state.seal_emblem = key;
      syncPickers();
      renderPreview(true);
    });
    sealEmblemPicker.appendChild(btn);
  });

  /* ------------------------------------------------------------------
     Format & Preview Toggle
     ------------------------------------------------------------------ */
  document.querySelectorAll(".seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.format = btn.dataset.format;
      const maxLen = state.format === "short" ? 800 : 2000;
      inputMessage.maxLength = maxLen;
      if (inputMessage.value.length > maxLen) {
        inputMessage.value = inputMessage.value.slice(0, maxLen);
        state.message = inputMessage.value;
      }
      document.querySelectorAll(".letter-only").forEach((el) => {
        el.hidden = state.format === "short";
      });
      inputMessage.rows = state.format === "short" ? 3 : 5;
      syncPickers();
      renderPreview(true);
    });
  });

  document.querySelectorAll(".preview-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.previewMode = btn.dataset.preview;
      document.querySelectorAll(".preview-tab").forEach((b) => {
        b.classList.toggle("is-active", b.dataset.preview === state.previewMode);
      });
      cardMount.hidden = state.previewMode !== "card";
      envMount.hidden = state.previewMode !== "envelope";
      previewCaption.textContent =
        state.previewMode === "card"
          ? "Updates live as you build your bouquet, mix colors & design your wax seal."
          : "This is the sealed envelope your loved one will click to break open.";
      renderPreview(true);
    });
  });

  /* ------------------------------------------------------------------
     Live Input Bindings
     ------------------------------------------------------------------ */
  inputRecipient.addEventListener("input", () => {
    state.recipient = inputRecipient.value;
    renderPreview();
  });
  inputSender.addEventListener("input", () => {
    state.sender = inputSender.value;
    renderPreview();
  });
  inputAnonymous.addEventListener("change", () => {
    state.is_anonymous = inputAnonymous.checked;
    inputSender.disabled = state.is_anonymous;
    inputSender.placeholder = state.is_anonymous ? "Hidden (sent anonymously)" : "Your name";
    renderPreview();
  });
  inputGreeting.addEventListener("input", () => {
    state.greeting = inputGreeting.value;
    renderPreview();
  });
  inputClosing.addEventListener("input", () => {
    state.closing = inputClosing.value;
    renderPreview();
  });
  inputMessage.addEventListener("input", () => {
    state.message = inputMessage.value;
    updateCounter();
    formError.hidden = true;
    renderPreview();
  });
  inputPublic.addEventListener("change", () => {
    state.is_public = inputPublic.checked;
  });

  function updateCounter() {
    const maxLen = state.format === "short" ? 800 : 2000;
    charCounter.textContent = `${state.message.length} / ${maxLen}`;
  }

  function renderSelectedBouquet() {
    const box = document.getElementById("selected-bouquet");
    if (!state.flowers.length) {
      box.innerHTML = '<span class="muted" style="font-size:12.5px;">Add 3–6 flowers above to tie a bouquet.</span>';
      return;
    }
    box.innerHTML = state.flowers
      .map((key, idx) => {
        const f = FLOWERS[key];
        return `
          <button type="button" class="bouquet-chip" data-idx="${idx}" title="Remove ${f.name}">
            <span class="bouquet-chip-svg">${f.svg}</span>
            <span>${f.name}</span>
            <span class="chip-x">×</span>
          </button>
        `;
      })
      .join("");
    box.querySelectorAll(".bouquet-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        state.flowers.splice(Number(chip.dataset.idx), 1);
        syncPickers();
        renderPreview();
      });
    });
  }

  function renderSelectedEmojis() {
    const box = document.getElementById("selected-emojis");
    if (!state.emojis.length) {
      box.innerHTML = '<span class="muted" style="font-size:12.5px;">No emojis selected yet.</span>';
      return;
    }
    box.innerHTML = state.emojis
      .map(
        (em, idx) =>
          `<button type="button" class="selected-emoji-chip" data-idx="${idx}" title="Remove">${escapeHtml(em)} <span>×</span></button>`
      )
      .join("");
    box.querySelectorAll(".selected-emoji-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        state.emojis.splice(Number(chip.dataset.idx), 1);
        renderSelectedEmojis();
        renderPreview();
      });
    });
  }

  function syncPickers() {
    document.querySelectorAll(".seg-btn").forEach((b) =>
      b.classList.toggle("is-active", b.dataset.format === state.format)
    );

    // Bouquet counts & status badge
    const len = state.flowers.length;
    flowerCount.textContent =
      len >= 3
        ? `${len} / 6 stems · Bouquet ready!`
        : `${len} / 6 stems · Add ${3 - len} more for a full bouquet`;
    flowerCount.classList.toggle("is-ready", len >= 3);

    const freq = {};
    state.flowers.forEach((f) => {
      freq[f] = (freq[f] || 0) + 1;
    });
    document.querySelectorAll(".flower-btn").forEach((b) => {
      const k = b.dataset.flower;
      const n = freq[k] || 0;
      b.classList.toggle("is-selected", n > 0);
      const badge = b.querySelector("[data-badge]");
      if (badge) {
        badge.hidden = n === 0;
        badge.textContent = n;
      }
    });

    document.querySelectorAll("#flower-layout-picker .mini-pill").forEach((b) =>
      b.classList.toggle("is-active", b.dataset.layout === state.flower_layout)
    );
    document.querySelectorAll(".theme-btn").forEach((b) =>
      b.classList.toggle("is-selected", b.dataset.theme === state.theme)
    );
    document.querySelectorAll("#bg-style-picker .chip-btn").forEach((b) =>
      b.classList.toggle("is-active", b.dataset.bgstyle === state.bg_style)
    );
    document.querySelectorAll("#paper-picker .chip-btn").forEach((b) =>
      b.classList.toggle("is-active", b.dataset.paper === state.paper)
    );
    document.querySelectorAll("#font-picker .chip-btn").forEach((b) =>
      b.classList.toggle("is-active", b.dataset.font === state.font)
    );
    document.querySelectorAll(".seal-shape-btn").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.shape === state.seal_shape);
      const label = SEAL_SHAPES.find((s) => s.id === b.dataset.shape)?.label || "";
      b.innerHTML = `
        ${renderWaxSealSVG(state.seal_color, state.seal_emblem, 34, b.dataset.shape, state.seal_style)}
        <span>${label}</span>
      `;
    });
    document.querySelectorAll("#seal-style-picker .chip-btn").forEach((b) =>
      b.classList.toggle("is-active", b.dataset.sealstyle === state.seal_style)
    );
    document.querySelectorAll(".seal-color-dot").forEach((b) =>
      b.classList.toggle("is-selected", b.dataset.color.toUpperCase() === state.seal_color.toUpperCase())
    );
    customSealInput.value = state.seal_color;
    document.querySelectorAll(".seal-emblem-btn").forEach((b) =>
      b.classList.toggle("is-selected", b.dataset.emblem === state.seal_emblem)
    );

    if (sealMiniPreview) {
      sealMiniPreview.innerHTML = renderWaxSealSVG(
        state.seal_color,
        state.seal_emblem,
        44,
        state.seal_shape,
        state.seal_style
      );
    }

    renderSelectedBouquet();
    renderSelectedEmojis();
    updateCounter();
  }

  function renderPreview(animate = false) {
    if (state.previewMode === "card") {
      cardMount.innerHTML = renderLetterCardHTML(state);
    } else {
      envMount.innerHTML = renderEnvelopePreviewHTML(state);
    }
    if (animate) {
      const target = state.previewMode === "card" ? cardMount : envMount;
      target.classList.remove("is-pop");
      void target.offsetWidth;
      target.classList.add("is-pop");
    }
  }

  /* ------------------------------------------------------------------
     Submit & Seal
     ------------------------------------------------------------------ */
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    formError.hidden = true;

    if (!state.message.trim()) {
      formError.textContent = "Please write a message before sealing your envelope.";
      formError.hidden = false;
      inputMessage.focus();
      return;
    }

    submitBtn.disabled = true;
    submitBtn.innerHTML = "<span>Sealing your envelope…</span>";

    try {
      const res = await fetch("/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          format: state.format,
          recipient: state.recipient,
          greeting: state.greeting,
          message: state.message,
          closing: state.closing,
          sender: state.sender,
          is_anonymous: state.is_anonymous,
          theme: state.theme,
          font: state.font,
          paper: state.paper,
          bg_style: state.bg_style,
          card_bg: state.card_bg,
          card_ink: state.card_ink,
          env_color: state.env_color,
          accent_color: state.accent_color,
          ribbon_color: state.ribbon_color,
          flowers: state.flowers,
          flower_layout: state.flower_layout,
          emojis: state.emojis,
          seal_color: state.seal_color,
          seal_emblem: state.seal_emblem,
          seal_shape: state.seal_shape,
          seal_style: state.seal_style,
          is_public: state.is_public
        })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Something went wrong while sealing your note.");
      }

      const fullUrl = `${window.location.origin}${data.path}`;
      const modal = document.getElementById("success-modal");
      document.getElementById("modal-recipient").textContent = data.recipient;
      document.getElementById("share-url-input").value = fullUrl;
      document.getElementById("open-letter-btn").href = data.path;
      document.getElementById("modal-seal-badge").innerHTML = renderWaxSealSVG(
        data.seal_color,
        data.seal_emblem,
        74,
        data.seal_shape || "scallop",
        data.seal_style || "gloss"
      );
      modal.hidden = false;
      spawnPetals(document.getElementById("modal-seal-badge"), 24, [
        data.seal_color,
        "#C69C53",
        "#E5A9B4",
        "#7E9B84"
      ]);
    } catch (err) {
      formError.textContent = err.message;
      formError.hidden = false;
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<span>Seal &amp; Create Envelope</span><span aria-hidden="true">💌</span>';
    }
  });

  document.getElementById("copy-share-btn").addEventListener("click", () => {
    const val = document.getElementById("share-url-input").value;
    copyText(val, "Envelope link copied! Ready to send 💌");
  });

  // Pre-fill DOM inputs from state (including optional quick-compose draft)
  inputRecipient.value = state.recipient;
  inputSender.value = state.sender;
  inputGreeting.value = state.greeting;
  inputClosing.value = state.closing;
  inputMessage.value = state.message;
  inputMessage.maxLength = state.format === "short" ? 800 : 2000;
  inputMessage.rows = state.format === "short" ? 4 : 5;
  inputAnonymous.checked = state.is_anonymous;
  inputSender.disabled = state.is_anonymous;
  if (state.is_anonymous) inputSender.placeholder = "Hidden (sent anonymously)";
  document.querySelectorAll(".letter-only").forEach((el) => {
    el.hidden = state.format === "short";
  });

  syncColorInputs();
  syncPickers();
  renderPreview();
});
