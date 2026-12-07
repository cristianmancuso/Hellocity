// =============== Arte de Kenney (RPG Urban Pack, CC0 · www.kenney.nl) ===============
const KEN = new Image();
KEN.src = "assets/kenney/urban.png";
const KCOLS = 27;
function kt(ctx, i, X, Y) { ctx.drawImage(KEN, (i % KCOLS) * 16, Math.floor(i / KCOLS) * 16, 16, 16, X, Y, 16, 16); }
const K = { grass: 28, side: 36, road: 406, lot: 117 };

function paintCityTileK(ctx, ch, x, y) {
  const X = x * TS, Y = y * TS;
  const roadBase = () => kt(ctx, K.road, X, Y);
  switch (ch) {
    case "g": case "B": case "D": case "T": kt(ctx, K.grass, X, Y); break;
    case "f": kt(ctx, K.grass, X, Y); for (let i = 0; i < 3; i++) { const a = X + 2 + Math.floor(rnd(x, y, i) * 11), b = Y + 2 + Math.floor(rnd(x, y, i + 5) * 11); px(ctx, ["#ff6b97", "#ffcd75", "#f4f4f4"][i], a, b, 2, 2); px(ctx, "#2a8a6a", a, b + 2, 1, 2); } break;
    case "n": kt(ctx, K.grass, X, Y); kt(ctx, 223, X, Y); break;
    case "w": {
      const t = y === 26 ? 0 : y === 28 ? 2 : 1, l = x === 20 ? 0 : x === 24 ? 2 : 1;
      kt(ctx, [170, 197, 224][t] + l, X, Y); break;
    }
    case "r": case "x": roadBase(); break;
    case "h": roadBase(); px(ctx, "#d6d0b0", X + 3, Y + 15, 9, 2); break;
    case "v": roadBase(); px(ctx, "#d6d0b0", X + 15, Y + 3, 2, 9); break;
    case "z": roadBase(); for (let i = 1; i < 16; i += 4) px(ctx, "#c9c9d6", X + 2, Y + i, 12, 2); break;
    case "Z": roadBase(); for (let i = 1; i < 16; i += 4) px(ctx, "#c9c9d6", X + i, Y + 2, 2, 12); break;
    case "s": case "L": case "S": kt(ctx, K.side, X, Y); break;
    case "F": kt(ctx, K.grass, X, Y); kt(ctx, x === 13 || x === 42 ? 354 : 383, X, Y); break;
    case "Y": roadBase(); kt(ctx, 221, X, Y); break;
    case "c": kt(ctx, K.lot, X, Y); break;
    case "p": kt(ctx, K.lot, X, Y); kt(ctx, 251, X, Y); break;
  }
}
// árboles, faroles y carteles ocupan 2 baldosas de alto: se dibujan después del piso
function paintCityDecorK(ctx, ch, x, y) {
  const X = x * TS, Y = y * TS;
  if (ch === "T") { const big = rnd(x, y, 3) < 0.5; kt(ctx, big ? 259 : 260, X, Y); kt(ctx, big ? 232 : 233, X, Y - 16); }
  if (ch === "L") { kt(ctx, 189, X, Y); kt(ctx, 162, X, Y - 16); }
  if (ch === "S") { kt(ctx, 195, X, Y); kt(ctx, 168, X, Y - 16); }
}
function drawBuildingK(ctx, b) {
  const red = ["school", "apts", "h2", "coffee", "diner", "cityhall"].includes(b.id);
  const fac = red ? [[17, 18, 22], [71, 72, 76], [98, 99, 103]] : [[125, 126, 130], [179, 180, 184], [206, 207, 211]];
  const roof = ["bank", "super", "garage", "cityhall", "library"].includes(b.id) ? [[89, 90, 91], [116, 117, 118], [143, 144, 145]] : [[81, 82, 83], [108, 109, 110], [135, 136, 137]];
  const rr = b.h - 3;
  ctx.fillStyle = "rgba(0,0,0,.25)"; ctx.fillRect(b.x * TS + 4, b.y * TS + 6, b.w * TS, b.h * TS);
  for (let j = 0; j < b.h; j++) for (let i = 0; i < b.w; i++) {
    const X = (b.x + i) * TS, Y = (b.y + j) * TS, col = i === 0 ? 0 : i === b.w - 1 ? 2 : 1;
    if (j < rr) kt(ctx, roof[j === 0 ? 0 : j === rr - 1 ? 2 : 1][col], X, Y);
    else kt(ctx, fac[j - rr][col], X, Y);
  }
  // ventanas y puerta
  const fy = (b.y + rr + 1) * TS;
  for (let i = 1; i < b.w - 1; i++) {
    const X = (b.x + i) * TS;
    if (b.door && b.x + i === b.door[0]) { kt(ctx, b.glassDoor ? 285 : b.id === "school" || b.id === "cityhall" ? 284 : 283, X, fy + 16); continue; }
    if (i % 2 === 1 || b.w <= 4) kt(ctx, red ? 363 : 417, X, fy);
    if (i % 2 === 1 && !b.door) kt(ctx, red ? 363 : 417, X, fy + 16);
  }
  if (b.awning) for (let i = 0; i < b.w; i++) kt(ctx, i === 0 ? 328 : i === b.w - 1 ? 330 : 329, (b.x + i) * TS, (b.y + rr) * TS + 6);
  if (b.label) {
    const tw = textWidth(b.label) + 8, sx = b.x * TS + Math.floor((b.w * TS - tw) / 2), sy = (b.y + rr) * TS - 6;
    px(ctx, "#1a1c2c", sx, sy, tw, 11); px(ctx, "#f4f4f4", sx + 1, sy + 1, tw - 2, 9); px(ctx, "#3b5dc9", sx + 2, sy + 2, tw - 4, 7);
    drawText(ctx, b.label, sx + 4, sy + 3, "#ffffff");
  }
}
function drawGasStationK(ctx, g) { drawGasStation(ctx, g); }

