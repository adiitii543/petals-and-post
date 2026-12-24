/* Interactive 3D Envelope Opening & Re-sealing Component */

function createInteractiveEnvelope(mountEl, note, options = {}) {
  if (!mountEl || !note) return null;

  const colors = resolveColors(note);
  const sizeClass = options.size === "large" ? "env-size-lg" : "env-size-md";
  const recipient = (note.recipient || "Someone Special").trim();
  const senderLabel = note.is_anonymous
    ? "Anonymous"
    : (note.sender || "").trim() || "With Love";
  const firstFlower = (note.flowers || []).find((f) => FLOWERS[f]);

  let isOpened = false;
  let isAnimating = false;
  const timers = [];

  function clearTimers() {
    while (timers.length) clearTimeout(timers.pop());
  }

  function render() {
    mountEl.innerHTML = `
      <div class="envelope-experience ${sizeClass}" data-state="sealed"
        style="
          --env-outer: ${colors.envOuter};
          --env-flap: ${colors.envFlap};
          --env-inner: ${colors.envInner};
          --env-liner: ${colors.envLiner};
          --card-border: ${colors.cardBorder};
          --seal-color: ${colors.sealColor};
        "
      >
        <div class="envelope-shell" aria-label="Sealed envelope for ${escapeHtml(recipient)}">
          <div class="env-shadow" aria-hidden="true"></div>

          <div class="env-back"></div>

          <div class="env-letter-slot">
            <div class="env-letter-mini">
              <span class="mini-eyelet" aria-hidden="true"></span>
              <div class="mini-line mini-title">For ${escapeHtml(recipient)}</div>
              <div class="mini-line"></div>
              <div class="mini-line short"></div>
              <div class="mini-line"></div>
              <div class="mini-flower" aria-hidden="true">
                ${firstFlower ? FLOWERS[firstFlower].svg : "🌸"}
              </div>
            </div>
          </div>

          <div class="env-front-left" aria-hidden="true"></div>
          <div class="env-front-right" aria-hidden="true"></div>
          <div class="env-front-bottom" aria-hidden="true"></div>

          <div class="env-address" aria-hidden="true">
            <span class="env-addr-eyebrow">For</span>
            <strong class="env-addr-name">${escapeHtml(recipient)}</strong>
            <span class="env-addr-sender">from ${escapeHtml(senderLabel)}</span>
          </div>

          <div class="env-stamp" aria-hidden="true">
            ${firstFlower ? FLOWERS[firstFlower].svg : '<span style="font-size:20px;">💌</span>'}
          </div>

          <div class="env-twine-tag" aria-hidden="true">
            <svg class="env-twine-line" viewBox="0 0 60 36" width="56" height="34" fill="none">
              <path d="M2 8 C20 2 34 22 52 28" stroke="#B79A72" stroke-width="1.6" stroke-linecap="round"/>
            </svg>
            <span class="env-gift-tag">
              <span class="tag-hole"></span>
              With<br/>Love ♡
            </span>
          </div>

          <div class="env-flap-wrap" aria-hidden="true">
            <div class="env-flap-front"></div>
            <div class="env-flap-back"></div>
          </div>

          <button type="button" class="env-seal-btn" aria-label="Break wax seal to open">
            ${renderWaxSealSVG(
              colors.sealColor,
              note.seal_emblem || "heart",
              options.size === "large" ? 78 : 64,
              note.seal_shape || "scallop",
              note.seal_style || "gloss"
            )}
          </button>
        </div>

        <div class="revealed-card-stage" aria-live="polite">
          ${renderLetterCardHTML(note, { compact: options.size !== "large" })}
        </div>
      </div>
    `;
  }

  render();

  const root = mountEl.querySelector(".envelope-experience");
  const shell = mountEl.querySelector(".envelope-shell");
  const sealBtn = mountEl.querySelector(".env-seal-btn");

  function open() {
    if (isOpened || isAnimating) return;
    isAnimating = true;
    clearTimers();

    root.dataset.state = "breaking";
    spawnPetals(sealBtn, options.size === "large" ? 26 : 16, [
      colors.sealColor,
      colors.envFlap,
      "#C69C53",
      "#F6D5DC",
      colors.accent
    ]);

    timers.push(
      setTimeout(() => {
        root.dataset.state = "flap-open";
      }, 280)
    );

    timers.push(
      setTimeout(() => {
        root.dataset.state = "sliding";
      }, 760)
    );

    timers.push(
      setTimeout(() => {
        root.dataset.state = "revealed";
        isOpened = true;
        isAnimating = false;
        if (typeof options.onOpen === "function") options.onOpen();
      }, 1360)
    );
  }

  function reset() {
    clearTimers();
    isOpened = false;
    isAnimating = false;
    root.dataset.state = "sealed";
    if (typeof options.onReset === "function") options.onReset();
  }

  shell.addEventListener("click", (e) => {
    e.preventDefault();
    open();
  });

  return { open, reset, isOpen: () => isOpened };
}
