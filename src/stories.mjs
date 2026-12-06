// The stories of Saturday 5 December 2026, each one that happened or was
// first reported that day. Every story names the outlets it was checked
// against. `art` picks the drawing in art.mjs; lat/lon place its map pin.

export const DAY = {
  weekday: "Saturday",
  date: "5 December 2026",
  short: "Sat 5 Dec 2026",
};

export const STATS = [
  { big: "12+", small: "killed across Ukraine in Russian strikes" },
  { big: "26", small: "dead in Fujian highway tunnel fire" },
  { big: "19 of 23", small: "hostages freed at Pakistan's Reko Diq mine" },
  { big: "600,000+", small: "Russian troops killed in Ukraine, says MI6" },
  { big: "1.15m", small: "Gambians registered to vote by marble" },
  { big: "1961", small: "last US military execution before Fort Hood" },
];

// Three lead stories, drawn large.
export const LEADS = [
  {
    n: 1,
    art: "dam",
    region: "Ukraine · War",
    badge: "12+ killed · dam road shut",
    head: "Russian barrage hits Kyiv and the Kaniv dam",
    body:
      "Zelensky says 25 cruise missiles (all downed) and 123 drones flew overnight; ballistic missiles struck Kyiv and Kaniv. Traffic over the Dnipro dam is halted after structural damage.",
    why: "Kyiv calls the hydro-plant strike terrorism and says it lacks interceptors for ballistic missiles.",
    src: "Reuters · Al Jazeera · RTÉ",
    tag: "confirmed",
    lat: 49.75, lon: 31.47,
  },
  {
    n: 2,
    art: "mine",
    region: "Pakistan · Balochistan",
    badge: "9 dead · 19 hostages freed",
    head: "Militants storm Barrick's Reko Diq mine camp",
    body:
      "Separatist fighters stormed the copper-gold project in Chagai and took 23 hostages. Commandos freed 19 on Saturday; nine are dead, an Australian and two South Africans among them.",
    why: "Separatists claimed the raid; Pakistan blames India, which denies any role.",
    src: "Reuters · Express Tribune · APP",
    tag: "confirmed",
    lat: 29.0, lon: 62.0,
  },
  {
    n: 3,
    art: "ballot",
    region: "The Gambia · Election",
    badge: "Polls closed · results Sunday",
    head: "Gambians vote by marble as Barrow seeks a third term",
    body:
      "Voters drop a marble into their candidate's drum. President Adama Barrow faces six rivals led by Ousainou Darboe; early reports suggest a high turnout.",
    why: "No run-off and no term limit: the most votes wins, and results are due Sunday.",
    src: "Al Jazeera · AP · France 24",
    tag: "confirmed",
    lat: 13.45, lon: -16.58,
  },
];

