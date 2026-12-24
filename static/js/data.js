/* Shared design tokens, color-theory palettes, botanical SVGs, bouquet presets & seal assets */

const THEMES = {
  "rose-sage": {
    id: "rose-sage",
    name: "Rose & Sage",
    harmony: "Complementary",
    cardBg: "#FDF6F5",
    cardBorder: "#E8CFD3",
    ink: "#361F25",
    muted: "#7D5962",
    accent: "#5E7A65",
    envOuter: "#C98A95",
    envFlap: "#D89FA9",
    envInner: "#B6737F",
    envLiner: "#F2E2E5",
    sealDefault: "#8C3B4A",
    ribbon: "#B96B78",
    swatch: ["#FDF6F5", "#C98A95", "#5E7A65", "#8C3B4A"]
  },
  "midnight-gold": {
    id: "midnight-gold",
    name: "Midnight & Gold",
    harmony: "Split-Comp",
    cardBg: "#FBF7EF",
    cardBorder: "#DFCFA8",
    ink: "#1E2638",
    muted: "#5D6577",
    accent: "#B88C3E",
    envOuter: "#26334D",
    envFlap: "#304060",
    envInner: "#1C273D",
    envLiner: "#3D4F72",
    sealDefault: "#C69C53",
    ribbon: "#C69C53",
    swatch: ["#FBF7EF", "#26334D", "#C69C53", "#1E2638"]
  },
  "lavender-cream": {
    id: "lavender-cream",
    name: "Lavender & Cream",
    harmony: "Analogous",
    cardBg: "#FAF7FD",
    cardBorder: "#DED4EC",
    ink: "#2F233D",
    muted: "#6F6180",
    accent: "#7E9470",
    envOuter: "#A592BE",
    envFlap: "#B7A6CE",
    envInner: "#8F7AA8",
    envLiner: "#EDE6F5",
    sealDefault: "#645084",
    ribbon: "#8F7AA8",
    swatch: ["#FAF7FD", "#A592BE", "#7E9470", "#645084"]
  },
  "terracotta-linen": {
    id: "terracotta-linen",
    name: "Terracotta & Linen",
    harmony: "Warm Analogous",
    cardBg: "#FCF5EE",
    cardBorder: "#E8CFC0",
    ink: "#3C2318",
    muted: "#825B4A",
    accent: "#5A7868",
    envOuter: "#C97E60",
    envFlap: "#D89377",
    envInner: "#B0674A",
    envLiner: "#F2E1D8",
    sealDefault: "#964B32",
    ribbon: "#C97E60",
    swatch: ["#FCF5EE", "#C97E60", "#5A7868", "#964B32"]
  },
  "ocean-pearl": {
    id: "ocean-pearl",
    name: "Ocean & Pearl",
    harmony: "Complementary",
    cardBg: "#F4FAFB",
    cardBorder: "#C6DDE3",
    ink: "#1B333A",
    muted: "#53737C",
    accent: "#C48470",
    envOuter: "#6A97A3",
    envFlap: "#7EAAB6",
    envInner: "#56808C",
    envLiner: "#DFEEF2",
    sealDefault: "#33606E",
    ribbon: "#6A97A3",
    swatch: ["#F4FAFB", "#6A97A3", "#C48470", "#33606E"]
  },
  "blush-butter": {
    id: "blush-butter",
    name: "Blush & Butter",
    harmony: "Soft Triadic",
    cardBg: "#FFF9EE",
    cardBorder: "#EFE0BE",
    ink: "#3D2A25",
    muted: "#7D625B",
    accent: "#76957B",
    envOuter: "#E3AFA3",
    envFlap: "#EDC0B6",
    envInner: "#CF9689",
    envLiner: "#FCEEE7",
    sealDefault: "#B5655D",
    ribbon: "#D48E82",
    swatch: ["#FFF9EE", "#E3AFA3", "#76957B", "#B5655D"]
  },
  "matcha-honey": {
    id: "matcha-honey",
    name: "Matcha & Honey",
    harmony: "Analogous",
    cardBg: "#F7FAF2",
    cardBorder: "#D7E3C6",
    ink: "#2A3624",
    muted: "#5E6E54",
    accent: "#C99A3B",
    envOuter: "#7D9B6E",
    envFlap: "#90AD81",
    envInner: "#67825A",
    envLiner: "#E8EFE0",
    sealDefault: "#4D6940",
    ribbon: "#C99A3B",
    swatch: ["#F7FAF2", "#7D9B6E", "#C99A3B", "#4D6940"]
  },
  "burgundy-gold": {
    id: "burgundy-gold",
    name: "Burgundy & Gold",
    harmony: "Split-Comp",
    cardBg: "#FCF4F4",
    cardBorder: "#E5C8CB",
    ink: "#38151B",
    muted: "#7A4C53",
    accent: "#B8903D",
    envOuter: "#6E2331",
    envFlap: "#822D3D",
    envInner: "#571A26",
    envLiner: "#F2DFE1",
    sealDefault: "#C69C53",
    ribbon: "#8C3B4A",
    swatch: ["#FCF4F4", "#6E2331", "#C69C53", "#38151B"]
  },
  "sky-marigold": {
    id: "sky-marigold",
    name: "Sky & Marigold",
    harmony: "Triadic",
    cardBg: "#F5F9FD",
    cardBorder: "#CADBE9",
    ink: "#1E3247",
    muted: "#56708A",
    accent: "#D9923B",
    envOuter: "#769EC4",
    envFlap: "#8AB0D4",
    envInner: "#6086AB",
    envLiner: "#E2ECF5",
    sealDefault: "#D9923B",
    ribbon: "#D9923B",
    swatch: ["#F5F9FD", "#769EC4", "#D9923B", "#1E3247"]
  },
  "espresso-cream": {
    id: "espresso-cream",
    name: "Espresso & Cream",
    harmony: "Monochromatic",
    cardBg: "#FAF4EC",
    cardBorder: "#E0D1BF",
    ink: "#2E2118",
    muted: "#705B4A",
    accent: "#9E7856",
    envOuter: "#755843",
    envFlap: "#886952",
    envInner: "#5E4635",
    envLiner: "#EDE2D4",
    sealDefault: "#4A3425",
    ribbon: "#9E7856",
    swatch: ["#FAF4EC", "#755843", "#9E7856", "#2E2118"]
  }
};

