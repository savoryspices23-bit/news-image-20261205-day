// Lays out the day's stories as one 1024×1024 page: build/page.html.
// Run: node src/build.mjs, then node src/render.mjs to make entry.png.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { DAY, STATS, LEADS, CARDS, MORE, LEFT_OUT } from "./stories.mjs";
import { drawing } from "./art.mjs";
import { worldMap } from "./map.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const TAGS = {
  confirmed: { label: "Confirmed", cls: "t-ok" },
  reported: { label: "Reported", cls: "t-rep" },
  claim: { label: "Claim", cls: "t-claim" },
  today: { label: "Today", cls: "t-today" },
};

// Lead pictures show the whole drawing; card pictures are a wide strip,
// so each drawing names the top of the 320×83 window that holds its subject.
const FOCUS = { tunnel: 36, jet: 18, forum: 12, justice: 14, chip: 28, court: 26, village: 30, f1: 48 };
const art = (name, strip = false) => {
  const box = strip ? `0 ${FOCUS[name] ?? 28} 320 83` : "0 0 320 150";
  return `<svg class="art" viewBox="${box}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${drawing(name)}</svg>`;
};

function lead(s) {
  const t = TAGS[s.tag];
  return `<article class="lead">
    <div class="pic">${art(s.art)}<span class="num">${s.n}</span><span class="badge">${esc(s.badge)}</span></div>
    <div class="txt">
      <div class="region">${esc(s.region)}</div>
      <h2>${esc(s.head)}</h2>
      <p>${esc(s.body)}</p>
      <p class="why"><b>Why it matters</b> ${esc(s.why)}</p>
      <div class="foot"><span class="src">${esc(s.src)}</span><span class="tag ${t.cls}">${t.label}</span></div>
    </div>
  </article>`;
}

function card(s) {
  const t = TAGS[s.tag];
  return `<article class="card">
    <div class="pic">${art(s.art, true)}<span class="num">${s.n}</span><span class="badge">${esc(s.badge)}</span></div>
    <div class="txt">
      <div class="region">${esc(s.region)}</div>
      <h3>${esc(s.head)}</h3>
      <p>${esc(s.body)}</p>
      <div class="foot"><span class="src">${esc(s.src)}</span><span class="tag ${t.cls}">${t.label}</span></div>
    </div>
  </article>`;
}

const firstMore = LEADS.length + CARDS.length + 1;
const moreItems = MORE.map(
  (m, i) =>
    `<li><span class="mn">${firstMore + i}</span><b>${esc(m.place)}</b> ${esc(m.text)}<span class="ms">${esc(m.src)}</span></li>`
).join("");

const pins = [
  ...LEADS.map((s) => ({ n: s.n, lat: s.lat, lon: s.lon, lead: true })),
  ...CARDS.map((s) => ({ n: s.n, lat: s.lat, lon: s.lon })),
];

const storyCount = LEADS.length + CARDS.length + MORE.length;

