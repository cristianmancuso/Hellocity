// =============== Arte generado (hoja2.webp) ===============
// Cada pieza: [x0, y0, x1, y1] en la hoja. El juego dibuja a doble resolución: 1 píxel de la hoja = 0.5 píxel del mundo.
const AI = new Image();
AI.src = "assets/ai/hoja2.webp";
const AI3 = new Image();
AI3.src = "assets/ai/hoja3.webp";
const H3 = (a) => Object.assign(a, { img: AI3 });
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
AB.school = [H3([647, 106, 734, 274])];
AB.bank = [H3([419, 106, 507, 275])];
AB.library = [H3([322, 106, 413, 276])];
AB.apts = [H3([4, 123, 72, 274])];
AB.h1 = [H3([579, 111, 640, 273])];
AB.h2 = [H3([156, 123, 240, 276])];
AB.h3 = [H3([246, 123, 316, 275])];
AB.coffee = [H3([820, 110, 886, 274])];
AB.super = [H3([737, 106, 815, 274])];
AB.diner = [H3([78, 123, 151, 275])];
AB.garage = [H3([976, 216, 1052, 275])];
AB.cityhall = [H3([1053, 105, 1121, 275])];
AB.dog = [H3([1023, 585, 1066, 621]), H3([1073, 583, 1117, 622])];
const CHAR3 = {player: [11, 564, 38, 621], teacher: [511, 564, 540, 620], mayor: [126, 564, 154, 620], mike: [164, 564, 192, 621], barista: [203, 564, 231, 621], cashier: [475, 564, 502, 621], rosa: [800, 564, 827, 621], tourist: [276, 563, 310, 621], lisa: [317, 566, 349, 620], carlos: [550, 565, 578, 621], lee: [620, 565, 648, 620], emma: [438, 566, 467, 620], jake: [88, 564, 116, 621], s_red: [242, 564, 269, 620], s_cap: [164, 564, 192, 621], s_girl: [438, 566, 467, 620], s_suit: [126, 564, 154, 620], s_star: [762, 565, 792, 621]};
const BACK3 = [49, 625, 77, 680];
const SKIN_AI = { classic: "player", red: "s_red", cap: "s_cap", girl: "s_girl", suit: "s_suit", star: "s_star" };

// dibuja una pieza de la hoja con su esquina inferior centrada en (cx, by), escalada s (s=0.5 = tamaño nativo)
function aiDraw(ctx, b, x, y, w, h) { ctx.drawImage(b.img || AI, b[0], b[1], b[2] - b[0], b[3] - b[1], x, y, w, h); }
function aiAt(ctx, b, cx, by, s = 0.5) { const w = (b[2] - b[0]) * s, h = (b[3] - b[1]) * s; aiDraw(ctx, b, cx - w / 2, by - h, w, h); }
const aiTile = (ctx, b, X, Y) => aiDraw(ctx, b, X, Y, TS, TS);

