/* Shared utilities, bouquet builder renderer, wax seal shape/finish engine, color washes & particles */

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function isValidHex(hex) {
  return typeof hex === "string" && /^#[0-9A-Fa-f]{6}$/.test(hex.trim());
}

function shiftHex(hex, amount) {
  const clean = isValidHex(hex) ? hex.replace("#", "") : "8C3B4A";
  const num = parseInt(clean, 16);
  const r = Math.min(255, Math.max(0, (num >> 16) + amount));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0xff) + amount));
  const b = Math.min(255, Math.max(0, (num & 0xff) + amount));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

function hexToRgba(hex, alpha) {
  const clean = isValidHex(hex) ? hex.replace("#", "") : "8C3B4A";
  const num = parseInt(clean, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function getTheme(themeId) {
  return THEMES[themeId] || THEMES["rose-sage"];
}

function getFont(fontId) {
  return FONTS[fontId] || FONTS.playfair;
}

function resolveColors(note) {
  const base = getTheme(note.theme);
  const cardBg = isValidHex(note.card_bg) ? note.card_bg : base.cardBg;
  const cardInk = isValidHex(note.card_ink) ? note.card_ink : base.ink;
  const envOuter = isValidHex(note.env_color) ? note.env_color : base.envOuter;
  const envFlap = isValidHex(note.env_color) ? shiftHex(envOuter, 16) : base.envFlap;
  const envInner = isValidHex(note.env_color) ? shiftHex(envOuter, -22) : base.envInner;
  const accent = isValidHex(note.accent_color) ? note.accent_color : base.accent;
  const ribbon = isValidHex(note.ribbon_color) ? note.ribbon_color : (isValidHex(note.accent_color) ? note.accent_color : base.ribbon);
  const sealColor = isValidHex(note.seal_color) ? note.seal_color : base.sealDefault;

  return {
    cardBg,
    cardBorder: isValidHex(note.card_bg) ? shiftHex(cardBg, -22) : base.cardBorder,
    cardInk,
    cardMuted: isValidHex(note.card_ink) ? hexToRgba(cardInk, 0.72) : base.muted,
    accent,
    ribbon,
    envOuter,
    envFlap,
    envInner,
    envLiner: isValidHex(note.env_color) ? shiftHex(envOuter, 55) : base.envLiner,
    sealColor
  };
}

function showToast(message, duration = 2600) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("is-visible");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => el.classList.remove("is-visible"), duration);
}

async function copyText(text, successMsg = "Copied to clipboard!") {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg);
  } catch {
    const temp = document.createElement("textarea");
    temp.value = text;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    temp.remove();
    showToast(successMsg);
  }
}

/* ==========================================================================
   Wax Seal Renderer (5 shapes × 4 finishes × 9 emblems × any hex color)
   ========================================================================== */
function getSealShapePath(shape) {
  switch (shape) {
    case "circle":
      return '<circle cx="50" cy="50" r="45"/>';
    case "heart":
      return '<path d="M50 91C45 86 10 62 10 34C10 18 22 8 35 8C42 8 47 12 50 18C53 12 58 8 65 8C78 8 90 18 90 34C90 62 55 86 50 91Z"/>';
    case "hex":
      return '<polygon points="50,4 89,26.5 89,73.5 50,96 11,73.5 11,26.5" stroke-linejoin="round"/>';
    case "diamond":
      return '<path d="M50 4 L92 44 Q95 50 92 56 L50 96 L8 56 Q5 50 8 44 Z"/>';
    case "scallop":
    default:
      // Organic hand-poured wavy wax melt silhouette
      return '<path d="M50 5 C58 3 66 8 73 12 C81 15 88 22 91 31 C96 39 95 49 93 58 C92 67 87 77 78 83 C71 89 61 93 51 94 C41 96 31 92 23 86 C14 81 8 72 6 62 C3 52 5 41 10 32 C13 22 20 14 29 10 C36 6 43 6 50 5 Z"/>';
  }
}

let _sealUid = 0;

