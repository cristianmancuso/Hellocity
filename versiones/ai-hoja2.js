// =============== Arte generado (hoja2.webp) ===============
// Cada pieza: [x0, y0, x1, y1] en la hoja. El juego dibuja a doble resolución: 1 píxel de la hoja = 0.5 píxel del mundo.
const AI = new Image();
AI.src = "assets/ai/hoja2.webp";
const AB = {
  grass: [[14, 13, 42, 40], [64, 13, 92, 39], [14, 60, 42, 85], [64, 60, 92, 85]], flowers: [[112, 12, 142, 41], [164, 12, 193, 41], [164, 59, 193, 86]],
  side: [262, 12, 291, 40], road: [357, 9, 396, 21], lot: [1000, 30, 1080, 80],
  school: [[896, 102, 962, 213], [970, 104, 1039, 214]], bank: [[409, 202, 489, 279]], library: [[314, 100, 395, 197]],
  apts: [[508, 105, 569, 211]], h1: [[238, 100, 303, 197]], h2: [[578, 105, 639, 212]], h3: [[161, 100, 224, 197]],
  coffee: [[818, 102, 887, 214]], super: [[649, 105, 714, 277], [649, 105, 714, 277]], diner: [[722, 219, 809, 277]],
  garage: [[981, 222, 1059, 282]], cityhall: [[1047, 106, 1114, 214], [970, 104, 1039, 214]],
  trees: [[3, 286, 56, 382], [61, 286, 104, 380], [108, 289, 155, 380]], lamp: [268, 286, 294, 341], busstop: [432, 289, 565, 383],
  bench: [572, 293, 624, 330], fence: [608, 346, 667, 373], post: [674, 378, 684, 404], barrier: [860, 368, 916, 403],
  pond: [794, 5, 886, 93], gas: [927, 289, 1031, 391], gassign: [1038, 300, 1081, 394], keys: [1088, 354, 1113, 384],
  hydrant: [808, 292, 833, 337], trash: [773, 289, 798, 338], floorWood: [8, 404, 68, 473], floorTile: [82, 406, 150, 472],
  dog: [[1019, 622, 1062, 663], [1067, 627, 1101, 663]],
};
const CHAR_X = { player: [11, 35], teacher: [513, 537], mayor: [130, 154], mike: [168, 193], barista: [207, 231], cashier: [480, 503],
  rosa: [244, 269], tourist: [282, 311], lisa: [322, 346], carlos: [365, 392], lee: [409, 434], emma: [447, 471], jake: [658, 681],
  s_red: [588, 611], s_cap: [168, 193], s_girl: [447, 471], s_suit: [409, 434], s_star: [322, 346] };
const SKIN_AI = { classic: "player", red: "s_red", cap: "s_cap", girl: "s_girl", suit: "s_suit", star: "s_star" };

// dibuja una pieza de la hoja con su esquina inferior centrada en (cx, by), escalada s (s=0.5 = tamaño nativo)
function aiDraw(ctx, b, x, y, w, h) { ctx.drawImage(AI, b[0], b[1], b[2] - b[0], b[3] - b[1], x, y, w, h); }
function aiAt(ctx, b, cx, by, s = 0.5) { const w = (b[2] - b[0]) * s, h = (b[3] - b[1]) * s; aiDraw(ctx, b, cx - w / 2, by - h, w, h); }
const aiTile = (ctx, b, X, Y) => aiDraw(ctx, b, X, Y, TS, TS);

function paintCityTileAI(ctx, ch, x, y) {
  const X = x * TS, Y = y * TS;
  const g = () => aiTile(ctx, AB.grass[Math.floor(rnd(x, y, 1) * 4)], X, Y);
  const road = () => aiTile(ctx, AB.road, X, Y);
  switch (ch) {
    case "g": case "B": case "D": case "T": case "n": case "w": case "F": g(); break;
    case "f": aiTile(ctx, AB.flowers[Math.floor(rnd(x, y, 2) * 3)], X, Y); break;
    case "r": case "x": case "Y": road(); break;
    case "h": road(); px(ctx, "#e8b030", X + 3, Y + 15, 9, 1.5); break;
    case "v": road(); px(ctx, "#e8b030", X + 15, Y + 3, 1.5, 9); break;
    case "z": road(); for (let i = 1; i < 16; i += 4) px(ctx, "#f0f0f0", X + 2, Y + i, 12, 2); break;
    case "Z": road(); for (let i = 1; i < 16; i += 4) px(ctx, "#f0f0f0", X + i, Y + 2, 2, 12); break;
    case "s": case "L": case "S": aiTile(ctx, AB.side, X, Y); break;
    case "c": case "p": aiTile(ctx, AB.lot, X, Y); break;
  }
}
// objetos que sobresalen: se dibujan después, fila por fila
function paintCityDecorAI(ctx, ch, x, y) {
  const cx = x * TS + 8, by = (y + 1) * TS;
  if (ch === "T") aiAt(ctx, AB.trees[Math.floor(rnd(x, y, 3) * 3)], cx, by + 2, 0.52);
  if (ch === "L") aiAt(ctx, AB.lamp, cx, by, 0.55);
  if (ch === "S") aiAt(ctx, AB.busstop, cx, by + 2, 0.36);
  if (ch === "n") aiAt(ctx, AB.bench, cx, by - 2, 0.34);
  if (ch === "Y") aiAt(ctx, AB.barrier, cx, by, 0.3);
  if (ch === "F") { if (x === 13 || x === 42) { for (const o of [0, 8]) aiAt(ctx, AB.post, cx, y * TS + o + 8, 0.45); } else aiAt(ctx, AB.fence, cx, by - 2, 0.29); }
}
function drawBuildingAI(ctx, b) {
  const list = AB[b.id]; if (!list) return drawBuildingK(ctx, b);
  const W = list.reduce((a, s) => a + s[2] - s[0], 0), H = Math.max(...list.map((s) => s[3] - s[1]));
  const fw = b.w * TS, fh = b.h * TS, s = Math.min(fw / W, (fh + 24) / H);
  let x = b.x * TS + (fw - W * s) / 2; const by = (b.y + b.h) * TS;
  ctx.fillStyle = "rgba(0,0,0,.18)"; ctx.beginPath(); ctx.ellipse(x + (W * s) / 2 + 3, by - 2, (W * s) / 2 + 2, 5, 0, 0, 7); ctx.fill();
  list.forEach((sp) => { const w = (sp[2] - sp[0]) * s, h = (sp[3] - sp[1]) * s; aiDraw(ctx, sp, x, by - h, w, h); x += w; });
  if (b.label) {
    const tw = textWidth(b.label) + 8, sx = Math.round(b.x * TS + (fw - tw) / 2), sy = Math.round(by - H * s * 0.55);
    px(ctx, "#1a1c2c", sx, sy, tw, 11); px(ctx, "#f4f4f4", sx + 1, sy + 1, tw - 2, 9); px(ctx, "#b13e53", sx + 2, sy + 2, tw - 4, 7);
    drawText(ctx, b.label, sx + 4, sy + 3, "#ffffff");
  }
}
function drawExtrasAI(ctx) {
  // lago del parque (ocupa las baldosas "w" de x20-24, y26-28)
  aiDraw(ctx, AB.pond, 19.6 * TS, 25.4 * TS, 5.8 * TS, 4.2 * TS);
  // estación de servicio
  aiAt(ctx, AB.gas, 19.5 * TS, 43.8 * TS, 0.62);
  aiAt(ctx, AB.gassign, 23.3 * TS, 43.6 * TS, 0.42);
  // detalles de calle
  [[16, 12], [39, 30], [44, 23], [10, 23], [30, 36]].forEach(([x, y], i) => aiAt(ctx, i % 2 ? AB.trash : AB.hydrant, x * TS + 8, (y + 1) * TS - 2, 0.32));
}

