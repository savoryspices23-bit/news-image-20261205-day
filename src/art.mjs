// Flat editorial drawings, one per story. Each returns the inside of an
// <svg viewBox="0 0 320 150">; the page crops it to the card's box with
// preserveAspectRatio="xMidYMid slice", so the subject sits in the middle.

const C = {
  ink: "#1d2433",
  night: "#1f2a44",
  dusk: "#34466e",
  sky: "#9fc3e0",
  paleSky: "#d8e8f3",
  sand: "#e8d3a4",
  earth: "#b98a5a",
  rock: "#8c6f56",
  green: "#5e8c4a",
  sea: "#2f6d93",
  seaLight: "#4f8fb5",
  fire: "#f2802e",
  flame: "#ffc23d",
  red: "#c8352f",
  smoke: "#6f6a68",
  white: "#fbfaf6",
  steel: "#9aa4b0",
  concrete: "#c9c2b4",
};

const g = (s) => s; // marks a template as SVG for readability

function stars(n, w, h, seed) {
  let out = "";
  let x = seed;
  for (let i = 0; i < n; i++) {
    x = (x * 9301 + 49297) % 233280;
    const px = (x / 233280) * w;
    x = (x * 9301 + 49297) % 233280;
    const py = (x / 233280) * h;
    out += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="0.8" fill="#fff" opacity="0.7"/>`;
  }
  return out;
}

// 1. Kaniv dam on the Dnipro under a night missile attack.
function dam() {
  let gates = "";
  for (let i = 0; i < 9; i++) {
    const x = 30 + i * 30;
    gates += `<rect x="${x}" y="78" width="18" height="30" fill="${C.concrete}"/>
      <rect x="${x + 3}" y="84" width="12" height="20" fill="#7d8790"/>
      <rect x="${x - 2}" y="70" width="22" height="8" fill="#b5ad9f"/>`;
  }
  return g(`
  <rect width="320" height="150" fill="${C.night}"/>
  ${stars(40, 320, 60, 7)}
  <rect y="96" width="320" height="54" fill="${C.sea}"/>
  <path d="M0 112 Q40 108 80 112 T160 112 T240 112 T320 112 V150 H0Z" fill="${C.seaLight}" opacity="0.6"/>
  <rect x="20" y="66" width="290" height="6" fill="#d9d2c4"/>
  ${gates}
  <path d="M0 108 H320" stroke="#e9f2f8" stroke-width="2" opacity="0.5"/>
  <!-- foam under the spillway -->
  <path d="M30 110 q15 6 30 0 q15 6 30 0 q15 6 30 0 q15 6 30 0 q15 6 30 0 q15 6 30 0 q15 6 30 0 q15 6 30 0 q15 6 30 0" stroke="#fff" stroke-width="2" fill="none" opacity="0.7"/>
  <!-- missile trails and the hit -->
  <path d="M40 6 Q120 20 196 58" stroke="${C.flame}" stroke-width="2" fill="none" stroke-dasharray="4 3"/>
  <path d="M300 4 Q260 30 238 60" stroke="${C.flame}" stroke-width="2" fill="none" stroke-dasharray="4 3"/>
  <circle cx="215" cy="64" r="20" fill="${C.fire}" opacity="0.85"/>
  <circle cx="215" cy="64" r="11" fill="${C.flame}"/>
  <path d="M200 52 q-10 -22 6 -36 q4 14 14 8 q10 -12 4 -24 q22 18 8 50Z" fill="${C.smoke}" opacity="0.8"/>
  <!-- blocked road sign -->
  <rect x="262" y="44" width="34" height="18" rx="2" fill="${C.red}"/>
  <rect x="267" y="51" width="24" height="4" fill="#fff"/>
  <rect x="277" y="62" width="4" height="8" fill="#555"/>
  `);
}

// 2. Mine camp in the Chagai desert: headframe, haul truck, camp, smoke.
function mine() {
  return g(`
  <rect width="320" height="150" fill="#f3d9a6"/>
  <circle cx="262" cy="34" r="16" fill="#f7b955"/>
  <path d="M0 92 L50 52 L92 80 L150 38 L210 84 L262 58 L320 90 V150 H0Z" fill="${C.rock}"/>
  <path d="M0 104 L60 84 L130 98 L200 86 L320 102 V150 H0Z" fill="${C.earth}"/>
  <rect y="118" width="320" height="32" fill="#d6b27c"/>
  <!-- headframe -->
  <path d="M60 118 L76 54 L92 118" stroke="${C.ink}" stroke-width="3" fill="none"/>
  <path d="M66 96 H86 M70 78 H82" stroke="${C.ink}" stroke-width="2"/>
  <circle cx="76" cy="54" r="6" fill="none" stroke="${C.ink}" stroke-width="2.5"/>
  <!-- conveyor -->
  <path d="M92 104 L150 82" stroke="#5a4636" stroke-width="4"/>
  <!-- haul truck -->
  <path d="M168 110 h40 l8 -14 h-36 z" fill="#f2b61f"/>
  <rect x="210" y="98" width="16" height="12" fill="#e0a412"/>
  <rect x="214" y="101" width="8" height="5" fill="#9ccbe6"/>
  <circle cx="178" cy="114" r="6" fill="${C.ink}"/><circle cx="214" cy="114" r="6" fill="${C.ink}"/>
  <!-- camp cabins -->
  <rect x="240" y="104" width="30" height="14" fill="${C.white}"/>
  <rect x="274" y="104" width="30" height="14" fill="${C.white}"/>
  <path d="M238 104 h34 l-4 -6 h-26z M272 104 h34 l-4 -6 h-26z" fill="#6a7a8a"/>
  <rect x="246" y="108" width="6" height="5" fill="#7da2bf"/><rect x="280" y="108" width="6" height="5" fill="#7da2bf"/>
  <!-- smoke over the camp -->
  <path d="M268 98 q-14 -16 0 -30 q-6 -14 10 -22 q16 6 8 22 q14 10 2 30z" fill="${C.smoke}" opacity="0.75"/>
  <!-- security cordon -->
  <path d="M120 128 H320" stroke="${C.red}" stroke-width="2" stroke-dasharray="6 4"/>
  `);
}

// 3. Gambian marble voting: coloured drums and a hand with a marble.
function ballot() {
  const drums = [
    { x: 40, c: "#e2b21c" },
    { x: 130, c: "#2e7d4f" },
    { x: 220, c: "#c94f2c" },
  ];
  let out = "";
  for (const d of drums) {
    out += `<rect x="${d.x}" y="66" width="60" height="62" rx="4" fill="${d.c}"/>
      <ellipse cx="${d.x + 30}" cy="66" rx="30" ry="7" fill="#3b3b3b"/>
      <rect x="${d.x + 26}" y="61" width="8" height="5" fill="#111"/>
      <circle cx="${d.x + 30}" cy="94" r="13" fill="${C.white}"/>
      <circle cx="${d.x + 30}" cy="90" r="5" fill="#8a6a50"/>
      <path d="M${d.x + 21} 103 q9 -9 18 0" fill="#8a6a50"/>
      <path d="M${d.x} 120 h60" stroke="#00000033" stroke-width="3"/>`;
  }
  return g(`
  <rect width="320" height="150" fill="#f6e7c8"/>
  <rect y="128" width="320" height="22" fill="#d8b98a"/>
  <!-- flag stripes as a backdrop band -->
  <rect x="0" y="0" width="320" height="10" fill="#ce1126"/>
  <rect x="0" y="10" width="320" height="3" fill="#fff"/>
  <rect x="0" y="13" width="320" height="8" fill="#0c1c8c"/>
  <rect x="0" y="21" width="320" height="3" fill="#fff"/>
  <rect x="0" y="24" width="320" height="10" fill="#3a7728"/>
  ${out}
  <!-- hand dropping a marble into the middle drum -->
  <path d="M176 22 q-8 10 -8 22 l0 6 q6 4 14 0 l4 -18z" fill="#7a5238"/>
  <rect x="168" y="20" width="22" height="8" rx="3" fill="#1d4e89"/>
  <circle cx="162" cy="54" r="4" fill="#a9c9ef" stroke="#4a6f9c"/>
  <path d="M162 59 v3" stroke="#4a6f9c" stroke-dasharray="1 2"/>
  `);
}

// 4. Smoke pouring out of a highway tunnel mouth.
function tunnel() {
  return g(`
  <rect width="320" height="150" fill="#cfd9df"/>
  <path d="M0 60 Q80 20 160 30 T320 40 V150 H0Z" fill="#6f8a5e"/>
  <path d="M90 130 V78 a70 50 0 0 1 140 0 V130Z" fill="#9b968c"/>
  <path d="M106 130 V82 a54 40 0 0 1 108 0 V130Z" fill="#20212a"/>
  <path d="M120 130 V96 q40 -26 80 0 V130Z" fill="${C.fire}" opacity="0.8"/>
  <path d="M136 130 V108 q24 -16 48 0 V130Z" fill="${C.flame}"/>
  <path d="M120 70 q-30 -20 -10 -44 q10 -20 40 -16 q30 -14 50 6 q30 0 26 30 q-20 20 -46 10 q-30 20 -60 14z" fill="#4a4646" opacity="0.85"/>
  <path d="M0 130 H320 V150 H0Z" fill="#55585e"/>
  <path d="M0 140 H320" stroke="#f4d03f" stroke-width="2" stroke-dasharray="14 10"/>
  <!-- bus and emergency vehicle -->
  <rect x="236" y="112" width="58" height="20" rx="3" fill="#2c6cb0"/>
  <rect x="240" y="116" width="50" height="7" fill="#bfe0f5"/>
  <circle cx="248" cy="133" r="4" fill="#111"/><circle cx="282" cy="133" r="4" fill="#111"/>
  <rect x="24" y="116" width="44" height="16" rx="2" fill="${C.red}"/>
  <rect x="58" y="110" width="10" height="6" fill="#ffd34d"/>
  <circle cx="34" cy="133" r="4" fill="#111"/><circle cx="60" cy="133" r="4" fill="#111"/>
  `);
}

// 5. F-16 trailing smoke, pilot under a parachute, drone boat below.
function jet() {
  return g(`
  <rect width="320" height="150" fill="${C.paleSky}"/>
  <rect y="104" width="320" height="46" fill="${C.sea}"/>
  <path d="M0 116 q20 -4 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" stroke="#bfe0f5" fill="none" opacity="0.7"/>
  <path d="M20 20 Q80 30 118 58" stroke="${C.smoke}" stroke-width="7" fill="none" opacity="0.6" stroke-linecap="round"/>
  <g transform="translate(130 64) rotate(32)">
    <path d="M-20 0 L22 -2 L28 0 L22 2Z" fill="#5b6672"/>
    <path d="M-4 0 L-14 -14 L-8 -14 L6 0Z M-4 0 L-14 14 L-8 14 L6 0Z" fill="#6c7782"/>
    <path d="M-20 0 L-26 -8 L-22 -8 L-16 0Z" fill="#5b6672"/>
    <circle cx="-24" cy="0" r="4" fill="${C.fire}"/>
  </g>
  <!-- parachute -->
  <path d="M206 30 a24 14 0 0 1 48 0z" fill="#f2f2f2" stroke="#e05a2b" stroke-width="2"/>
  <path d="M206 30 L230 62 M254 30 L230 62 M230 16 L230 62" stroke="#555" stroke-width="0.8"/>
  <circle cx="230" cy="64" r="3" fill="#3b4a3b"/><rect x="228" y="66" width="4" height="7" fill="#3b4a3b"/>
  <!-- drone boat -->
  <path d="M196 108 h70 l-8 9 h-56z" fill="#33393f"/>
  <rect x="222" y="100" width="18" height="8" fill="#4b545c"/>
  <path d="M231 100 v-8" stroke="#33393f" stroke-width="2"/>
  <path d="M196 117 q-20 2 -36 -1" stroke="#fff" stroke-width="2" fill="none"/>
  `);
}

// 6. A lectern under a forum banner with the Doha skyline behind.
function forum() {
  return g(`
  <rect width="320" height="150" fill="#2b3a5a"/>
  <path d="M0 100 h22 v-30 h12 v30 h10 v-48 l8 -10 l8 10 v48 h14 v-36 h16 v36 h12 v-22 h10 v22 h10 v-60 q8 -14 16 0 v60 h12 v-28 h14 v28 h12 v-40 h12 v40 h22 v-18 h12 v18 h20 v-32 h10 v32 h50 V150 H0Z" fill="#41557e"/>
  <rect x="40" y="16" width="240" height="26" fill="#8a1538"/>
  <text x="160" y="35" font-family="Georgia, serif" font-size="16" font-weight="700" fill="#fff" text-anchor="middle" letter-spacing="2">DOHA FORUM</text>
  <rect y="112" width="320" height="38" fill="#1a2238"/>
  <path d="M136 150 L142 92 H178 L184 150Z" fill="#c7b37a"/>
  <rect x="138" y="86" width="44" height="8" fill="#a8935a"/>
  <path d="M152 86 q-2 -14 4 -18 M168 86 q2 -14 -4 -18" stroke="#222" stroke-width="2" fill="none"/>
  <circle cx="156" cy="67" r="2.5" fill="#222"/><circle cx="164" cy="67" r="2.5" fill="#222"/>
  <circle cx="160" cy="58" r="10" fill="#7a5a44"/>
  <path d="M144 84 q16 -20 32 0z" fill="#22303f"/>
  <circle cx="60" cy="120" r="10" fill="#26324d"/><circle cx="260" cy="120" r="10" fill="#26324d"/>
  <circle cx="90" cy="124" r="10" fill="#26324d"/><circle cx="230" cy="124" r="10" fill="#26324d"/>
  `);
}

// 7. Fort gate with scales of justice (no depiction of the execution).
function justice() {
  return g(`
  <rect width="320" height="150" fill="#e9dcc3"/>
  <circle cx="250" cy="40" r="22" fill="#f2b256" opacity="0.8"/>
  <rect y="118" width="320" height="32" fill="#b4a17f"/>
  <rect x="70" y="60" width="180" height="58" fill="#a39a8a"/>
  <rect x="70" y="52" width="180" height="10" fill="#8e8576"/>
  <rect x="140" y="80" width="40" height="38" fill="#4c4a46"/>
  <text x="160" y="74" font-family="Arial, sans-serif" font-size="10" font-weight="700" fill="#2c2a26" text-anchor="middle" letter-spacing="1.5">FORT HOOD</text>
  <rect x="58" y="44" width="16" height="74" fill="#8e8576"/><rect x="246" y="44" width="16" height="74" fill="#8e8576"/>
  <!-- scales -->
  <g transform="translate(160 18)">
    <path d="M0 0 V34" stroke="${C.ink}" stroke-width="2.5"/>
    <path d="M-30 6 H30" stroke="${C.ink}" stroke-width="2.5"/>
    <path d="M-30 6 L-38 22 H-22Z M30 6 L22 22 H38Z" fill="none" stroke="${C.ink}" stroke-width="1.5"/>
    <path d="M-40 22 a10 4 0 0 0 20 0z M20 22 a10 4 0 0 0 20 0z" fill="${C.ink}"/>
  </g>
  <rect x="20" y="96" width="4" height="22" fill="#555"/><path d="M24 96 h20 v12 h-20z" fill="#3c3b6e"/>
  <path d="M24 99 h20 M24 102 h20 M24 105 h20" stroke="#b22234" stroke-width="1.4"/>
  `);
}

// 8. A chip under a spotlight surrounded by question marks.
function chip() {
  let pins = "";
  for (let i = 0; i < 7; i++) {
    const p = 118 + i * 14;
    pins += `<rect x="${p}" y="22" width="4" height="12" fill="#c9a43a"/><rect x="${p}" y="116" width="4" height="12" fill="#c9a43a"/>`;
    const q = 42 + i * 11;
    pins += `<rect x="100" y="${q}" width="12" height="4" fill="#c9a43a"/><rect x="208" y="${q}" width="12" height="4" fill="#c9a43a"/>`;
  }
  return g(`
  <rect width="320" height="150" fill="#16251c"/>
  <path d="M0 20 H60 V60 H90 M320 30 H260 V70 H230 M0 120 H70 V96 H100 M320 124 H250 V100 H220" stroke="#2f5a3c" stroke-width="3" fill="none"/>
  ${pins}
  <rect x="112" y="34" width="96" height="82" rx="6" fill="#2a2f35"/>
  <rect x="124" y="46" width="72" height="58" rx="3" fill="#76b900"/>
  <text x="160" y="82" font-family="Arial, sans-serif" font-size="18" font-weight="700" fill="#16251c" text-anchor="middle">GPU</text>
  <text x="56" y="92" font-family="Georgia, serif" font-size="40" font-weight="700" fill="#e8e1c9" opacity="0.85">?</text>
  <text x="250" y="62" font-family="Georgia, serif" font-size="32" font-weight="700" fill="#e8e1c9" opacity="0.7">?</text>
  <text x="268" y="128" font-family="Georgia, serif" font-size="24" font-weight="700" fill="#e8e1c9" opacity="0.6">?</text>
  <text x="26" y="44" font-family="Georgia, serif" font-size="22" font-weight="700" fill="#e8e1c9" opacity="0.6">?</text>
  `);
}

// 9. Brazil's Supreme Federal Court: flat roof on curved columns.
function court() {
  let cols = "";
  for (let i = 0; i < 7; i++) {
    const x = 74 + i * 28;
    cols += `<path d="M${x} 112 q-8 -26 0 -52 q8 26 0 52z" fill="#f4f1ea" stroke="#c9c2b4"/>`;
  }
  return g(`
  <rect width="320" height="150" fill="#9ec9e8"/>
  <circle cx="60" cy="34" r="14" fill="#fff4c2"/>
  <rect y="112" width="320" height="38" fill="#7aa35a"/>
  <rect y="120" width="320" height="30" fill="#9fb8c4"/>
  <rect x="64" y="56" width="192" height="8" fill="#f4f1ea"/>
  <rect x="90" y="66" width="140" height="44" fill="#3a5a78" opacity="0.8"/>
  ${cols}
  <rect x="60" y="110" width="200" height="4" fill="#e1dcd1"/>
  <!-- flag -->
  <rect x="270" y="50" width="3" height="62" fill="#555"/>
  <rect x="273" y="50" width="30" height="20" fill="#229e45"/>
  <path d="M288 52 L301 60 L288 68 L275 60Z" fill="#f8e509"/>
  <circle cx="288" cy="60" r="4.5" fill="#2b49a3"/>
  `);
}

// 10. Burnt-out village huts and smoke on a savanna.
function village() {
  const hut = (x, burnt) => `
    <rect x="${x}" y="92" width="34" height="26" fill="${burnt ? "#5a4a3e" : "#c08a5a"}"/>
    <path d="M${x - 6} 94 L${x + 17} ${burnt ? 80 : 70} L${x + 40} 94Z" fill="${burnt ? "#2d2622" : "#d9b66a"}"/>
    <rect x="${x + 13}" y="102" width="9" height="16" fill="#2b211b"/>`;
  return g(`
  <rect width="320" height="150" fill="#f0c38a"/>
  <rect y="104" width="320" height="46" fill="#c9a161"/>
  <circle cx="270" cy="36" r="14" fill="#f6873c" opacity="0.8"/>
  ${hut(40, true)}${hut(110, false)}${hut(180, true)}${hut(250, false)}
  <path d="M52 86 q-16 -18 2 -36 q-4 -18 14 -24 q14 10 4 26 q14 14 -4 34z" fill="#4e4743" opacity="0.8"/>
  <path d="M192 86 q-14 -16 2 -32 q-2 -16 12 -20 q12 8 4 22 q12 14 -4 30z" fill="#4e4743" opacity="0.75"/>
  <path d="M10 118 q6 -18 12 0 M300 118 q6 -18 12 0" stroke="#5e7a3a" stroke-width="3" fill="none"/>
  <circle cx="16" cy="96" r="12" fill="#6f8c43"/><circle cx="306" cy="96" r="12" fill="#6f8c43"/>
  `);
}

// 11. An F1 car on track, pole-position board and chequered flag.
function f1() {
  let chk = "";
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) {
    if ((r + c) % 2 === 0) chk += `<rect x="${236 + c * 8}" y="${52 + r * 8}" width="8" height="8" fill="#111"/>`;
  }
  return g(`
  <rect width="320" height="150" fill="#2a2140"/>
  <path d="M0 60 Q160 40 320 64 V150 H0Z" fill="#3e3460"/>
  <rect y="96" width="320" height="54" fill="#4a4a52"/>
  <path d="M0 98 H320" stroke="#fff" stroke-width="2"/>
  <path d="M0 146 H320" stroke="#e33" stroke-width="4" stroke-dasharray="12 12"/>
  <rect x="236" y="52" width="48" height="32" fill="#fff"/>${chk}
  <rect x="232" y="50" width="3" height="48" fill="#ccc"/>
  <!-- car -->
  <g transform="translate(60 104)">
    <path d="M0 22 L14 12 H70 L96 16 L132 18 L136 24 H0Z" fill="#1e3a8a"/>
    <path d="M60 12 l8 -8 h12 l4 8z" fill="#c8102e"/>
    <rect x="128" y="10" width="10" height="12" fill="#1e3a8a"/>
    <rect x="-4" y="8" width="8" height="16" fill="#1e3a8a"/>
    <path d="M14 18 H120" stroke="#f9c80e" stroke-width="2"/>
    <circle cx="26" cy="26" r="10" fill="#111"/><circle cx="110" cy="26" r="10" fill="#111"/>
    <circle cx="26" cy="26" r="4" fill="#555"/><circle cx="110" cy="26" r="4" fill="#555"/>
  </g>
  <rect x="40" y="54" width="96" height="34" rx="3" fill="#111"/>
  <text x="88" y="77" font-family="Arial, sans-serif" font-size="15" font-weight="700" fill="#ffd400" text-anchor="middle">P1 HADJAR</text>
  `);
}

const ART = { dam, mine, ballot, tunnel, jet, forum, justice, chip, court, village, f1 };

export function drawing(name) {
  const fn = ART[name];
  if (!fn) throw new Error(`no drawing called ${name}`);
  return fn();
}