function renderWaxSealSVG(
  color = "#8C3B4A",
  emblem = "heart",
  size = 56,
  shape = "scallop",
  style = "gloss"
) {
  const uid = `ws_${++_sealUid}`;
  const icon = SEAL_EMBLEMS[emblem] || SEAL_EMBLEMS.heart;
  const safeColor = isValidHex(color) ? color : "#8C3B4A";
  const lightTone = shiftHex(safeColor, 38);
  const darkTone = shiftHex(safeColor, -34);
  const shapeEl = getSealShapePath(shape);

  const isMatte = style === "matte";
  const isGoldRim = style === "gold-rim";
  const isMarbled = style === "marbled";

  const rimColor = isGoldRim ? "#DFBA69" : "rgba(255,248,238,0.44)";
  const rimWidth = isGoldRim ? "3.4" : "1.8";
  const iconColor = isGoldRim ? "#F6DE9F" : "rgba(255,248,238,0.92)";
  const iconY = shape === "heart" ? 30 : 32;

  const marbleOverlay = isMarbled
    ? `<g opacity="0.34" clip-path="url(#${uid}_clip)">
         <path d="M-4 32 Q28 16 52 40 T106 30" stroke="#FFF4E6" stroke-width="7" fill="none" stroke-linecap="round"/>
         <path d="M-2 64 Q36 46 60 72 T106 58" stroke="${darkTone}" stroke-width="9" fill="none" stroke-linecap="round"/>
         <path d="M12 10 Q48 56 84 86" stroke="${shiftHex(safeColor, 62)}" stroke-width="4" fill="none" stroke-linecap="round"/>
       </g>`
    : "";

  const glossHighlight = !isMatte
    ? `<ellipse cx="36" cy="28" rx="18" ry="11" fill="#FFFFFF" opacity="0.22" transform="rotate(-24 36 28)" clip-path="url(#${uid}_clip)"/>`
    : "";

  const innerRing =
    shape === "heart"
      ? `<path d="M50 81C46 77 20 57 20 35C20 24 28 17 37 17C42 17 47 20 50 25C53 20 58 17 63 17C72 17 80 24 80 35C80 57 54 77 50 81Z" fill="none" stroke="${rimColor}" stroke-width="${rimWidth}"/>`
      : shape === "hex"
      ? `<polygon points="50,15 79,32 79,68 50,85 21,68 21,32" fill="none" stroke="${rimColor}" stroke-width="${rimWidth}"/>`
      : shape === "diamond"
      ? `<path d="M50 16 L80 46 Q82 50 80 54 L50 84 L20 54 Q18 50 20 46 Z" fill="none" stroke="${rimColor}" stroke-width="${rimWidth}"/>`
      : `<circle cx="50" cy="50" r="34" fill="none" stroke="${rimColor}" stroke-width="${rimWidth}"/>`;

  return `
    <span class="wax-seal-svg-wrap seal-shape-${escapeHtml(shape)} seal-style-${escapeHtml(style)}" style="width:${size}px; height:${size}px;">
      <svg viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true">
        <defs>
          <radialGradient id="${uid}_grad" cx="35%" cy="30%" r="72%">
            <stop offset="0%" stop-color="${isMatte ? shiftHex(safeColor, 14) : lightTone}"/>
            <stop offset="55%" stop-color="${safeColor}"/>
            <stop offset="100%" stop-color="${darkTone}"/>
          </radialGradient>
          <clipPath id="${uid}_clip">${shapeEl}</clipPath>
        </defs>
        <g fill="url(#${uid}_grad)" ${isGoldRim ? 'stroke="#D4AA50" stroke-width="2.6"' : ""}>
          ${shapeEl}
        </g>
        ${marbleOverlay}
        ${glossHighlight}
        ${innerRing}
        <g transform="translate(32 ${iconY}) scale(1.5)" style="color:${iconColor};">
          ${icon.svg}
        </g>
      </svg>
    </span>
  `;
}

/* ==========================================================================
   Bouquet & Botanical Flower Renderer (supports 1–6 flowers + ribbon wrap!)
   ========================================================================== */