// personajes: vista de frente (fila de arriba) y de espaldas (fila de abajo) de la hoja
const AI_CHARS = {};
function aiChar(key) {
  if (AI_CHARS[key]) return AI_CHARS[key];
  const [x0, x1] = CHAR_X[key] || CHAR_X.player;
  const cut = (y0, y1, flip) => { const c = mk(x1 - x0, y1 - y0), g = c.getContext("2d"); if (flip) { g.translate(c.width, 0); g.scale(-1, 1); } g.drawImage(AI, x0, y0, x1 - x0, y1 - y0, 0, 0, x1 - x0, y1 - y0); return c; };
  const front = cut(605, 653), back = cut(654, 696), side = cut(605, 653, true);
  return (AI_CHARS[key] = { down: [front, front, front], up: [back, back, back], side: [side, side, side], ai: true });
}
function aiDog(i) { const b = AB.dog[i]; const c = mk(b[2] - b[0], b[3] - b[1]); c.getContext("2d").drawImage(AI, b[0], b[1], c.width, c.height, 0, 0, c.width, c.height); return c; }
NPCS.forEach((n) => { if (CHAR_X[n.id]) n.look = { ...n.look, ai: n.id }; });
SKINS.forEach((s) => (s.look = { ...s.look, ai: SKIN_AI[s.id] }));

// ---------- Paquete Hello_City_assets: autos y objetos (16 px) ----------
const HC = {};
const hcLoad = (name) => { const im = new Image(); im.src = `assets/hc/${name}.png`; return (HC[name] = im); };
const CAR_MODEL = { "#38b764": "green_hatchback_up", "#b13e53": "red_sedan_up", "#41a6f6": "blue_pickup_up", "#ffcd75": "yellow_taxi_up" };
Object.values(CAR_MODEL).forEach(hcLoad);
const HC_ITEMS = { milk: "milk", egg: "eggs", apple: "apple", banana: "banana", orange: "orange", cheese: "cheese", water: "water", juice: "juice",
  bread: "bread", carrot: "carrot", coffee: "coffee", croissant: "croissant", tire: "tire", key: "keys" };
Object.values(HC_ITEMS).forEach(hcLoad);
const HC_READY = () => Object.values(HC).map((im) => (im.complete && im.naturalWidth ? 0 : new Promise((r) => (im.onload = im.onerror = r))));
// los objetos del súper y de los diálogos pasan a ser los del paquete
function useHcItems() { for (const [k, f] of Object.entries(HC_ITEMS)) if (HC[f].naturalWidth) ITEM_SPR[k] = HC[f]; }
// autos: vista de arriba, girada según la dirección
const drawCarOld = drawCar;
drawCar = function (ctx, cx, cy, dir, color) {
  const im = HC[CAR_MODEL[color]];
  if (!im || !im.naturalWidth) return drawCarOld(ctx, cx, cy, dir, color);
  const rot = { up: 0, right: Math.PI / 2, down: Math.PI, left: -Math.PI / 2 }[dir];
  ctx.save(); ctx.translate(cx, cy);
  ctx.fillStyle = "rgba(0,0,0,.25)"; ctx.beginPath(); ctx.ellipse(1, 3, dir === "up" || dir === "down" ? 7 : 13, dir === "up" || dir === "down" ? 13 : 7, 0, 0, 7); ctx.fill();
  ctx.rotate(rot); ctx.imageSmoothingEnabled = false; ctx.drawImage(im, -im.width / 2, -im.height / 2); ctx.restore();
};
