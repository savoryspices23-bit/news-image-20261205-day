// A small world map with numbered pins. Coast outlines are coarse
// hand-placed [lon, lat] rings, enough to read the continents at a glance.

const LAND = [
  // North America
  [[-168,66],[-156,71],[-120,70],[-95,72],[-80,73],[-62,60],[-55,50],[-66,45],[-75,38],[-80,32],[-81,25],[-90,30],[-97,26],[-97,20],[-88,16],[-83,10],[-78,8],[-85,12],[-92,15],[-105,20],[-112,30],[-117,33],[-124,40],[-124,48],[-135,58],[-150,60],[-165,62]],
  // Greenland
  [[-50,60],[-40,65],[-20,72],[-20,80],[-50,82],[-70,78],[-55,70]],
  // South America
  [[-78,8],[-60,10],[-50,0],[-35,-6],[-39,-14],[-48,-26],[-58,-36],[-65,-42],[-68,-52],[-72,-50],[-74,-40],[-71,-18],[-81,-5],[-80,2]],
  // Europe
  [[-10,36],[-9,43],[-2,44],[-5,48],[2,51],[8,54],[10,58],[5,62],[15,69],[28,71],[40,67],[45,55],[40,48],[30,45],[28,41],[22,40],[18,40],[12,44],[8,44],[3,42]],
  // Britain and Ireland
  [[-5,50],[1,51],[-2,56],[-5,58],[-6,54]],
  [[-10,52],[-6,52],[-6,55],[-10,54]],
  // Africa
  [[-17,15],[-17,21],[-10,30],[-6,36],[10,37],[20,32],[32,31],[34,28],[43,12],[51,12],[42,-2],[40,-15],[33,-25],[26,-34],[18,-34],[12,-18],[13,-5],[8,4],[-8,5],[-15,10]],
  // Madagascar
  [[44,-25],[47,-25],[50,-15],[49,-12],[44,-17]],
  // Asia
  [[28,41],[36,36],[35,31],[43,12],[52,16],[58,22],[62,25],[67,24],[72,20],[77,8],[80,15],[88,22],[92,22],[98,16],[100,13],[104,2],[106,10],[108,16],[109,22],[117,24],[122,30],[121,37],[126,40],[130,43],[140,50],[143,59],[160,62],[178,66],[178,70],[140,73],[110,77],[80,73],[68,70],[60,68],[45,55],[40,48],[30,45]],
  // Japan
  [[130,31],[136,34],[141,38],[142,44],[140,42],[135,35]],
  // Maritime Southeast Asia
  [[95,5],[105,-6],[115,-8],[120,-9],[125,-8],[140,-3],[150,-6],[140,-8],[118,-4],[110,-2],[103,-1]],
  // Australia
  [[114,-22],[122,-18],[130,-12],[137,-12],[142,-11],[146,-19],[153,-26],[151,-34],[145,-39],[138,-35],[132,-32],[124,-34],[115,-34]],
];

const BOX = { lonMin: -170, lonMax: 180, latMax: 76, latMin: -48 };

export function worldMap(pins, width, height) {
  const sx = width / (BOX.lonMax - BOX.lonMin);
  const sy = height / (BOX.latMax - BOX.latMin);
  const px = (lon) => ((lon - BOX.lonMin) * sx).toFixed(1);
  const py = (lat) => ((BOX.latMax - lat) * sy).toFixed(1);

  const land = LAND.map(
    (ring) => `<path d="M${ring.map(([lo, la]) => `${px(lo)} ${py(la)}`).join(" L")}Z"/>`
  ).join("");

  // Spread pins that would overlap, keeping the order stable.
  const placed = [];
  for (const p of pins) {
    let x = Number(px(p.lon));
    let y = Number(py(p.lat));
    for (let tries = 0; tries < 8; tries++) {
      const hit = placed.find((q) => Math.hypot(q.x - x, q.y - y) < 13);
      if (!hit) break;
      x += 9; y -= 6;
    }
    placed.push({ x, y, n: p.n, lead: p.lead });
  }

  const marks = placed
    .map(
      (p) => `<g transform="translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})">
        <circle r="${p.lead ? 7.5 : 6.5}" fill="${p.lead ? "#c8352f" : "#1f2a44"}" stroke="#fff" stroke-width="1.4"/>
        <text y="3" text-anchor="middle" font-size="${p.lead ? 9 : 8}" font-weight="700" fill="#fff" font-family="Arial, sans-serif">${p.n}</text>
      </g>`
    )
    .join("");

  return `<svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${width}" height="${height}" fill="#dbe7ee"/>
    <g fill="#c9bfa6" stroke="#aea38a" stroke-width="0.6">${land}</g>
    <path d="M0 ${py(0)} H${width}" stroke="#9fb6c4" stroke-dasharray="3 3" stroke-width="0.7"/>
    ${marks}
  </svg>`;
}