const BG_STYLES = [
  { id: "solid", label: "Solid" },
  { id: "ombre", label: "Soft Ombré" },
  { id: "corner-glow", label: "Corner Glow" },
  { id: "watercolor", label: "Watercolor" }
];

const FONTS = {
  playfair: { id: "playfair", label: "Editorial", family: "'Playfair Display', Georgia, serif", scale: 1 },
  lora: { id: "lora", label: "Classic Book", family: "'Lora', Georgia, serif", scale: 0.96 },
  caveat: { id: "caveat", label: "Handwritten", family: "'Caveat', cursive", scale: 1.24 },
  dancing: { id: "dancing", label: "Calligraphy", family: "'Dancing Script', cursive", scale: 1.18 },
  greatvibes: { id: "greatvibes", label: "Royal Script", family: "'Great Vibes', cursive", scale: 1.32 },
  parisienne: { id: "parisienne", label: "Parisian", family: "'Parisienne', cursive", scale: 1.16 },
  sacramento: { id: "sacramento", label: "Feather Pen", family: "'Sacramento', cursive", scale: 1.34 },
  kalam: { id: "kalam", label: "Marker Note", family: "'Kalam', cursive", scale: 1.02 },
  indieflower: { id: "indieflower", label: "Scrapbook", family: "'Indie Flower', cursive", scale: 1.08 },
  shadows: { id: "shadows", label: "Notebook", family: "'Shadows Into Light', cursive", scale: 1.14 },
  specialelite: { id: "specialelite", label: "Typewriter", family: "'Special Elite', monospace", scale: 0.92 },
  cinzel: { id: "cinzel", label: "Regal Serif", family: "'Cinzel', Georgia, serif", scale: 0.88 }
};

const PAPERS = [
  { id: "clean", label: "Smooth" },
  { id: "lined", label: "Lined" },
  { id: "dotted", label: "Dotted" },
  { id: "deckle", label: "Deckle" }
];