// personajes: 6 tipos, cada uno 3 filas (quieto, paso 1, paso 2) y columnas [izq, abajo, arriba, der]
function kenneyChar(k) {
  const cut = (col, row, flip) => { const c = mk(16, 16), x = c.getContext("2d"); if (flip) { x.translate(16, 0); x.scale(-1, 1); } x.drawImage(KEN, col * 16, row * 16, 16, 16, 0, 0, 16, 16); return c; };
  const r0 = k * 3, frames = (col, flip) => [0, 1, 2].map((r) => cut(col, r0 + r, flip));
  return { down: frames(24), up: frames(25), side: frames(23, true), k: true };
}
const NPC_K = { teacher: 1, emma: 5, carlos: 2, lee: 4, lisa: 1, jake: 0, barista: 2, cashier: 5, mike: 3, rosa: 1, tourist: 5, mayor: 4 };
const SKIN_K = { classic: 0, red: 1, cap: 3, girl: 5, suit: 4, star: 2 };
NPCS.forEach((n) => { if (NPC_K[n.id] != null) n.look = { ...n.look, k: NPC_K[n.id] }; });
SKINS.forEach((s) => (s.look = { ...s.look, k: SKIN_K[s.id] }));

// ---------- Muebles de interiores (Roguelike Indoor pack, CC0 · Kenney) ----------
const KIN = new Image();
KIN.src = "assets/kenney/indoor.png";
function ki(ctx, i, X, Y) { ctx.drawImage(KIN, (i % 26) * 17, Math.floor(i / 26) * 17, 16, 16, X, Y, 16, 16); }
function paintRoomTileK(ctx, ch, x, y, room, grid) {
  const X = x * TS, Y = y * TS, row = grid[y];
  const furn = "tKqPm";
  if (!furn.includes(ch)) return paintRoomTile(ctx, ch, x, y, room, grid);
  paintRoomTile(ctx, ".", x, y, room, grid);
  // posición dentro de una fila de mostrador
  const L = row[x - 1] === "K" || row[x - 1] === "q", R = row[x + 1] === "K" || row[x + 1] === "q";
  if (ch === "t") { ki(ctx, 82, X, Y); ki(ctx, 104, X, Y + 9); }
  if (ch === "P") ki(ctx, (x + y) % 2 ? 16 : 17, X, Y);
  if (ch === "m") ki(ctx, 378, X, Y);
  if (ch === "q") ki(ctx, 320, X, Y);
  if (ch === "K") {
    if (room.door === "school") ki(ctx, !L ? 160 : !R ? 163 : 161, X, Y);
    else ki(ctx, room.door === "coffee" ? [313, 316, 317, 318][x % 4] : 313, X, Y);
  }
}