function getBouquetSlotTransforms(count) {
  const maps = {
    1: [{ x: 0, y: 0, r: 0, s: 1.08, z: 3 }],
    2: [
      { x: -24, y: 4, r: -16, s: 0.98, z: 2 },
      { x: 24, y: 4, r: 16, s: 0.98, z: 3 }
    ],
    3: [
      { x: -34, y: 8, r: -24, s: 0.94, z: 2 },
      { x: 0, y: -4, r: 0, s: 1.08, z: 4 },
      { x: 34, y: 8, r: 24, s: 0.94, z: 3 }
    ],
    4: [
      { x: -42, y: 12, r: -28, s: 0.9, z: 1 },
      { x: -16, y: -6, r: -10, s: 1.04, z: 3 },
      { x: 16, y: -6, r: 10, s: 1.04, z: 4 },
      { x: 42, y: 12, r: 28, s: 0.9, z: 2 }
    ],
    5: [
      { x: -50, y: 16, r: -34, s: 0.86, z: 1 },
      { x: -26, y: 0, r: -18, s: 0.96, z: 3 },
      { x: 0, y: -12, r: 0, s: 1.08, z: 5 },
      { x: 26, y: 0, r: 18, s: 0.96, z: 4 },
      { x: 50, y: 16, r: 34, s: 0.86, z: 2 }
    ],
    6: [
      { x: -56, y: 18, r: -38, s: 0.84, z: 1 },
      { x: -34, y: -4, r: -20, s: 0.92, z: 2 },
      { x: -12, y: -14, r: -8, s: 1.04, z: 5 },
      { x: 12, y: -14, r: 8, s: 1.04, z: 6 },
      { x: 34, y: -4, r: 20, s: 0.92, z: 3 },
      { x: 56, y: 18, r: 38, s: 0.84, z: 2 }
    ]
  };
  return maps[Math.min(6, Math.max(1, count))] || maps[3];
}

function renderFlowersMarkup(flowers = [], layout = "bouquet", ribbonColor = "#B96B78") {
  const valid = (flowers || []).filter((f) => FLOWERS[f]).slice(0, 6);
  if (!valid.length) return "";

  if (layout === "bouquet") {
    const slots = getBouquetSlotTransforms(valid.length);
    const stems = valid
      .map((key, idx) => {
        const s = slots[idx];
        return `
          <span
            class="bouquet-stem"
            style="--bx:${s.x}px; --by:${s.y}px; --br:${s.r}deg; --bs:${s.s}; z-index:${s.z}; animation-delay:${idx * 55}ms;"
            aria-hidden="true"
          >
            ${FLOWERS[key].svg}
          </span>
        `;
      })
      .join("");

    const showWrap = valid.length >= 2;
    const ribbonHex = isValidHex(ribbonColor) ? ribbonColor : "#B96B78";
    const ribbonDark = shiftHex(ribbonHex, -26);
    const wrapSVG = showWrap
      ? `<div class="bouquet-wrap" aria-hidden="true">
           <svg viewBox="0 0 120 46" width="118" height="45">
             <path d="M26 2 L94 2 L74 42 Q60 46 46 42 Z" fill="#EFE4D6" stroke="#D9C8B4" stroke-width="1.4"/>
             <path d="M26 2 L60 42 L46 42 Z" fill="#E6D7C5" opacity="0.55"/>
             <rect x="42" y="14" width="36" height="8" rx="4" fill="${ribbonHex}"/>
             <path d="M60 18 C48 8 38 14 43 22 C47 28 55 23 60 18 Z" fill="${ribbonHex}" stroke="${ribbonDark}" stroke-width="1"/>
             <path d="M60 18 C72 8 82 14 77 22 C73 28 65 23 60 18 Z" fill="${ribbonHex}" stroke="${ribbonDark}" stroke-width="1"/>
             <path d="M57 22 L49 41" stroke="${ribbonDark}" stroke-width="3.2" stroke-linecap="round"/>
             <path d="M63 22 L71 41" stroke="${ribbonHex}" stroke-width="3.2" stroke-linecap="round"/>
             <circle cx="60" cy="18" r="4.2" fill="${ribbonDark}"/>
           </svg>
         </div>`
      : "";

    return `
      <div class="card-flowers layout-bouquet count-${valid.length}">
        <div class="bouquet-canopy">${stems}</div>
        ${wrapSVG}
      </div>
    `;
  }

  if (layout === "frame") {
    const positions = ["pos-tl", "pos-br", "pos-tr", "pos-bl", "pos-ml", "pos-mr"];
    const imgs = valid
      .map(
        (key, idx) => `
          <span class="flower-item ${positions[idx % positions.length]}" aria-hidden="true">
            ${FLOWERS[key].svg}
          </span>`
      )
      .join("");
    return `<div class="card-flowers layout-frame">${imgs}</div>`;
  }

  // corners
  const positions = ["pos-tr", "pos-bl", "pos-tl", "pos-br", "pos-tr-2", "pos-bl-2"];
  const imgs = valid
    .map(
      (key, idx) => `
        <span class="flower-item ${positions[idx % positions.length]}" aria-hidden="true">
          ${FLOWERS[key].svg}
        </span>`
    )
    .join("");
  return `<div class="card-flowers layout-corners">${imgs}</div>`;
}