const SEAL_COLORS = [
  "#8C3B4A",
  "#C69C53",
  "#645084",
  "#964B32",
  "#33606E",
  "#5E7A65",
  "#B5655D",
  "#2F2A33",
  "#D9923B",
  "#6E2331",
  "#769EC4",
  "#C98A95"
];

const SEAL_SHAPES = [
  { id: "scallop", label: "Wavy Wax" },
  { id: "circle", label: "Round" },
  { id: "heart", label: "Heart" },
  { id: "hex", label: "Hexagon" },
  { id: "diamond", label: "Diamond" }
];

const SEAL_STYLES = [
  { id: "gloss", label: "Glossy" },
  { id: "matte", label: "Matte" },
  { id: "gold-rim", label: "Gold Rim" },
  { id: "marbled", label: "Marbled" }
];

const SEAL_EMBLEMS = {
  heart: {
    label: "Heart",
    svg: '<path d="M12 19.2c-.35 0-6.2-3.65-6.2-8.2A3.6 3.6 0 0 1 12 8.75a3.6 3.6 0 0 1 6.2 2.25c0 4.55-5.85 8.2-6.2 8.2Z" fill="currentColor"/>'
  },
  star: {
    label: "Star",
    svg: '<path d="M12 4.5l2.15 4.85 5.25.55-3.95 3.55 1.15 5.2L12 16l-4.6 2.65 1.15-5.2-3.95-3.55 5.25-.55L12 4.5Z" fill="currentColor"/>'
  },
  leaf: {
    label: "Leaf",
    svg: '<path d="M18.5 5.5C12.2 5.7 6.8 8.8 5.6 15.2c-.2.9-.1 2.2-.1 3.3 1.1 0 2.4.1 3.3-.1 6.4-1.2 9.5-6.6 9.7-12.9Zm-11 11c1.7-2.6 4.2-5 7.4-6.9" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" fill="none"/>'
  },
  sparkle: {
    label: "Sparkle",
    svg: '<path d="M12 4c.4 4.1 3.9 7.6 8 8-4.1.4-7.6 3.9-8 8-.4-4.1-3.9-7.6-8-8 4.1-.4 7.6-3.9 8-8Z" fill="currentColor"/>'
  },
  crown: {
    label: "Crown",
    svg: '<path d="M4.5 16.5L6 8.5l4 3.5 2-5 2 5 4-3.5 1.5 8H4.5Z" fill="currentColor"/><rect x="5" y="17.5" width="14" height="1.8" rx=".9" fill="currentColor"/>'
  },
  butterfly: {
    label: "Butterfly",
    svg: '<path d="M12 9.5c-1.8-3.8-6.8-4.2-6.8-.5 0 2.3 2 3.6 3.5 4-1.6.7-2.7 2.2-2.2 3.8.6 1.8 3.6 1.7 5.5-1.2 1.9 2.9 4.9 3 5.5 1.2.5-1.6-.6-3.1-2.2-3.8 1.5-.4 3.5-1.7 3.5-4 0-3.7-5-3.3-6.8.5Z" fill="currentColor"/><path d="M12 7v10" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>'
  },
  flower: {
    label: "Flower",
    svg: '<g fill="currentColor"><circle cx="12" cy="7.5" r="2.7"/><circle cx="16.2" cy="10.6" r="2.7"/><circle cx="14.6" cy="15.5" r="2.7"/><circle cx="9.4" cy="15.5" r="2.7"/><circle cx="7.8" cy="10.6" r="2.7"/></g><circle cx="12" cy="12" r="2" fill="rgba(0,0,0,0.22)"/>'
  },
  moon: {
    label: "Moon",
    svg: '<path d="M15.8 15.8A6.5 6.5 0 0 1 9.5 6.2a.6.6 0 0 0-.7-.8A7.5 7.5 0 1 0 17.9 16a.6.6 0 0 0-.8-.7c-.4.2-.9.4-1.3.5Z" fill="currentColor"/>'
  },
  infinity: {
    label: "Infinity",
    svg: '<path d="M8.2 15.2c-2 0-3.5-1.4-3.5-3.2s1.5-3.2 3.5-3.2c2.2 0 3.8 3.2 3.8 3.2s1.6 3.2 3.8 3.2c2 0 3.5-1.4 3.5-3.2s-1.5-3.2-3.5-3.2c-2.2 0-3.8 3.2-3.8 3.2s-1.6 3.2-3.8 3.2Z" stroke="currentColor" stroke-width="1.9" fill="none" stroke-linecap="round"/>'
  }
};