function paintCityTileAI(ctx, ch, x, y) {
  const X = x * TS, Y = y * TS;
  const g = () => aiTile(ctx, AB.grass[0], X, Y); // un solo tipo de pasto (mezclarlos se ve en parches)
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
const CITY_TREE_SCALE = 0.37;
const cityTreeSprite = (x, y) => AB.trees[Math.floor(rnd(x, y, 3) * AB.trees.length)];
function cityTreeCovers(x, y, npc) {
  const tree = cityTreeSprite(x, y);
  const halfWidth = (tree[2] - tree[0]) * CITY_TREE_SCALE / 2;
  const height = (tree[3] - tree[1]) * CITY_TREE_SCALE;
  const depth = (y - npc.y) * TS;
  return depth >= 0 && depth + 2 < height && Math.abs(x - npc.x) * TS < halfWidth + 6;
}
function paintCityDecorAI(ctx, ch, x, y) {
  const cx = x * TS + 8, by = (y + 1) * TS;
  if (ch === "T") aiAt(ctx, cityTreeSprite(x, y), cx, by + 2, CITY_TREE_SCALE);
  if (ch === "L") aiAt(ctx, AB.lamp, cx, by, 0.32);
  if (ch === "S") aiAt(ctx, AB.busstop, cx, by + 2, 0.125);
  if (ch === "n") aiAt(ctx, AB.bench, cx, by - 2, 0.16);
  if (ch === "Y") aiAt(ctx, AB.barrier, cx, by, 0.2);
  if (ch === "F") { if (x === 13 || x === 42) { for (const o of [0, 8]) aiAt(ctx, AB.post, cx, y * TS + o + 8, 0.09); } else aiAt(ctx, AB.fence, cx, by - 2, 0.132); }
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
  aiAt(ctx, AB.gas, 19.5 * TS, 44.2 * TS, 0.15);
  aiAt(ctx, AB.gassign, 14.8 * TS, 44 * TS, 0.1);
  // detalles de calle
  [[16, 12], [39, 30], [44, 23], [10, 23], [30, 36]].forEach(([x, y], i) => aiAt(ctx, i % 2 ? AB.trash : AB.hydrant, x * TS + 8, (y + 1) * TS - 2, 0.2));
}

// personajes: vista de frente (fila de arriba) y de espaldas (fila de abajo) de la hoja
const AI_CHARS = {};
function aiChar(key) {
  if (AI_CHARS[key]) return AI_CHARS[key];
  const f = CHAR3[key] || CHAR3.player;
  const cut = (r, flip) => { const c = mk(r[2] - r[0], r[3] - r[1]), g = c.getContext("2d"); if (flip) { g.translate(c.width, 0); g.scale(-1, 1); } g.drawImage(AI3, r[0], r[1], c.width, c.height, 0, 0, c.width, c.height); return c; };
  const front = cut(f), back = key === "player" || key.startsWith("s_") ? cut(BACK3) : front, side = cut(f, true);
  return (AI_CHARS[key] = { down: [front, front, front], up: [back, back, back], side: [side, side, side], ai: true });
}
function aiDog(i) { const b = AB.dog[i]; const c = mk(b[2] - b[0], b[3] - b[1]); c.getContext("2d").drawImage(AI3, b[0], b[1], c.width, c.height, 0, 0, c.width, c.height); return c; }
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

// ---------- Personajes con animación de caminar (assets/personajes, cuadros de 64x84, 4 filas x 3) ----------
const WALK_FILE = { player: "alex", teacher: "johnson", mayor: "mayor", mike: "mike", barista: "sam", cashier: "kim", rosa: "rosa",
  tourist: "kate", lisa: "lisa", emma: "emma", carlos: "carlos", lee: "lee", jake: "jake", s_red: "kim", s_cap: "mike", s_girl: "emma", s_suit: "mayor", s_star: "lisa" };
const WALK_IMG = {};
Object.values(WALK_FILE).concat("buddy").forEach((f) => { if (!WALK_IMG[f]) { const im = new Image(); im.src = `assets/personajes/${f}.png`; WALK_IMG[f] = im; } });
// saca el reborde blanco/claro que dejan los recortes (píxeles claros pegados al fondo transparente)
function defringe(im) {
  const c = mk(im.naturalWidth, im.naturalHeight), g = c.getContext("2d"); g.drawImage(im, 0, 0);
  const W = c.width, H = c.height, d = g.getImageData(0, 0, W, H), p = d.data;
  for (let pass = 0; pass < 3; pass++) {
    const kill = [];
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4; if (!p[i + 3]) continue;
      const nearClear = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => { const X = x + dx, Y = y + dy; return X < 0 || Y < 0 || X >= W || Y >= H || p[(Y * W + X) * 4 + 3] < 40; });
      if (!nearClear) continue;
      const light = Math.min(p[i], p[i + 1], p[i + 2]) > 170 && Math.max(p[i], p[i + 1], p[i + 2]) - Math.min(p[i], p[i + 1], p[i + 2]) < 45;
      if (light || p[i + 3] < 140) kill.push(i);
    }
    kill.forEach((i) => (p[i + 3] = 0));
  }
  g.putImageData(d, 0, 0); return c;
}
const WALK_ROW = { down: 0, left: 1, right: 2, up: 3 };
const _aiChar = aiChar;
aiChar = function (key) {
  const f = WALK_FILE[key]; const im = f && WALK_IMG[f];
  if (!im || !im.naturalWidth) return _aiChar(key);
  const src = im._clean || (im._clean = defringe(im));
  const cut = (r, c) => { const k = mk(64, 84); k.getContext("2d").drawImage(src, c * 64, r * 84, 64, 84, 0, 0, 64, 84); return k; };
  const row = (r) => [cut(r, 0), cut(r, 1), cut(r, 2)];
  // ropa del guardarropa: solo la fila de frente tiene la ropa correcta (costado/espalda son genéricos) → usamos siempre la de frente
  if (/^p:chic[oa]\d/.test(key)) { const f0 = row(0); return { down: f0, up: f0, left: f0, side: f0, walk: true }; }
  return { down: row(0), up: row(3), left: row(1), side: row(2), walk: true };
};