function getCardBackgroundCSS(colors, bgStyle) {
  switch (bgStyle) {
    case "ombre":
      return `linear-gradient(155deg, ${colors.cardBg} 0%, ${hexToRgba(colors.envOuter, 0.19)} 100%)`;
    case "corner-glow":
      return `radial-gradient(320px circle at 100% 0%, ${hexToRgba(colors.accent, 0.22)}, transparent 65%), radial-gradient(280px circle at 0% 100%, ${hexToRgba(colors.envOuter, 0.24)}, transparent 65%), ${colors.cardBg}`;
    case "watercolor":
      return `radial-gradient(260px circle at 18% 12%, ${hexToRgba(colors.envOuter, 0.22)}, transparent 68%), radial-gradient(240px circle at 84% 22%, ${hexToRgba(colors.accent, 0.16)}, transparent 70%), radial-gradient(300px circle at 70% 88%, ${hexToRgba(colors.ribbon, 0.18)}, transparent 70%), ${colors.cardBg}`;
    case "solid":
    default:
      return colors.cardBg;
  }
}

function renderLetterCardHTML(note, opts = {}) {
  const colors = resolveColors(note);
  const font = getFont(note.font);
  const isShort = note.format === "short";
  const paper = PAPERS.some((p) => p.id === note.paper) ? note.paper : "clean";
  const layout = note.flower_layout || "bouquet";
  const bgStyle = note.bg_style || "solid";
  const bgCSS = getCardBackgroundCSS(colors, bgStyle);

  const recipient = (note.recipient || "Someone Special").trim();
  const message = (note.message || "").trim();
  const fallbackMsg = isShort
    ? "Write a sweet short note and watch it bloom right here…"
    : "Start typing your heartfelt letter—every word, flower stem, color wash, and wax seal updates live here.";
  const greeting = !isShort ? (note.greeting || `Dear ${recipient},`) : "";
  const closing = !isShort ? (note.closing || "Warmly,") : "";
  const signature = note.is_anonymous
    ? "Anonymous"
    : (note.sender || "").trim() || "Someone who cares";

  const emojis = (note.emojis || []).filter(Boolean).slice(0, 6);
  const emojiStrip = emojis.length
    ? `<div class="card-emojis" aria-hidden="true">${emojis
        .map((em) => `<span>${escapeHtml(em)}</span>`)
        .join("")}</div>`
    : "";

  const messageParagraphs = escapeHtml(message || fallbackMsg)
    .split(/\n{2,}/)
    .map((para) => `<p>${para.replace(/\n/g, "<br>")}</p>`)
    .join("");

  const bouquetTopHTML = layout === "bouquet" ? renderFlowersMarkup(note.flowers, layout, colors.ribbon) : "";
  const overlayFlowersHTML = layout !== "bouquet" ? renderFlowersMarkup(note.flowers, layout, colors.ribbon) : "";

  return `
    <article
      class="letter-card paper-${escapeHtml(paper)} format-${escapeHtml(note.format)} ${opts.compact ? "is-compact" : ""} ${!message ? "is-placeholder" : ""}"
      style="
        --card-bg: ${colors.cardBg};
        --card-border: ${colors.cardBorder};
        --card-ink: ${colors.cardInk};
        --card-muted: ${colors.cardMuted};
        --card-accent: ${colors.accent};
        --card-font: ${font.family};
        --card-font-scale: ${font.scale || 1};
        background: ${bgCSS};
      "
    >
      <div class="card-inner-frame"></div>
      ${overlayFlowersHTML}

      <div class="card-content">
        <div class="card-meta-top">
          <span class="card-chip">${isShort ? "Short Note" : "Personal Letter"}</span>
          <span class="card-recipient-tag">For ${escapeHtml(recipient)}</span>
        </div>

        ${bouquetTopHTML}
        ${emojiStrip}

        ${greeting ? `<p class="card-greeting">${escapeHtml(greeting)}</p>` : ""}

        <div class="card-body">${messageParagraphs}</div>

        <footer class="card-footer">
          <div class="card-signoff">
            ${closing ? `<span class="card-closing">${escapeHtml(closing)}</span>` : `<span class="card-closing-dash">—</span>`}
            <strong class="card-signature ${note.is_anonymous ? "is-anon" : ""}">
              ${escapeHtml(signature)}
            </strong>
          </div>
          <div class="card-mini-seal" aria-hidden="true">
            ${renderWaxSealSVG(colors.sealColor, note.seal_emblem || "heart", 38, note.seal_shape || "scallop", note.seal_style || "gloss")}
          </div>
        </footer>
      </div>
    </article>
  `;
}