const FLOWERS = {
  rose: {
    name: "Rose",
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 34c-1 10-3 17-3 24" stroke="#5A7659" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M30 45c-6-5-12-5-15-1 4 4 10 4 15 1Z" fill="#71916F"/>
      <path d="M32 42c6-4 11-3 14 1-4 4-9 3-14-1Z" fill="#5E7C5C"/>
      <circle cx="32" cy="24" r="14" fill="#B84B5F"/>
      <path d="M22 22c0-6 5-10 10-10s10 4 10 10c0 7-5 12-10 12s-10-5-10-12Z" fill="#D46A7E"/>
      <path d="M26 22c0-4 3-7 6-7s6 3 6 7-3 7-6 7-6-3-6-7Z" fill="#E996A6"/>
      <path d="M29 21c0-2.5 1.5-4 3.5-4 1.8 0 3 1.4 3 3s-1.5 3.3-3.5 3.3c-1.5 0-2.4-1-2.4-2.1" stroke="#9D3549" stroke-width="1.8" stroke-linecap="round"/>
    </svg>`
  },
  tulip: {
    name: "Tulip",
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 33v25" stroke="#5F8060" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M31 53c-9-4-14-13-13-22 6 3 11 10 13 22Z" fill="#729672"/>
      <path d="M33 50c8-4 12-11 12-18-6 2-10 8-12 18Z" fill="#5C7D5D"/>
      <path d="M22 20c0-5 4-9 10-12 6 3 10 7 10 12 0 9-4 14-10 14s-10-5-10-14Z" fill="#D96B6B"/>
      <path d="M21 18c5 2 9 7 11 16-8-1-12-7-11-16Z" fill="#E88D86"/>
      <path d="M43 18c-5 2-9 7-11 16 8-1 12-7 11-16Z" fill="#E88D86"/>
      <path d="M27 14c2 2 4 6 5 12 1-6 3-10 5-12-3-2-7-2-10 0Z" fill="#F2ACA4"/>
    </svg>`
  },
  lavender: {
    name: "Lavender",
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 58c-2-14-4-26-4-40" stroke="#648063" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M32 58c3-13 6-24 9-36" stroke="#648063" stroke-width="2" stroke-linecap="round"/>
      <path d="M32 58c-7-10-11-19-14-31" stroke="#759173" stroke-width="1.9" stroke-linecap="round"/>
      <ellipse cx="27" cy="14" rx="3.2" ry="4.5" fill="#8C72B3"/>
      <ellipse cx="24" cy="20" rx="3" ry="3.8" fill="#A089C4"/>
      <ellipse cx="31" cy="21" rx="3" ry="3.8" fill="#7D62A6"/>
      <ellipse cx="26" cy="27" rx="3.1" ry="3.6" fill="#9A82BF"/>
      <ellipse cx="32" cy="28" rx="2.8" ry="3.5" fill="#B29ED4"/>
      <ellipse cx="42" cy="19" rx="2.9" ry="4" fill="#957BB8"/>
      <ellipse cx="38" cy="25" rx="2.7" ry="3.5" fill="#AB95CC"/>
      <ellipse cx="44" cy="26" rx="2.6" ry="3.4" fill="#7F64A6"/>
      <ellipse cx="18" cy="24" rx="2.6" ry="3.6" fill="#A58EC9"/>
      <ellipse cx="15" cy="30" rx="2.5" ry="3.3" fill="#8C72B3"/>
      <ellipse cx="21" cy="31" rx="2.5" ry="3.2" fill="#B6A3D6"/>
    </svg>`
  },
  sunflower: {
    name: "Sunflower",
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 38v20" stroke="#5E7B57" stroke-width="3" stroke-linecap="round"/>
      <path d="M31 49c-6-4-11-3-14 1 4 3 9 3 14-1Z" fill="#6F8F67"/>
      <g fill="#E9B23B">
        <ellipse cx="32" cy="11" rx="4.2" ry="8.5"/>
        <ellipse cx="32" cy="39" rx="4.2" ry="8.5"/>
        <ellipse cx="18" cy="25" rx="8.5" ry="4.2"/>
        <ellipse cx="46" cy="25" rx="8.5" ry="4.2"/>
        <ellipse cx="22" cy="15" rx="4" ry="8" transform="rotate(-45 22 15)"/>
        <ellipse cx="42" cy="35" rx="4" ry="8" transform="rotate(-45 42 35)"/>
        <ellipse cx="42" cy="15" rx="4" ry="8" transform="rotate(45 42 15)"/>
        <ellipse cx="22" cy="35" rx="4" ry="8" transform="rotate(45 22 35)"/>
      </g>
      <circle cx="32" cy="25" r="9.5" fill="#5E3A24"/>
      <circle cx="29" cy="22" r="1.2" fill="#8A5B3E"/>
      <circle cx="34" cy="21" r="1.1" fill="#8A5B3E"/>
      <circle cx="31" cy="27" r="1.2" fill="#8A5B3E"/>
      <circle cx="36" cy="26" r="1.1" fill="#8A5B3E"/>
      <circle cx="27" cy="26" r="1.1" fill="#8A5B3E"/>
    </svg>`
  },
  daisy: {
    name: "Daisy",
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 37c0 9-1 14-2 21" stroke="#64835E" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M30 48c-5-4-10-4-13 0 3 3 8 3 13 0Z" fill="#779970"/>
      <g fill="#FFFDF9" stroke="#E8DFD1" stroke-width="0.9">
        <ellipse cx="32" cy="13" rx="4.6" ry="9.5"/>
        <ellipse cx="32" cy="39" rx="4.6" ry="9.5"/>
        <ellipse cx="19" cy="26" rx="9.5" ry="4.6"/>
        <ellipse cx="45" cy="26" rx="9.5" ry="4.6"/>
        <ellipse cx="22.8" cy="16.8" rx="4.4" ry="9" transform="rotate(-45 22.8 16.8)"/>
        <ellipse cx="41.2" cy="35.2" rx="4.4" ry="9" transform="rotate(-45 41.2 35.2)"/>
        <ellipse cx="41.2" cy="16.8" rx="4.4" ry="9" transform="rotate(45 41.2 16.8)"/>
        <ellipse cx="22.8" cy="35.2" rx="4.4" ry="9" transform="rotate(45 22.8 35.2)"/>
      </g>
      <circle cx="32" cy="26" r="6.8" fill="#E9B84B"/>
      <circle cx="30" cy="24" r="2" fill="#F5D37E" opacity="0.7"/>
    </svg>`
  },
  peony: {
    name: "Peony",
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 39v19" stroke="#5A775A" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M31 48c-7-4-12-3-16 1 5 3 11 3 16-1Z" fill="#6F906F"/>
      <path d="M33 46c7-4 12-3 15 1-5 3-10 3-15-1Z" fill="#5D7E5D"/>
      <circle cx="22" cy="24" r="10" fill="#F2B8C2"/>
      <circle cx="42" cy="24" r="10" fill="#F2B8C2"/>
      <circle cx="32" cy="17" r="11" fill="#F6C8D0"/>
      <circle cx="25" cy="31" r="10" fill="#E89FAA"/>
      <circle cx="39" cy="31" r="10" fill="#E89FAA"/>
      <circle cx="32" cy="25" r="10.5" fill="#F9D8DE"/>
      <circle cx="32" cy="25" r="5.5" fill="#E78B9C" opacity="0.85"/>
      <circle cx="32" cy="25" r="2.6" fill="#F4C96C"/>
    </svg>`
  },
  sakura: {
    name: "Cherry Blossom",
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 54C22 40 35 30 54 18" stroke="#7A564E" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M27 38c3 5 6 8 11 10" stroke="#7A564E" stroke-width="2" stroke-linecap="round"/>
      <g transform="translate(26 24)">
        <ellipse cx="0" cy="-8" rx="4.6" ry="7.2" fill="#F7C4D0"/>
        <ellipse cx="7.6" cy="-2.4" rx="4.6" ry="7.2" transform="rotate(72 7.6 -2.4)" fill="#FAD3DC"/>
        <ellipse cx="4.7" cy="6.4" rx="4.6" ry="7.2" transform="rotate(144 4.7 6.4)" fill="#F7C4D0"/>
        <ellipse cx="-4.7" cy="6.4" rx="4.6" ry="7.2" transform="rotate(216 -4.7 6.4)" fill="#FAD3DC"/>
        <ellipse cx="-7.6" cy="-2.4" rx="4.6" ry="7.2" transform="rotate(288 -7.6 -2.4)" fill="#F7C4D0"/>
        <circle cx="0" cy="0" r="3" fill="#D96B84"/>
      </g>
      <g transform="translate(46 21) scale(0.75)">
        <ellipse cx="0" cy="-8" rx="4.6" ry="7.2" fill="#FAD3DC"/>
        <ellipse cx="7.6" cy="-2.4" rx="4.6" ry="7.2" transform="rotate(72 7.6 -2.4)" fill="#F7C4D0"/>
        <ellipse cx="4.7" cy="6.4" rx="4.6" ry="7.2" transform="rotate(144 4.7 6.4)" fill="#FAD3DC"/>
        <ellipse cx="-4.7" cy="6.4" rx="4.6" ry="7.2" transform="rotate(216 -4.7 6.4)" fill="#F7C4D0"/>
        <ellipse cx="-7.6" cy="-2.4" rx="4.6" ry="7.2" transform="rotate(288 -7.6 -2.4)" fill="#FAD3DC"/>
        <circle cx="0" cy="0" r="3" fill="#D96B84"/>
      </g>
      <circle cx="38" cy="48" r="3.4" fill="#F2AEBE"/>
    </svg>`
  },
  eucalyptus: {
    name: "Eucalyptus",
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 56C26 40 34 25 46 8" stroke="#58705C" stroke-width="2.2" stroke-linecap="round"/>
      <ellipse cx="22" cy="43" rx="7" ry="4.8" transform="rotate(-24 22 43)" fill="#7F9B84"/>
      <ellipse cx="32" cy="44" rx="6.8" ry="4.6" transform="rotate(20 32 44)" fill="#6C8971"/>
      <ellipse cx="27" cy="31" rx="6.6" ry="4.5" transform="rotate(-28 27 31)" fill="#8CA891"/>
      <ellipse cx="37" cy="33" rx="6.4" ry="4.4" transform="rotate(18 37 33)" fill="#75917A"/>
      <ellipse cx="33" cy="20" rx="5.8" ry="4" transform="rotate(-26 33 20)" fill="#98B39D"/>
      <ellipse cx="43" cy="22" rx="5.6" ry="3.8" transform="rotate(20 43 22)" fill="#7F9B84"/>
      <ellipse cx="44" cy="11" rx="4.8" ry="3.4" transform="rotate(-15 44 11)" fill="#9FBAA4"/>
    </svg>`
  }
};

const BOUQUET_PRESETS = [
  { id: "romantic", label: "Romantic (4)", flowers: ["rose", "peony", "rose", "eucalyptus"] },
  { id: "meadow", label: "Sunny Meadow (5)", flowers: ["sunflower", "daisy", "tulip", "daisy", "eucalyptus"] },
  { id: "lavender", label: "Lavender Dream (4)", flowers: ["lavender", "sakura", "eucalyptus", "lavender"] },
  { id: "grand", label: "Grand Bouquet (6)", flowers: ["rose", "peony", "tulip", "sakura", "daisy", "eucalyptus"] }
];

const EMOJI_CHOICES = [
  "💌", "❤️", "💖", "🤍", "💜", "🧡", "💛", "💙",
  "✨", "🌙", "⭐", "☀️", "🌸", "🌹", "🌻", "🌿",
  "🦋", "🕊️", "☕", "🥂", "🎀", "🫂", "💫", "🍃"
];