// Eight smaller drawn stories.
export const CARDS = [
  {
    n: 4,
    art: "tunnel",
    region: "China · Fujian",
    badge: "26 dead",
    head: "Tunnel truck fire kills 26",
    body: "A burning trailer trapped a bus in the Jikeng tunnel late Friday; the toll rose to 26 and the driver is detained.",
    src: "CCTV · SCMP · RTÉ",
    tag: "confirmed",
    lat: 26.5, lon: 118.2,
  },
  {
    n: 5,
    art: "jet",
    region: "Gulf · US–Iran war",
    badge: "Pilot safe",
    head: "Drone boat rescues downed F-16 pilot",
    body: "The jet went down near Hormuz; CENTCOM is investigating. Iran says another US F-16 shot it down.",
    src: "NBC · Al Jazeera · Stars and Stripes",
    tag: "claim",
    lat: 26.4, lon: 56.6,
  },
  {
    n: 6,
    art: "forum",
    region: "Qatar · Diplomacy",
    badge: "Opens today",
    head: "MI6: Russia has lost 600,000+ troops",
    body: "At the Doha Forum, MI6 chief Blaise Metreweli also urges leaders to 'act now' on AI; Iran's Araghchi says US war aims failed.",
    src: "AP · Al Jazeera",
    tag: "confirmed",
    lat: 25.29, lon: 51.53,
  },
  {
    n: 7,
    art: "justice",
    region: "USA · Justice",
    badge: "Executed",
    head: "Fort Hood gunman shot by firing squad",
    body: "Nidal Hasan was executed at Fort Hood with 55 victims and relatives watching: the first US military execution since 1961.",
    src: "NBC · CNBC · Al Jazeera",
    tag: "confirmed",
    lat: 31.13, lon: -97.78,
  },
  {
    n: 8,
    art: "chip",
    region: "USA · Tech",
    badge: "'I don't know' ×122",
    head: "Nvidia's Huang testimony made public",
    body: "Congress released the transcript of his closed-door chip-smuggling testimony: 138 times 'I do not recall'.",
    src: "Al Jazeera · RTÉ",
    tag: "confirmed",
    lat: 38.9, lon: -77.0,
  },
  {
    n: 9,
    art: "court",
    region: "Brazil · Courts",
    badge: "27-year term",
    head: "Court weighs cutting Bolsonaro's sentence",
    body: "Brazil's Supreme Court is reviewing a law that could sharply reduce the ex-president's coup-plot prison term.",
    src: "Al Jazeera",
    tag: "confirmed",
    lat: -15.8, lon: -47.9,
  },
  {
    n: 10,
    art: "village",
    region: "Nigeria · Plateau",
    badge: "30+ feared dead",
    head: "Renewed violence in Plateau State",
    body: "More than 30 people feared killed and hundreds of houses destroyed in central Nigeria, sources said Saturday.",
    src: "Xinhua",
    tag: "reported",
    lat: 9.2, lon: 9.5,
  },
  {
    n: 11,
    art: "f1",
    region: "F1 · Abu Dhabi",
    badge: "Maiden pole",
    head: "Hadjar on pole for the season finale",
    body: "Red Bull's Isack Hadjar beat Antonelli by 0.117s; Russell 3rd, Verstappen 4th at Yas Marina.",
    src: "Formula1.com · Sky Sports",
    tag: "confirmed",
    lat: 24.47, lon: 54.6,
  },
];

// Short items, one line each.
export const MORE = [
  { place: "Zaporizhzhia", text: "strike kills 4; glide bomb kills 2 more", src: "Reuters" },
  { place: "Saudi Arabia", text: "Houthi missile hits Farasan port pier", src: "Al Jazeera" },
  { place: "Yemen", text: "Saudi-led coalition bombs Sanaa; 12 hurt", src: "Al Jazeera" },
  { place: "Odisha, India", text: "toxic-liquor deaths reach 37; probe ordered", src: "UNI" },
  { place: "India", text: "13 states meet to ratify seat-delimitation bill", src: "Outlook" },
  { place: "Doha", text: "~6,750 delegates from 126 countries", src: "Euronews" },
  { place: "Texas, US", text: "ICE officer shoots, badly hurts man", src: "RTÉ" },
  { place: "Derry, UK", text: "pipe bomb explodes at a house; no one hurt", src: "RTÉ" },
  { place: "Dublin", text: "Ireland beat Poland 2-0, reach 2027 World Cup", src: "RTÉ" },
  { place: "Canberra", text: "Molonglo River Bridge opens to walkers", src: "ABC" },
  { place: "Chennai", text: "tiger escapes Vandalur zoo centre", src: "UNI" },
];

// Stories other daily summaries ran that we checked and found dated
// earlier, so they are left out of 5 December.
export const LEFT_OUT = [
  "US payrolls −6,000 (4 Dec)",
  "Bitcoin falls below $45,000 (4 Dec)",
  "Ethiopia charter vote (3 Dec)",
  "Israel kills six in south Syria (4 Dec)",
];
