// Screenshots build/page.html at 1024×1024 with headless Chrome into
// entry.png, then checks the size limits the contest sets.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const page = resolve(root, "build", "page.html");
const out = resolve(root, "entry.png");

const candidates = [
  process.env.CHROME,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);
const chrome = candidates.find((p) => existsSync(p));
if (!chrome) throw new Error("no Chrome found; set CHROME to its path");

execFileSync(chrome, [
  "--headless=new",
  "--disable-gpu",
  "--hide-scrollbars",
  "--force-device-scale-factor=1",
  "--window-size=1024,1024",
  "--default-background-color=00000000",
  `--screenshot=${out}`,
  pathToFileURL(page).href,
], { stdio: "inherit" });

const buf = readFileSync(out);
const w = buf.readUInt32BE(16);
const h = buf.readUInt32BE(20);
const bytes = statSync(out).size;
console.log(`entry.png ${w}x${h}, ${bytes} bytes`);
if (w > 1024 || h > 1024) throw new Error("image is larger than 1024x1024");
if (bytes > 1048576) throw new Error("image is over 1 MiB");
