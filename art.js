// =============== Arte pixel: todo se dibuja con código, píxel por píxel ===============
const TS = 16; // tamaño de cada baldosa en píxeles
const PAL = {
  O: "#1a1c2c", W: "#f4f4f4", R: "#b13e53", r: "#7a2840", Y: "#ffcd75", y: "#d4a03c", G: "#38b764", g: "#257179",
  B: "#5d3a1a", b: "#c88a4a", K: "#94b0c2", k: "#566c86", U: "#41a6f6", u: "#3b5dc9", N: "#ef7d57", S: "#f2c6a0",
  V: "#a7f070", M: "#333c57",
};
const mk = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
function spriteFrom(rows, pal = {}) {
  const c = mk(rows[0].length, rows.length), x = c.getContext("2d");
  rows.forEach((r, j) => [...r].forEach((ch, i) => {
    if (ch === ".") return;
    x.fillStyle = pal[ch] || PAL[ch] || "#f0f"; x.fillRect(i, j, 1, 1);
  }));
  return c;
}
const rnd = (x, y, k = 0) => { let n = (x * 374761393 + y * 668265263 + k * 1442695041) | 0; n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const f = (v) => Math.max(0, Math.min(255, Math.round(v + amt * 255)));
  return "#" + [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(f).map((v) => v.toString(16).padStart(2, "0")).join("");
}
function px(ctx, color, x, y, w = 1, h = 1) { ctx.fillStyle = color; ctx.fillRect(x, y, w, h); }

// ---------- Personajes (12x16) ----------
const FRONT_TOP = [
  "....OOOO....", "...OHHHHO...", "..OHHHHHHO..", "..OHSSSSHO..", "..OSESSESO..", "..OSSSSSSO..",
  "...OOSSOO...", "..OCCCCCCO..", ".OCCCCCCCCO.", ".OSOCCCCOSO.", ".OSOCCCCOSO.",
];
const BACK_TOP = [...FRONT_TOP];
BACK_TOP[3] = "..OHHHHHHO.."; BACK_TOP[4] = "..OHHHHHHO.."; BACK_TOP[5] = "..OSHHHHSO..";
const SIDE_TOP = [
  "....OOOO....", "...OHHHHO...", "..OHHHHHHO..", "..OHHHSSSO..", "..OHHSSESO..", "..OHSSSSSO..",
  "...OOSSSO...", "...OCCCCO...", "..OCCCCCCO..", "..OCCCSCCO..", "..OCCCSCCO..",
];
const FRONT_LEGS = [
  ["..OPPPPPPO..", "..OPPOOPPO..", "..OPPOOPPO..", "..OFFOOFFO..", "...OO..OO..."],
  ["..OPPPPPPO..", "..OPPOOPPO..", "..OPPO.OFFO.", "..OFFO..OO..", "...OO......."],
];
const SIDE_LEGS = [
  ["...OPPPPO...", "...OPPPPO...", "...OPPPPO...", "...OFFFFFO..", "....OOOOO..."],
  ["...OPPPPO...", "..OPPOOPPO..", ".OPPO..OPPO.", ".OFFO..OFFFO", "..OO....OOO."],
];
const setc = (row, map) => [...row].map((c, i) => (i in map ? map[i] : c)).join("");
function makeChar(o) {
  const pal = { H: o.hair, C: o.shirt, P: o.pants, F: o.shoes || "#3a2a1a", S: o.skin || "#f2c6a0", E: "#1a1c2c" };
  const longify = (rows, side) => rows.map((r, j) => (o.long && j >= 3 && j <= 7)
    ? setc(r, side ? { 1: "O", 2: "H" } : { 1: "O", 2: "H", 9: "H", 10: "O" }) : r);
  const hat = (rows) => (o.hat ? [rows[0].replace("OOOO", "OhhO"), setc(rows[1], { 2: "O", 3: "h", 4: "h", 5: "h", 6: "h", 7: "h", 8: "h", 9: "O" }), ...rows.slice(2)] : rows);
  if (o.hat) pal.h = o.hat;
  const f = (top, legs, side) => spriteFrom(hat(longify([...top, ...legs], side)), pal);
  return {
    down: [f(FRONT_TOP, FRONT_LEGS[0]), f(FRONT_TOP, FRONT_LEGS[1])],
    up: [f(BACK_TOP, FRONT_LEGS[0]), f(BACK_TOP, FRONT_LEGS[1])],
    side: [f(SIDE_TOP, SIDE_LEGS[0], 1), f(SIDE_TOP, SIDE_LEGS[1], 1)],
  };
}

// ---------- Objetos (8x8) ----------
const ITEM_ART = {
  milk: ["..OOO...", ".OWWWO..", "OWWWWWO.", "OUUUUUO.", "OWUWUWO.", "OWWWWWO.", "OWWWWWO.", "OOOOOOO."],
  egg: ["...OO...", "..OWWO..", ".OWWWWO.", ".OWWWWO.", "OWWWWWWO", "OWWWWKWO", ".OWWWWO.", "..OOOO.."],
  apple: ["...Og...", "..OROROO", ".ORRRRRO", ".ORWRRRO", ".ORRRRRO", ".ORRRRRO", "..ORRRO.", "...OOO.."],
  banana: ["......O.", ".....OYO", "....OYYO", "...OYYO.", ".OOYYYO.", "OYYYYO..", ".OOOO...", "........"],
  orange: ["...Og...", "..OOOO..", ".ONNNNO.", "ONWNNNNO", "ONNNNNNO", "ONNNNNNO", ".ONNNNO.", "..OOOO.."],
  cheese: ["........", "......O.", "....OOYO", "..OOYYYO", "OOYYYyYO", "OYyYYYYO", "OYYYYyYO", "OOOOOOOO"],
  water: ["...OO...", "...UU...", "..OUUO..", ".OUWUUO.", ".OUWUUO.", ".OUUUUO.", ".OUUUUO.", "..OOOO.."],
  juice: ["..O.....", "..OOOOO.", ".ONNNNO.", ".ONYNNO.", ".ONNNNO.", ".OGGGGO.", ".ONNNNO.", ".OOOOOO."],
  bread: ["........", "..OOOO..", ".ObbbbO.", "ObYbYbbO", "ObbbbbbO", "OBBBBBBO", ".OOOOOO.", "........"],
  carrot: ["....GG..", "...GOG..", "...ONO..", "..ONNO..", "..ONNO..", "...ONO..", "...ONO..", "....O..."],
  coffee: ["..W.W...", "...W.W..", "OOOOOOO.", "OWBBBWOO", "OWWWWWO.", "OWWWWWOO", ".OWWWO..", "..OOO..."],
  tire: ["..OOOO..", ".OMMMMO.", "OMMOOMMO", "OMOKKOMO", "OMOKKOMO", "OMMOOMMO", ".OMMMMO.", "..OOOO.."],
  key: ["..OOO...", ".OYYYO..", ".OYOYO..", ".OYYYO..", "..OYO...", "..OYOO..", "..OYYO..", "..OOO..."],
  croissant: ["........", "..OOOO..", ".OyYYyO.", "OyYyyYyO", "OYyYYyYO", ".OyOOyO.", "..O..O..", "........"],
};
const ITEM_SPR = Object.fromEntries(Object.entries(ITEM_ART).map(([k, v]) => [k, spriteFrom(v)]));

// ---------- Letra pixel 3x5 para carteles ----------
const FONT = {
  A: [".#.", "#.#", "###", "#.#", "#.#"], B: ["##.", "#.#", "##.", "#.#", "##."], C: [".##", "#..", "#..", "#..", ".##"],
  D: ["##.", "#.#", "#.#", "#.#", "##."], E: ["###", "#..", "##.", "#..", "###"], F: ["###", "#..", "##.", "#..", "#.."],
  G: [".##", "#..", "#.#", "#.#", ".##"], H: ["#.#", "#.#", "###", "#.#", "#.#"], I: ["###", ".#.", ".#.", ".#.", "###"],
  K: ["#.#", "#.#", "##.", "#.#", "#.#"], L: ["#..", "#..", "#..", "#..", "###"], M: ["#.#", "###", "###", "#.#", "#.#"],
  N: ["##.", "#.#", "#.#", "#.#", "#.#"], O: [".#.", "#.#", "#.#", "#.#", ".#."], P: ["##.", "#.#", "##.", "#..", "#.."],
  R: ["##.", "#.#", "##.", "#.#", "#.#"], S: [".##", "#..", ".#.", "..#", "##."], T: ["###", ".#.", ".#.", ".#.", ".#."],
  U: ["#.#", "#.#", "#.#", "#.#", "###"], Y: ["#.#", "#.#", ".#.", ".#.", ".#."], " ": ["...", "...", "...", "...", "..."],
};
function drawText(ctx, str, x, y, color) {
  [...str].forEach((ch, i) => (FONT[ch] || FONT[" "]).forEach((row, j) =>
    [...row].forEach((c, k) => c === "#" && px(ctx, color, x + i * 4 + k, y + j))));
}
const textWidth = (s) => s.length * 4 - 1;

// ---------- Baldosas de la ciudad ----------
function grass(ctx, X, Y, x, y) {
  const base = rnd(Math.floor(x / 3), Math.floor(y / 3), 77) < 0.5 ? "#5aa84a" : "#61b04e";
  px(ctx, base, X, Y, TS, TS);
  for (let i = 0; i < 12; i++) px(ctx, i % 3 ? "#4e9a42" : "#6cbc56", X + Math.floor(rnd(x, y, i) * 16), Y + Math.floor(rnd(x, y, i + 9) * 16), 1, i % 3 ? 1 : 2);
  for (let i = 0; i < 2; i++) { const a = X + Math.floor(rnd(x, y, i + 40) * 14), b = Y + 3 + Math.floor(rnd(x, y, i + 41) * 12); px(ctx, "#3f8a3a", a, b, 1, 2); px(ctx, "#3f8a3a", a + 2, b, 1, 2); px(ctx, "#4e9a42", a + 1, b - 1, 1, 3); }
  if (rnd(x, y, 30) < 0.4) { const a = X + Math.floor(rnd(x, y, 31) * 13), b = Y + Math.floor(rnd(x, y, 32) * 13); px(ctx, "#73c05a", a, b + 1); px(ctx, "#73c05a", a + 1, b); px(ctx, "#73c05a", a + 2, b + 1); }
}
function road(ctx, X, Y, x, y) {
  px(ctx, "#474b57", X, Y, TS, TS);
  for (let i = 0; i < 14; i++) px(ctx, i % 2 ? "#525663" : "#3f434e", X + Math.floor(rnd(x, y, i) * 16), Y + Math.floor(rnd(x, y, i + 7) * 16));
  if (rnd(x, y, 60) < 0.12) { let a = X + 3 + Math.floor(rnd(x, y, 61) * 9), b = Y + 3 + Math.floor(rnd(x, y, 62) * 9); for (let k = 0; k < 5; k++) { px(ctx, "#373a44", a, b); a += rnd(x, y, 63 + k) < 0.5 ? 1 : 0; b += 1; } }
}
function tree(ctx, X, Y) {
  ctx.fillStyle = "rgba(0,0,0,.22)"; ctx.beginPath(); ctx.ellipse(X + 9, Y + 14, 8, 3, 0, 0, 7); ctx.fill();
  px(ctx, "#3a2a1a", X + 6, Y + 9, 4, 7); px(ctx, "#6b4424", X + 7, Y + 9, 2, 6);
  const blobs = [[7.5, 6, 6.8], [4.5, 7.5, 4.2], [10.5, 7.5, 4.2], [7.5, 3.5, 4.5]];
  for (let j = -3; j < 13; j++) for (let i = -1; i < 17; i++) {
    let inside = false, edge = false;
    for (const [bx, by, r] of blobs) { const d = Math.hypot(i - bx, j - by); if (d < r) inside = true; if (d < r && d > r - 1.1) edge = true; }
    if (!inside) continue;
    const lit = i + j < 8, deep = i + j > 16;
    let c = deep ? "#2a6a34" : lit ? "#4caf50" : "#3c9444";
    if (edge && !lit) c = "#1e4a2a";
    if (((i * 7 + j * 13) % 9 === 0) && !edge) c = lit ? "#7fd36a" : "#33803c";
    px(ctx, c, X + i, Y + j);
  }
  px(ctx, "#a6e88a", X + 4, Y + 1, 2, 1); px(ctx, "#a6e88a", X + 3, Y + 2, 1, 1); px(ctx, "#8fdc74", X + 9, Y + 0, 2, 1);
}
function paintCityTile(ctx, ch, x, y) {
  const X = x * TS, Y = y * TS;
  switch (ch) {
    case "g": case "B": case "D": grass(ctx, X, Y, x, y); break;
    case "T": grass(ctx, X, Y, x, y); tree(ctx, X, Y); break;
    case "f": grass(ctx, X, Y, x, y); for (let i = 0; i < 4; i++) {
      const a = X + 2 + Math.floor(rnd(x, y, i) * 11), b = Y + 2 + Math.floor(rnd(x, y, i + 5) * 11);
      const c = ["#ff6b97", "#ffcd75", "#f4f4f4", "#b13e53"][i]; px(ctx, c, a, b, 2, 2); px(ctx, "#ffe8a0", a, b); } break;
    case "n": grass(ctx, X, Y, x, y); px(ctx, "#3a2a1a", X + 1, Y + 6, 14, 1); px(ctx, "#a0683a", X + 1, Y + 7, 14, 2); px(ctx, "#a0683a", X + 1, Y + 10, 14, 2);
      px(ctx, "#3a2a1a", X + 2, Y + 12, 1, 3); px(ctx, "#3a2a1a", X + 13, Y + 12, 1, 3); break;
    case "w": px(ctx, "#3b8fd9", X, Y, TS, TS); px(ctx, "#2f7bc0", X, Y + 10, TS, 6);
      if (y === 26) { px(ctx, "#8a8478", X, Y, TS, 3); px(ctx, "#b0aa9c", X, Y, TS, 1); px(ctx, "#2a6aa8", X, Y + 3, TS, 2); }
      if (y === 28) { px(ctx, "#8a8478", X, Y + 13, TS, 3); px(ctx, "#b0aa9c", X, Y + 13, TS, 1); }
      if (x === 20) { px(ctx, "#8a8478", X, Y, 3, TS); px(ctx, "#b0aa9c", X, Y, 1, TS); }
      if (x === 24) { px(ctx, "#8a8478", X + 13, Y, 3, TS); px(ctx, "#6e695f", X + 15, Y, 1, TS); }
      if (x === 22 && y === 27) { px(ctx, "#1a1c2c", X + 3, Y + 3, 10, 10); px(ctx, "#b0aa9c", X + 4, Y + 4, 8, 8); px(ctx, "#73c2f7", X + 6, Y + 1, 4, 6); px(ctx, "#f4f4f4", X + 7, Y, 2, 3); }
      for (let i = 0; i < 3; i++) px(ctx, "#73c2f7", X + Math.floor(rnd(x, y, i) * 12), Y + Math.floor(rnd(x, y, i + 3) * 14), 3, 1); break;
    case "r": road(ctx, X, Y, x, y); break;
    case "h": road(ctx, X, Y, x, y); px(ctx, "#e8d070", X + 3, Y + 15, 9, 1); break;
    case "v": road(ctx, X, Y, x, y); px(ctx, "#e8d070", X + 15, Y + 3, 1, 9); break;
    case "x": road(ctx, X, Y, x, y); break;
    case "z": road(ctx, X, Y, x, y); for (let i = 1; i < 16; i += 4) px(ctx, "#e8e8e8", X + 2, Y + i, 12, 2); break;
    case "Z": road(ctx, X, Y, x, y); for (let i = 1; i < 16; i += 4) px(ctx, "#e8e8e8", X + i, Y + 2, 2, 12); break;
    case "s": case "L": px(ctx, "#c4c2bc", X, Y, TS, TS);
      for (let i = 0; i < 6; i++) px(ctx, i % 2 ? "#d2d0ca" : "#b4b2ab", X + Math.floor(rnd(x, y, i) * 16), Y + Math.floor(rnd(x, y, i + 4) * 16));
      px(ctx, "#a3a199", X, Y, TS, 1); px(ctx, "#a3a199", X, Y, 1, TS); px(ctx, "#a3a199", X + 8, Y, 1, TS); px(ctx, "#a3a199", X, Y + 8, TS, 1);
      px(ctx, "#dcdad4", X + 1, Y + 1, 7, 1); px(ctx, "#dcdad4", X + 9, Y + 9, 7, 1);
      if (ch === "L") { px(ctx, "#333c57", X + 7, Y + 2, 2, 14); px(ctx, "#ffcd75", X + 5, Y, 6, 3); px(ctx, "#333c57", X + 5, Y + 3, 6, 1); } break;
    case "F": if (x === 13 || x === 42) { grass(ctx, X, Y, x, y); // cerco vertical
        px(ctx, "#1a1c2c", X + 5, Y, 6, TS); px(ctx, "#e8e8e8", X + 6, Y, 4, TS); px(ctx, "#c8c8c8", X + 9, Y, 1, TS);
        for (let j = 1; j < 16; j += 5) { px(ctx, "#1a1c2c", X + 3, Y + j - 1, 10, 4); px(ctx, "#f4f4f4", X + 4, Y + j, 8, 2); }
        break; }
      grass(ctx, X, Y, x, y); // cerco blanco
      px(ctx, "#1a1c2c", X, Y + 6, TS, 1); px(ctx, "#1a1c2c", X, Y + 11, TS, 1);
      px(ctx, "#e8e8e8", X, Y + 7, TS, 2); px(ctx, "#e8e8e8", X, Y + 12, TS, 2);
      for (let i = 1; i < 16; i += 5) { px(ctx, "#1a1c2c", X + i - 1, Y + 2, 5, 14); px(ctx, "#f4f4f4", X + i, Y + 3, 3, 12); px(ctx, "#f4f4f4", X + i + 1, Y + 2, 1, 1); }
      break;
    case "Y": road(ctx, X, Y, x, y); // barrera de obra
      px(ctx, "#1a1c2c", X + 1, Y + 4, 14, 7); for (let i = 0; i < 14; i += 4) { px(ctx, "#ef7d57", X + 1 + i, Y + 5, 2, 5); px(ctx, "#f4f4f4", X + 3 + i, Y + 5, 2, 5); }
      px(ctx, "#1a1c2c", X + 2, Y + 11, 2, 5); px(ctx, "#1a1c2c", X + 12, Y + 11, 2, 5); px(ctx, "#ffcd75", X + 3, Y + 2, 2, 2); px(ctx, "#ffcd75", X + 11, Y + 2, 2, 2); break;
    case "S": px(ctx, "#b8b8c0", X, Y, TS, TS); px(ctx, "#9a9aa4", X, Y, TS, 1); px(ctx, "#9a9aa4", X, Y, 1, TS); // parada de colectivo
      px(ctx, "#333c57", X + 7, Y - 2, 2, 18); px(ctx, "#1a1c2c", X + 3, Y - 8, 10, 8); px(ctx, "#3b5dc9", X + 4, Y - 7, 8, 6); px(ctx, "#f4f4f4", X + 5, Y - 6, 6, 1); px(ctx, "#f4f4f4", X + 5, Y - 4, 4, 1); break;
    case "c": case "p": px(ctx, "#a8a49c", X, Y, TS, TS);
      for (let i = 0; i < 5; i++) px(ctx, "#979389", X + Math.floor(rnd(x, y, i) * 16), Y + Math.floor(rnd(x, y, i + 5) * 16));
      if (ch === "p") { px(ctx, "#1a1c2c", X + 3, Y + 1, 10, 15); px(ctx, "#b13e53", X + 4, Y + 2, 8, 13); px(ctx, "#1a1c2c", X + 5, Y + 4, 6, 4);
        px(ctx, "#a7f070", X + 6, Y + 5, 4, 2); px(ctx, "#f4f4f4", X + 5, Y + 10, 6, 1); px(ctx, "#1a1c2c", X + 12, Y + 6, 2, 6); } break;
  }
}

// ---------- Edificios ----------
function drawBuilding(ctx, b) {
  const X = b.x * TS, Y = b.y * TS, W = b.w * TS, H = b.h * TS;
  px(ctx, "rgba(0,0,0,.22)", X + 4, Y + 6, W + 2, H); px(ctx, "rgba(0,0,0,.12)", X + 8, Y + 10, W + 2, H);
  px(ctx, "#1a1c2c", X - 1, Y - 1, W + 2, H + 2);
  // pared de ladrillos
  px(ctx, b.wall, X, Y, W, H);
  for (let j = 10; j < H; j += 4) {
    px(ctx, shade(b.wall, -0.08), X, Y + j, W, 1);
    for (let i = ((j / 4) % 2) * 4; i < W; i += 8) px(ctx, shade(b.wall, -0.08), X + i, Y + j, 1, 4);
  }
  // techo
  px(ctx, "#1a1c2c", X - 3, Y - 1, W + 6, 11);
  px(ctx, b.roof, X - 2, Y, W + 4, 8); px(ctx, shade(b.roof, 0.25), X - 2, Y, W + 4, 1); px(ctx, shade(b.roof, 0.12), X - 2, Y + 1, W + 4, 2);
  for (let i = 2; i < W; i += 6) px(ctx, shade(b.roof, -0.1), X + i, Y + 3, 3, 3);
  px(ctx, shade(b.roof, -0.3), X - 2, Y + 8, W + 4, 2);
  px(ctx, "rgba(0,0,0,.18)", X, Y + 10, W, 3);
  px(ctx, shade(b.wall, 0.12), X, Y + 10, 2, H - 10); px(ctx, shade(b.wall, -0.15), X + W - 2, Y + 10, 2, H - 10);
  // cartel
  if (b.label) {
    const tw = textWidth(b.label) + 8, sx = X + Math.floor((W - tw) / 2);
    px(ctx, "#1a1c2c", sx, Y + 10, tw, 11); px(ctx, b.trim, sx + 1, Y + 11, tw - 2, 9); px(ctx, "#1a1c2c", sx + 2, Y + 12, tw - 4, 7);
    drawText(ctx, b.label, sx + 4, Y + 13, "#ffcd75");
  }
  // ventanas
  const doorX = b.door ? (b.door[0] - b.x) * TS : -99;
  for (let wx = 6; wx + 14 < W; wx += 22) {
    if (Math.abs(wx + 7 - (doorX + 8)) < 16) continue;
    for (let wy = 26; wy + 12 < H - 4; wy += 22) {
      const lit = rnd(b.x + wx, b.y + wy, 3) < 0.3;
      px(ctx, "rgba(0,0,0,.2)", X + wx + 1, Y + wy + 1, 14, 13);
      px(ctx, "#1a1c2c", X + wx, Y + wy, 14, 12); px(ctx, "#f4f4f4", X + wx + 1, Y + wy + 1, 12, 10);
      px(ctx, lit ? "#ffe39a" : b.glass || "#5b9bd5", X + wx + 2, Y + wy + 2, 10, 8);
      px(ctx, lit ? "#ffcd75" : shade(b.glass || "#5b9bd5", -0.2), X + wx + 2, Y + wy + 7, 10, 3);
      px(ctx, "#ffffffaa", X + wx + 3, Y + wy + 3, 2, 1); px(ctx, "#ffffffaa", X + wx + 3, Y + wy + 4, 1, 2); px(ctx, "#ffffff66", X + wx + 8, Y + wy + 3, 1, 1);
      px(ctx, "#f4f4f4", X + wx + 6, Y + wy + 2, 1, 8); px(ctx, "#f4f4f4", X + wx + 2, Y + wy + 5, 10, 1);
      px(ctx, "#1a1c2c", X + wx - 1, Y + wy + 12, 16, 2); px(ctx, "#d8d8d8", X + wx, Y + wy + 12, 14, 1);
      if (rnd(b.x + wx, b.y + wy, 9) < 0.35) for (let k = 0; k < 6; k++) px(ctx, ["#ff6b97", "#ffcd75", "#38b764"][k % 3], X + wx + 1 + k * 2, Y + wy + 10 + (k % 2), 2, 2);
    }
  }
  // toldo
  if (b.awning) {
    for (let i = 0; i < W; i += 4) px(ctx, (i / 4) % 2 ? "#f4f4f4" : b.awning, X + i, Y + 22, 4, 5);
    for (let i = 0; i < W; i += 4) px(ctx, (i / 4) % 2 ? "#f4f4f4" : b.awning, X + i + 1, Y + 27, 2, 1);
  }
  px(ctx, shade(b.wall, -0.3), X, Y + H - 2, W, 2);
  // puerta
  if (b.door) {
    const dx = X + doorX + 2, dy = Y + H - 18;
    px(ctx, "#1a1c2c", dx - 1, dy - 1, 14, 19);
    if (b.glassDoor) { px(ctx, "#5b9bd5", dx, dy, 12, 18); px(ctx, "#1a1c2c", dx + 6, dy, 1, 18); px(ctx, "#bfe6ff", dx + 2, dy + 2, 1, 4); px(ctx, "#bfe6ff", dx + 8, dy + 2, 1, 4); }
    else { px(ctx, "#6b3b1f", dx, dy, 12, 18); px(ctx, "#8b5a2b", dx + 2, dy + 2, 8, 6); px(ctx, "#5b9bd5", dx + 3, dy + 3, 6, 4); px(ctx, "#ffcd75", dx + 9, dy + 10, 2, 2); }
    px(ctx, "#8a5a3a", dx - 2, Y + H, 16, 2);
    for (const ox of [-8, 15]) { px(ctx, "#1a1c2c", dx + ox, Y + H - 7, 7, 7); px(ctx, "#a0683a", dx + ox + 1, Y + H - 4, 5, 3); px(ctx, "#38b764", dx + ox + 1, Y + H - 8, 5, 4); px(ctx, "#7fd36a", dx + ox + 2, Y + H - 8, 2, 1); }
  }
}
function drawGasStation(ctx, g) {
  const X = g.x * TS, Y = g.y * TS, W = g.w * TS;
  px(ctx, "#1a1c2c", X + 4, Y + 10, 3, 34); px(ctx, "#1a1c2c", X + W - 7, Y + 10, 3, 34);
  px(ctx, "rgba(0,0,0,.25)", X + 3, Y + 26, W, 14);
  px(ctx, "#1a1c2c", X - 1, Y - 1, W + 2, 14); px(ctx, "#b13e53", X, Y, W, 12); px(ctx, "#f4f4f4", X, Y + 9, W, 2);
  const tw = textWidth("GAS STATION") + 8, sx = X + Math.floor((W - tw) / 2);
  px(ctx, "#1a1c2c", sx, Y + 1, tw, 8); drawText(ctx, "GAS STATION", sx + 4, Y + 2, "#ffcd75");
}

// ---------- Auto ----------
function drawCar(ctx, cx, cy, dir, color) {
  const dark = shade(color, -0.25), light = shade(color, 0.2);
  if (dir === "left" || dir === "right") {
    const x = cx - 11, y = cy - 6;
    px(ctx, "rgba(0,0,0,.3)", x + 1, y + 3, 22, 11);
    px(ctx, "#1a1c2c", x + 2, y - 1, 5, 3); px(ctx, "#1a1c2c", x + 15, y - 1, 5, 3); px(ctx, "#1a1c2c", x + 2, y + 11, 5, 3); px(ctx, "#1a1c2c", x + 15, y + 11, 5, 3);
    px(ctx, "#1a1c2c", x, y, 22, 12); px(ctx, color, x + 1, y + 1, 20, 10); px(ctx, light, x + 1, y + 1, 20, 2); px(ctx, dark, x + 1, y + 9, 20, 2);
    const wx = dir === "right" ? x + 11 : x + 5;
    px(ctx, "#1a1c2c", wx, y + 2, 6, 8); px(ctx, "#5b9bd5", wx + 1, y + 3, 4, 6); px(ctx, "#bfe6ff", wx + 1, y + 3, 1, 2);
    px(ctx, dark, dir === "right" ? x + 6 : x + 12, y + 3, 4, 6);
    const fx = dir === "right" ? x + 20 : x + 1; px(ctx, "#ffcd75", fx, y + 2, 1, 2); px(ctx, "#ffcd75", fx, y + 8, 1, 2);
    const bx = dir === "right" ? x + 1 : x + 20; px(ctx, "#b13e53", bx, y + 2, 1, 2); px(ctx, "#b13e53", bx, y + 8, 1, 2);
  } else {
    const x = cx - 6, y = cy - 10;
    px(ctx, "rgba(0,0,0,.3)", x + 2, y + 2, 12, 21);
    px(ctx, "#1a1c2c", x - 1, y + 2, 3, 5); px(ctx, "#1a1c2c", x + 10, y + 2, 3, 5); px(ctx, "#1a1c2c", x - 1, y + 13, 3, 5); px(ctx, "#1a1c2c", x + 10, y + 13, 3, 5);
    px(ctx, "#1a1c2c", x, y, 12, 21); px(ctx, color, x + 1, y + 1, 10, 19); px(ctx, light, x + 1, y + 1, 2, 19); px(ctx, dark, x + 9, y + 1, 2, 19);
    const wy = dir === "down" ? y + 11 : y + 4;
    px(ctx, "#1a1c2c", x + 2, wy, 8, 6); px(ctx, "#5b9bd5", x + 3, wy + 1, 6, 4); px(ctx, "#bfe6ff", x + 3, wy + 1, 2, 1);
    const fy = dir === "down" ? y + 19 : y + 1; px(ctx, "#ffcd75", x + 2, fy, 2, 1); px(ctx, "#ffcd75", x + 8, fy, 2, 1);
  }
}

// ---------- Interiores ----------
function paintRoomTile(ctx, ch, x, y, room, grid) {
  const X = x * TS, Y = y * TS;
  const floor = () => {
    if (room.floor === "wood") { px(ctx, "#b0753f", X, Y, TS, TS); for (let j = 0; j < 16; j += 4) px(ctx, "#9a6234", X, Y + j, TS, 1); px(ctx, "#9a6234", X + ((y * 5) % 16), Y, 1, TS); }
    else { const a = (x + y) % 2; px(ctx, a ? "#e8e8ec" : "#c9d2dc", X, Y, TS, TS); }
  };
  const below = grid[y + 1]?.[x];
  switch (ch) {
    case "X": px(ctx, room.wall, X, Y, TS, TS); px(ctx, shade(room.wall, -0.12), X, Y + 3, TS, 1);
      if (below && below !== "X") { px(ctx, shade(room.wall, -0.35), X, Y + 12, TS, 4); px(ctx, shade(room.wall, -0.2), X, Y + 12, TS, 1); }
      if (y === 0) px(ctx, "#1a1c2c", X, Y, TS, 2); break;
    case "C": px(ctx, room.wall, X, Y, TS, TS); px(ctx, "#8b5a2b", X, Y + 1, TS, 14); px(ctx, "#2f5a3a", X, Y + 2, TS, 11); // pizarrón
      if (rnd(x, y, 5) < 0.6) px(ctx, "#e8e8e8", X + 2 + Math.floor(rnd(x, y, 6) * 6), Y + 4 + Math.floor(rnd(x, y, 7) * 6), 5 + Math.floor(rnd(x, y, 8) * 5), 1);
      if (x === 5) drawText(ctx, "ABC", X + 2, Y + 5, "#f4f4f4"); break;
    case "E": floor(); px(ctx, "#b13e53", X + 1, Y + 4, 14, 12); px(ctx, "#ffcd75", X + 7, Y + 6, 2, 6); px(ctx, "#ffcd75", X + 5, Y + 10, 6, 1); px(ctx, "#ffcd75", X + 6, Y + 11, 4, 1); break;
    case "K": case "q": floor(); px(ctx, "#1a1c2c", X, Y + 1, TS, 15); px(ctx, "#8b5a2b", X, Y + 2, TS, 13); px(ctx, "#c88a4a", X, Y + 2, TS, 4); px(ctx, "#6b3b1f", X, Y + 12, TS, 3);
      if (ch === "q") { px(ctx, "#1a1c2c", X + 3, Y - 4, 10, 8); px(ctx, "#566c86", X + 4, Y - 3, 8, 6); px(ctx, "#a7f070", X + 5, Y - 2, 6, 2); } break;
    case "H": floor(); px(ctx, "#1a1c2c", X, Y, TS, TS); px(ctx, "#a0683a", X + 1, Y + 1, 14, 14); px(ctx, "#6b3b1f", X + 1, Y + 7, 14, 1); px(ctx, "#6b3b1f", X + 1, Y + 14, 14, 1); break;
    case "t": floor(); px(ctx, "rgba(0,0,0,.2)", X + 2, Y + 11, 13, 4); px(ctx, "#1a1c2c", X + 1, Y + 2, 14, 10); px(ctx, "#c88a4a", X + 2, Y + 3, 12, 8); px(ctx, "#e0a868", X + 2, Y + 3, 12, 2);
      if (room.cups) { px(ctx, "#f4f4f4", X + 4, Y + 5, 3, 3); px(ctx, "#5d3a1a", X + 5, Y + 5, 1, 1); } break;
    case "m": floor(); px(ctx, "#1a1c2c", X + 1, Y, 14, 16); px(ctx, "#94b0c2", X + 2, Y + 1, 12, 14); px(ctx, "#566c86", X + 4, Y + 6, 8, 5); px(ctx, "#b13e53", X + 11, Y + 2, 2, 2); px(ctx, "#f4f4f4", X + 6, Y + 11, 4, 3); break;
    case "P": floor(); px(ctx, "#8b5a2b", X + 4, Y + 10, 8, 6); px(ctx, "#1a1c2c", X + 4, Y + 10, 8, 1);
      for (let i = 0; i < 5; i++) px(ctx, i % 2 ? "#2f7a3a" : "#3f9a48", X + 2 + i * 2, Y + 2 + (i % 3) * 2, 3, 8 - (i % 3) * 2); break;
    case "s": floor(); px(ctx, "#1a1c2c", X, Y + 2, TS, 13); px(ctx, "#3b5dc9", X, Y + 3, TS, 11); px(ctx, "#41a6f6", X, Y + 3, TS, 4); break;
    case "f": floor(); px(ctx, "#1a1c2c", X + 1, Y - 6, 14, 22); px(ctx, "#f4f4f4", X + 2, Y - 5, 12, 20); px(ctx, "#94b0c2", X + 2, Y + 2, 12, 1); px(ctx, "#566c86", X + 11, Y - 3, 1, 4); px(ctx, "#566c86", X + 11, Y + 4, 1, 5); break;
    default: floor();
  }
}

// Convierte un sprite en imagen grande para el retrato del diálogo.
function portrait(canvas, scale = 6, bg = "#ffcd75") {
  if (canvas.height > 30) scale = Math.max(1, Math.round((scale * 16) / canvas.height * 1.4));
  const c = mk(canvas.width * scale + 12, canvas.height * scale + 12), x = c.getContext("2d");
  x.imageSmoothingEnabled = false; x.fillStyle = bg; x.fillRect(0, 0, c.width, c.height);
  x.drawImage(canvas, 6, 6, canvas.width * scale, canvas.height * scale);
  return c.toDataURL();
}

// ---------- Perro (14x12), dos cuadros ----------
const DOG_ART = [
  [".......OO.....", "......ObbO....", ".OO..ObbbbO...", "ObbO.ObObbO...", ".ObbOObbbbOO..", "..ObbbbbbbbbO.", "..ObbbbbbbbbbO", "..ObbbbbbbbbO.", "...ObbOOObbO..", "...ObO...ObO..", "...OO....OO...", ".............."],
  [".......OO.....", "......ObbO....", "OO...ObbbbO...", "ObO..ObObbO...", ".ObbOObbbbOO..", "..ObbbbbbbbbO.", "..ObbbbbbbbbbO", "..ObbbbbbbbbO.", "..ObbO..ObbO..", "..ObO....ObO..", "..OO......OO..", ".............."],
].map((rows) => spriteFrom(rows, { b: "#8b5a2b" }));