const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 1024px; height: 1024px; overflow: hidden; }
  body { background: #f4efe4; color: #1d2433; font-family: "Segoe UI", Arial, sans-serif; }
  .serif { font-family: Georgia, "Times New Roman", serif; }

  header { height: 112px; background: #1f2a44; color: #fff; padding: 9px 16px 0; position: relative; }
  header .kicker { font-size: 12px; font-weight: 700; letter-spacing: 2.4px; color: #f2b84b; text-transform: uppercase; }
  header h1 { font-family: Georgia, serif; font-size: 50px; line-height: 54px; font-weight: 700; letter-spacing: -0.5px; }
  header .meta { position: absolute; right: 16px; top: 11px; text-align: right; font-size: 11.5px; line-height: 16px; font-weight: 700; letter-spacing: 1.2px; text-transform: uppercase; color: #dfe6f2; }
  header .meta b { color: #f2b84b; }
  header .dek { font-size: 13.5px; color: #e6ebf4; margin-top: 2px; }
  header .dek b { color: #fff; }
  .rule { height: 4px; background: linear-gradient(90deg, #c8352f 0 33%, #f2b84b 33% 66%, #2f6d93 66%); }

  .stats { display: grid; grid-template-columns: 112px repeat(6, 1fr); height: 50px; border-bottom: 1px solid #d6cdb9; background: #fbf8f1; }
  .stats .lab { background: #efe5cf; color: #8b2a22; font-size: 10.5px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; padding: 9px 10px; line-height: 15px; }
  .stats .st { padding: 5px 9px 0; border-left: 1px solid #e2d9c6; }
  .stats .st b { display: block; font-family: Georgia, serif; font-size: 21px; line-height: 23px; color: #1f2a44; }
  .stats .st span { display: block; font-size: 10px; line-height: 12px; color: #4a5263; }

  main { padding: 6px 10px 0; }
  .leads { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; height: 296px; }
  .grid { display: grid; grid-template-columns: repeat(4, 1fr); grid-auto-rows: 177px; gap: 8px; margin-top: 7px; }
  article { background: #fff; border: 1px solid #ddd3bf; border-radius: 6px; overflow: hidden; display: flex; flex-direction: column; box-shadow: 0 1px 2px rgba(40,30,10,0.08); }
  .pic { position: relative; }
  .lead .pic { height: 118px; }
  .card .pic { height: 64px; flex: none; }
  .art { display: block; width: 100%; height: 100%; }
  .num { position: absolute; left: 7px; top: 7px; width: 22px; height: 22px; border-radius: 50%; background: #c8352f; color: #fff; font-size: 12px; font-weight: 800; text-align: center; line-height: 20px; border: 1.5px solid #fff; }
  .card .num { width: 19px; height: 19px; font-size: 10.5px; line-height: 17px; left: 5px; top: 5px; background: #1f2a44; }
  .badge { position: absolute; right: 0; bottom: 0; background: #c8352f; color: #fff; font-size: 11px; font-weight: 800; letter-spacing: 0.6px; text-transform: uppercase; padding: 3px 8px; border-top-left-radius: 5px; }
  .card .badge { font-size: 9.5px; padding: 2px 6px; }
  .txt { padding: 6px 10px 6px; display: flex; flex-direction: column; flex: 1; }
  .card .txt { padding: 4px 8px 5px; overflow: hidden; }
  .region { font-size: 10px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; color: #b0322b; }
  .card .region { font-size: 9px; }
  h2 { font-family: Georgia, serif; font-size: 20.5px; line-height: 23px; margin: 2px 0 4px; color: #141a26; }
  h3 { font-family: Georgia, serif; font-size: 14.5px; line-height: 16.5px; margin: 1px 0 3px; color: #141a26; }
  .lead p { font-size: 12px; line-height: 15.5px; color: #333b4a; }
  .card p { font-size: 10.6px; line-height: 13px; color: #3a4252; }
  .lead p.why { margin-top: 5px; background: #fbf1e3; border-left: 3px solid #c8352f; padding: 3px 6px; font-size: 11px; line-height: 14px; }
  .why b { color: #b0322b; text-transform: uppercase; font-size: 9.5px; letter-spacing: 0.6px; margin-right: 3px; }
  .foot { margin-top: auto; display: flex; justify-content: space-between; align-items: center; padding-top: 3px; }
  .src { font-size: 9.5px; color: #6a7080; font-weight: 600; letter-spacing: 0.3px; }
  .card .src { font-size: 8.6px; }
  .tag { font-size: 8.6px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.6px; padding: 2px 6px; border-radius: 3px; color: #fff; }
  .t-ok { background: #2e7d4f; } .t-rep { background: #b7791f; } .t-claim { background: #8b2a22; } .t-today { background: #5b3fa0; }

  .bottom { display: grid; grid-template-columns: 318px 1fr; gap: 8px; margin-top: 7px; height: 146px; }
  .panel { background: #fff; border: 1px solid #ddd3bf; border-radius: 6px; padding: 6px 9px; overflow: hidden; }
  .panel h4 { font-size: 10.5px; font-weight: 800; letter-spacing: 1.2px; text-transform: uppercase; color: #1f2a44; border-bottom: 2px solid #c8352f; padding-bottom: 3px; margin-bottom: 5px; display: flex; justify-content: space-between; }
  .panel h4 span { color: #8a8f9c; font-weight: 700; }
  .map svg { display: block; border-radius: 3px; }
  .map .cap { font-size: 9px; color: #5c6372; margin-top: 3px; }
  .more ul { list-style: none; columns: 2; column-gap: 16px; }
  .more li { font-size: 10.6px; line-height: 13px; padding: 2px 0; break-inside: avoid; border-bottom: 1px dotted #e1d8c5; display: flex; gap: 5px; align-items: baseline; white-space: nowrap; overflow: hidden; }
  .more li b { color: #1f2a44; white-space: nowrap; }
  .more .mn { color: #b0322b; font-weight: 800; min-width: 15px; }
  .more .ms { margin-left: auto; color: #8a8f9c; font-size: 8.8px; white-space: nowrap; padding-left: 4px; }

  footer { position: absolute; left: 0; right: 0; bottom: 0; height: 30px; background: #1f2a44; color: #dfe6f2; font-size: 10px; padding: 3px 12px; line-height: 12px; }
  footer b { color: #f2b84b; letter-spacing: 0.8px; }
  footer .legend { color: #aab4c7; }
</style></head>
<body>
<header>
  <div class="kicker">The world in one day</div>
  <div class="meta"><b>${storyCount} stories · 6 continents</b><br>Every story dated ${DAY.short}<br>Times UTC unless noted</div>
  <h1>${DAY.weekday} ${DAY.date}</h1>
  <div class="dek"><b>Missiles hit Kyiv and the Kaniv dam</b> · Hostages at Pakistan's Reko Diq mine · Gambia votes by marble · MI6: 600,000+ Russian troops killed</div>
</header>
<div class="rule"></div>
<section class="stats">
  <div class="lab">${DAY.weekday}<br>in numbers</div>
  ${STATS.map((s) => `<div class="st"><b>${esc(s.big)}</b><span>${esc(s.small)}</span></div>`).join("")}
</section>
<main>
  <section class="leads">${LEADS.map(lead).join("")}</section>
  <section class="grid">${CARDS.map(card).join("")}</section>
  <section class="bottom">
    <div class="panel map"><h4>Where it happened <span>pins 1–${LEADS.length + CARDS.length}</span></h4>${worldMap(pins, 298, 120)}<div class="cap">Red pins: lead stories · Asia 2 · Middle East 3 · Americas 3 · Africa 2 · Europe 1</div></div>
    <div class="panel more"><h4>Also on ${DAY.weekday} ${DAY.date.replace(" 2026", "")} <span>${MORE.length} more</span></h4><ul>${moreItems}</ul></div>
  </section>
</main>
<footer>
  <div><b>LEFT OUT · NOT 5 DEC:</b> ${LEFT_OUT.map(esc).join(" · ")}</div>
  <div class="legend">Every story happened or was first reported on ${DAY.weekday} ${DAY.date} (any time zone) · Confirmed: 2+ outlets · Reported: one outlet · Claim: one side, unverified · Today: scheduled for 5 Dec · Drawn illustrations, not photos</div>
</footer>
</body></html>`;

mkdirSync(join(root, "build"), { recursive: true });
writeFileSync(join(root, "build", "page.html"), html);
console.log(`wrote build/page.html with ${storyCount} stories`);