// ---------- Jugador: chico o chica, con guardarropa (assets/jugador/cut) ----------
const ROPA = {
  chica: ["Campera universitaria", "Buzo azul", "Vestido negro", "Campera verde", "Abrigo de invierno", "Camisa a cuadros", "Look negro", "Gorra azul",
    "Traje", "Vestido de verano", "Remera de calavera", "Pollera marrón", "Exploradora", "Gorra violeta", "Top deportivo", "Vestido de princesa"],
  chico: ["Remera azul", "Gorra roja", "Traje", "Gorra negra", "Camisa hawaiana", "Gorro de invierno", "Vaquero", "Lentes de sol", "Gorra violeta", "Campera de jean",
    "Camisa y corbata", "Musculosa de playa", "Pijama", "Remera de calavera", "Boina y tiradores", "Explorador", "Campera amarilla", "Musculosa gris", "Saco violeta", "Chaleco"],
};
SKINS.length = 0;
for (const g of ["chico", "chica"]) {
  SKINS.push({ id: `${g}-hd`, g, name: g === "chico" ? "Clásico" : "Clásica", level: 1, look: { ai: `p:${g}-hd` } });
  // (sin cambios de ropa: solo el atuendo clásico)
}
SKINS.forEach((k) => { const f = k.look.ai; WALK_FILE[f] = f; const im = new Image(); im.src = `assets/jugador/cut/${f.slice(2)}.png`; WALK_IMG[f] = im; });
const mySkins = () => SKINS.filter((k) => k.g === (S.gender || "chico"));
// retratos grandes (assets/jugador/retratos): ropa -> número de retrato; las que no tienen retrato usan el cuadro de caminar
const RETRATO = { "chica-hd": 0, chica0: 0, chica1: 1, chica2: 10, chica3: 3, chica4: 19, chica7: 15, chica8: 11, chica9: 7, chica13: 6, chica14: 5, chica15: 20,
  "chico-hd": 0, chico0: 0, chico1: 1, chico2: 10, chico3: 3, chico4: 6, chico5: 8, chico6: 18, chico7: 19, chico11: 7, chico16: 9 };
SKINS.forEach((k) => { if (RETRATO[k.id] != null) k.face = `assets/jugador/retratos/${k.g}${RETRATO[k.id]}.png`; });
const skinFace = (k) => k.face || portrait(charSpr(k.look).down[0], 4);
const myFace = () => skinFace(mySkins().find((k) => k.id === S.skin) || mySkins()[0]);

// ---------- Arte propio (assets/propio) ----------
const PROP = {};
["personas", "muebles", "vehiculos", "props", "edificios", "terreno"].forEach((f) => { const im = new Image(); im.src = `assets/propio/${f}.webp`; PROP[f] = im; });
const PB = (sheet, b) => Object.assign(b, { img: PROP[sheet] });
Object.assign(AB, {
  school: [PB("edificios", [269, 38, 432, 209])], bank: [PB("edificios", [438, 47, 605, 209])], library: [PB("edificios", [607, 47, 776, 209])],
  apts: [PB("edificios", [978, 369, 1123, 533])], h1: [PB("edificios", [2, 376, 135, 533])], h2: [PB("edificios", [133, 386, 260, 533])],
  h3: [PB("edificios", [389, 383, 507, 532])], coffee: [PB("edificios", [220, 217, 377, 362])], super: [PB("edificios", [384, 219, 555, 360])],
  diner: [PB("edificios", [8, 223, 215, 362])], garage: [PB("edificios", [983, 45, 1123, 207])], cityhall: [PB("edificios", [3, 2, 264, 210])],
});
// muebles de los interiores (reemplaza a Kenney)
const MB = (b) => PB("muebles", b);
const MUE = { desk: MB([564, 195, 655, 287]), plants: [MB([296, 439, 335, 503]), MB([9, 435, 46, 499])], counter: MB([630, 296, 703, 340]), fridge: MB([965, 297, 1042, 428]) };
paintRoomTileK = function (ctx, ch, x, y, room, grid) {
  const X = x * TS, Y = y * TS;
  if (!"tKqPm".includes(ch)) return paintRoomTile(ctx, ch, x, y, room, grid);
  paintRoomTile(ctx, ".", x, y, room, grid);
  if (ch === "t") aiDraw(ctx, MUE.desk, X, Y - 1, 16, 16);
  if (ch === "P") aiDraw(ctx, MUE.plants[(x + y) % 2], X + 2, Y - 4, 12, 20);
  if (ch === "m") aiDraw(ctx, MUE.fridge, X, Y - 6, 16, 22);
  if (ch === "K" || ch === "q") {
    aiDraw(ctx, MUE.counter, X, Y + 1, 16, 15);
    if (ch === "q") { px(ctx, "#1a1c2c", X + 3, Y - 4, 10, 8); px(ctx, "#566c86", X + 4, Y - 3, 8, 6); px(ctx, "#a7f070", X + 5, Y - 2, 6, 2); }
  }
};