function renderEnvelopePreviewHTML(note) {
  const colors = resolveColors(note);
  const recipient = (note.recipient || "Someone Special").trim();
  const senderLabel = note.is_anonymous
    ? "Secret Sender"
    : (note.sender || "").trim() || "With Love";
  const firstFlower = (note.flowers || []).find((f) => FLOWERS[f]);

  return `
    <div
      class="env-static-card"
      style="
        --env-outer: ${colors.envOuter};
        --env-flap: ${colors.envFlap};
        --env-inner: ${colors.envInner};
        --env-liner: ${colors.envLiner};
        --env-ink: ${colors.cardInk};
      "
    >
      <div class="env-static-flap"></div>
      <div class="env-static-pocket"></div>
      <div class="env-static-stamp">
        ${firstFlower ? FLOWERS[firstFlower].svg : '<span style="font-size:18px;">💌</span>'}
      </div>
      <div class="env-static-address">
        <span class="addr-label">For</span>
        <strong>${escapeHtml(recipient)}</strong>
        <span class="addr-from">from ${escapeHtml(senderLabel)}</span>
      </div>
      <div class="env-static-seal">
        ${renderWaxSealSVG(colors.sealColor, note.seal_emblem || "heart", 60, note.seal_shape || "scallop", note.seal_style || "gloss")}
      </div>
    </div>
  `;
}

function spawnPetals(anchorEl, count = 18, palette = null) {
  if (!anchorEl) return;
  const rect = anchorEl.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const colors = palette || ["#D98897", "#EABBC3", "#C69C53", "#84A38A", "#F7D9C4", "#B8A5D1"];

  const layer = document.createElement("div");
  layer.className = "particle-layer";
  document.body.appendChild(layer);

  for (let i = 0; i < count; i++) {
    const p = document.createElement("span");
    p.className = i % 3 === 0 ? "particle-sparkle" : "particle-petal";
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.55;
    const dist = 70 + Math.random() * 145;
    const tx = Math.cos(angle) * dist;
    const ty = Math.sin(angle) * dist - (30 + Math.random() * 50);
    const rot = (Math.random() - 0.5) * 520;
    const dur = 850 + Math.random() * 650;

    p.style.left = `${cx}px`;
    p.style.top = `${cy}px`;
    p.style.background = colors[i % colors.length];
    p.style.setProperty("--tx", `${tx}px`);
    p.style.setProperty("--ty", `${ty}px`);
    p.style.setProperty("--rot", `${rot}deg`);
    p.style.setProperty("--dur", `${dur}ms`);
    layer.appendChild(p);
  }

  setTimeout(() => layer.remove(), 1700);
}

/* ==========================================================================
   Global Navigation: Responsive Mobile Drawer + Ivory/Midnight Mode Toggle
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  const toggleMode = () => {
    const html = document.documentElement;
    const next = html.getAttribute("data-mode") === "midnight" ? "ivory" : "midnight";
    html.setAttribute("data-mode", next);
    try {
      localStorage.setItem("pp_theme_mode", next);
    } catch {}
  };

  document.getElementById("mode-toggle")?.addEventListener("click", toggleMode);
  document.getElementById("mode-toggle-mobile")?.addEventListener("click", toggleMode);

  const burger = document.getElementById("hamburger-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  if (burger && mobileMenu) {
    burger.addEventListener("click", () => {
      const open = mobileMenu.hidden;
      mobileMenu.hidden = !open;
      burger.setAttribute("aria-expanded", String(open));
      burger.classList.toggle("is-open", open);
    });
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.hidden = true;
        burger.setAttribute("aria-expanded", "false");
        burger.classList.remove("is-open");
      });
    });
  }
});
