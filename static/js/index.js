/* Home Page: Featured Midnight Envelope, Ivory Quote Cards Wall & Quick-Compose Card */

document.addEventListener("DOMContentLoaded", () => {
  const initialNotes = JSON.parse(document.getElementById("initial-notes-data")?.textContent || "[]");
  const featured = JSON.parse(document.getElementById("featured-note-data")?.textContent || "null");

  const heroMount = document.getElementById("hero-envelope-mount");
  const heroHint = document.getElementById("hero-hint");
  const heroResetBtn = document.getElementById("hero-reset-btn");

  if (heroMount && featured) {
    const heroEnv = createInteractiveEnvelope(heroMount, featured, {
      size: "medium",
      onOpen: () => {
        if (heroHint) heroHint.textContent = "Seal broken with care — read the letter or re-seal anytime";
        if (heroResetBtn) heroResetBtn.hidden = false;
      },
      onReset: () => {
        if (heroHint) {
          heroHint.innerHTML = '<span class="pulse-dot" aria-hidden="true"></span>Click the gold wax seal to open this envelope';
        }
        if (heroResetBtn) heroResetBtn.hidden = true;
      }
    });

    if (heroResetBtn) {
      heroResetBtn.addEventListener("click", () => heroEnv.reset());
    }
  }

  /* ------------------------------------------------------------------
     Ivory Stationery Quote Cards Wall
     ------------------------------------------------------------------ */
  const grid = document.getElementById("notes-grid");
  const emptyState = document.getElementById("empty-state");
  const searchInput = document.getElementById("wall-search");
  let activeFilter = "all";
  let currentNotes = initialNotes;

  const ribbonBowMini = `
    <svg class="wq-bow" viewBox="0 0 60 30" width="46" height="23" fill="none" aria-hidden="true">
      <path d="M30 14 C18 2 4 6 7 18 C9 25 22 24 30 15 Z" fill="#6F8BBF" opacity="0.88"/>
      <path d="M30 14 C42 2 56 6 53 18 C51 25 38 24 30 15 Z" fill="#5D78AD" opacity="0.88"/>
      <path d="M28 16 L20 29 L26 28 L31 17 Z" fill="#4B669C"/>
      <path d="M32 16 L40 29 L34 28 L29 17 Z" fill="#6582B8"/>
      <circle cx="30" cy="14" r="3.4" fill="#3B5384"/>
    </svg>
  `;

  function renderWall(notes) {
    if (!notes.length) {
      grid.innerHTML = "";
      emptyState.hidden = false;
      return;
    }
    emptyState.hidden = true;
    grid.innerHTML = notes
      .map((note, idx) => {
        const colors = resolveColors(note);
        const firstFlower = (note.flowers || []).find((f) => FLOWERS[f]);
        const fromLabel = note.is_anonymous ? "Anonymous" : (note.sender || "With love");
        const quoteRaw = note.message.replace(/\s+/g, " ").trim();
        const excerpt = quoteRaw.length > 74 ? `${quoteRaw.slice(0, 74).trim()}…` : quoteRaw;
        const decorVariant = idx % 3;

        return `
          <article class="wall-quote-card decor-${decorVariant}" style="--accent-tint:${colors.accent};">
            <button type="button" class="wq-heart" title="Warmth received" aria-label="Warmth count ${note.warmth_count}" data-slug="${escapeHtml(note.slug)}">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7">
                <path d="M12 20c-.3 0-7.5-4.4-7.5-9.8A4.2 4.2 0 0 1 12 7.6a4.2 4.2 0 0 1 7.5 2.6C19.5 15.6 12.3 20 12 20Z"/>
              </svg>
            </button>

            ${
              decorVariant === 1
                ? ribbonBowMini
                : firstFlower
                ? `<span class="wq-flower wq-pos-${decorVariant}" aria-hidden="true">${FLOWERS[firstFlower].svg}</span>`
                : ""
            }

            <div class="wq-seal-mini" aria-hidden="true">
              ${renderWaxSealSVG(colors.sealColor, note.seal_emblem || "heart", 26, note.seal_shape || "scallop", note.seal_style || "gloss")}
            </div>

            <blockquote class="wq-quote">“${escapeHtml(excerpt)}”</blockquote>
            <p class="wq-from">— ${escapeHtml(fromLabel)} <span class="wq-to">· for ${escapeHtml(note.recipient)}</span></p>

            <a href="/m/${encodeURIComponent(note.slug)}" class="btn btn-primary btn-sm wq-btn">
              Open Letter <span aria-hidden="true">→</span>
            </a>
          </article>
        `;
      })
      .join("");

    // Interactive quick warmth toggle on wall cards
    grid.querySelectorAll(".wq-heart").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (btn.classList.contains("is-sent")) return;
        const slug = btn.dataset.slug;
        try {
          const res = await fetch(`/api/notes/${encodeURIComponent(slug)}/warmth`, { method: "POST" });
          if (res.ok) {
            btn.classList.add("is-sent");
            btn.querySelector("svg").setAttribute("fill", "currentColor");
            showToast("Warmth sent to this letter ♡");
          }
        } catch {}
      });
    });
  }

  function applyLocalFilter() {
    const q = (searchInput?.value || "").trim().toLowerCase();
    const filtered = currentNotes.filter((n) => {
      if (activeFilter !== "all" && n.format !== activeFilter) return false;
      if (!q) return true;
      return (
        (n.recipient || "").toLowerCase().includes(q) ||
        (n.message || "").toLowerCase().includes(q) ||
        (n.sender || "").toLowerCase().includes(q)
      );
    });
    renderWall(filtered);
  }

  document.querySelectorAll(".filter-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      activeFilter = tab.dataset.filter;
      document.querySelectorAll(".filter-tab").forEach((t) =>
        t.classList.toggle("is-active", t === tab)
      );
      applyLocalFilter();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", applyLocalFilter);
  }

  renderWall(currentNotes);

  /* ------------------------------------------------------------------
     Quick Compose Card ("Write Your Own Letter") → hands draft to /write
     ------------------------------------------------------------------ */
  const qwState = {
    format: "letter",
    is_anonymous: true,
    flowers: [],
    emojis: []
  };
  const qwMsg = document.getElementById("qw-message");
  const qwCount = document.getElementById("qw-count");
  const qwMax = document.getElementById("qw-max");
  const qwRecipient = document.getElementById("qw-recipient");
  const qwSender = document.getElementById("qw-sender");

  function syncQwCounter() {
    const maxLen = qwState.format === "short" ? 800 : 2000;
    if (qwMsg) {
      qwMsg.maxLength = maxLen;
      if (qwMsg.value.length > maxLen) {
        qwMsg.value = qwMsg.value.slice(0, maxLen);
      }
      qwMsg.rows = qwState.format === "short" ? 4 : 5;
      qwMsg.placeholder =
        qwState.format === "short"
          ? "Write a sweet short message (500–800 characters)…"
          : "Pour your heart into a full letter (up to 2000 characters)…";
    }
    if (qwMax) qwMax.textContent = maxLen;
    if (qwCount && qwMsg) qwCount.textContent = qwMsg.value.length;
  }

  if (qwMsg && qwCount) {
    qwMsg.addEventListener("input", () => {
      qwCount.textContent = qwMsg.value.length;
    });
  }

  document.querySelectorAll(".qw-format-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      qwState.format = btn.dataset.format;
      document.querySelectorAll(".qw-format-btn").forEach((b) =>
        b.classList.toggle("is-active", b === btn)
      );
      syncQwCounter();
    });
  });

  document.querySelectorAll(".qw-toggle-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      qwState.is_anonymous = btn.dataset.anon === "true";
      document.querySelectorAll(".qw-toggle-btn").forEach((b) =>
        b.classList.toggle("is-active", b === btn)
      );
      if (qwSender) qwSender.hidden = qwState.is_anonymous;
    });
  });

  document.querySelectorAll("#qw-flowers button").forEach((btn) => {
    btn.addEventListener("click", () => {
      const f = btn.dataset.flower;
      if (qwState.flowers.includes(f)) {
        qwState.flowers = qwState.flowers.filter((x) => x !== f);
        btn.classList.remove("is-picked");
      } else if (qwState.flowers.length < 6) {
        qwState.flowers.push(f);
        btn.classList.add("is-picked");
      }
    });
  });

  document.querySelectorAll("#qw-emojis button").forEach((btn) => {
    btn.addEventListener("click", () => {
      const em = btn.dataset.emoji;
      if (qwState.emojis.includes(em)) {
        qwState.emojis = qwState.emojis.filter((x) => x !== em);
        btn.classList.remove("is-picked");
      } else if (qwState.emojis.length < 6) {
        qwState.emojis.push(em);
        btn.classList.add("is-picked");
      }
    });
  });

  document.getElementById("qw-submit-btn")?.addEventListener("click", () => {
    try {
      sessionStorage.setItem(
        "pp_quick_draft",
        JSON.stringify({
          format: qwState.format,
          recipient: qwRecipient?.value.trim() || "",
          sender: qwState.is_anonymous ? "" : (qwSender?.value.trim() || ""),
          message: qwMsg?.value || "",
          is_anonymous: qwState.is_anonymous,
          flowers: qwState.flowers,
          emojis: qwState.emojis
        })
      );
    } catch {}
    window.location.href = "/write";
  });

  syncQwCounter();
});