// ---------- Autos con vistas de frente, costado y atrás (assets/propio/vehiculos) ----------
const VB = (b) => PB("vehiculos", b);
const CAR_V = {
  blue: { down: VB([12, 59, 95, 132]), side: VB([100, 64, 214, 132]), up: VB([330, 59, 402, 133]) },
  "#b13e53": { down: VB([526, 61, 609, 133]), side: VB([614, 64, 728, 131]), up: VB([845, 59, 917, 132]) },
  "#38b764": { down: VB([12, 202, 96, 279]), side: VB([104, 207, 210, 278]), up: VB([332, 202, 405, 278]) },
  "#41a6f6": { down: VB([524, 339, 612, 420]), side: VB([615, 349, 737, 419]), up: VB([849, 343, 925, 420]) },
  "#ffcd75": { down: VB([7, 485, 92, 569]), side: VB([94, 484, 208, 569]), up: VB([333, 485, 407, 569]) },
};
const drawCarHC = drawCar;
drawCar = function (ctx, cx, cy, dir, color) {
  const set = CAR_V[color] || CAR_V.blue, b = dir === "left" || dir === "right" ? set.side : set[dir];
  if (!PROP.vehiculos.naturalWidth) return drawCarHC(ctx, cx, cy, dir, color);
  const s = 0.27, w = (b[2] - b[0]) * s, h = (b[3] - b[1]) * s, by = cy + 8;
  ctx.fillStyle = "rgba(0,0,0,.25)"; ctx.beginPath(); ctx.ellipse(cx, by - 1, w / 2, 3, 0, 0, 7); ctx.fill();
  ctx.save(); ctx.translate(cx, 0); if (dir === "right") ctx.scale(-1, 1);
  aiDraw(ctx, b, -w / 2, by - h, w, h); ctx.restore();
};
// props de calle y terreno propios
const PR = (b) => PB("props", b), TR = (b) => PB("terreno", b);
Object.assign(AB, {
  trees: [PR([14, 9, 142, 142]), PR([151, 9, 270, 140]), PR([277, 6, 406, 140])], lamp: PR([14, 385, 45, 480]), bench: PR([12, 307, 130, 373]),
  hydrant: PR([17, 488, 71, 563]), trash: PR([515, 400, 556, 467]), fence: PR([16, 580, 138, 642]),
  grass: [TR([22, 24, 74, 76]), TR([96, 24, 148, 76]), TR([22, 24, 74, 76]), TR([96, 24, 148, 76])],
  flowers: [TR([169, 24, 221, 76]), TR([243, 24, 295, 76]), TR([390, 24, 442, 76])], road: TR([246, 262, 306, 284]),
});
Object.assign(AB, { side: TR([404, 22, 459, 82]) });
Object.assign(AB, { barrier: PR([861, 494, 945, 558]), pond: PR([969, 650, 1116, 737]) });
// parada, estación de servicio y postes (assets/propio/extras.webp)
PROP.extras = new Image(); PROP.extras.src = "assets/propio/extras.webp";
const EX = (b) => PB("extras", b);
Object.assign(AB, { busstop: EX([10, 17, 394, 239]), gas: EX([358, 273, 1029, 575]), gassign: EX([15, 261, 156, 570]), post: EX([13, 604, 64, 727]) });
