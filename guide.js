// =============== Guía: una flecha que te lleva al próximo lugar de la historia ===============
S.guide = S.guide !== false;
// a quién (o adónde) tenés que ir ahora: { map, x, y, label }
function guideTarget() {
  const n = chNow();
  const npcT = (id) => { const p = NPCS.find((k) => k.id === id); return p && { map: p.map, x: p.x + 0.5, y: p.y + 0.5, label: p.name.replace(/ \(.*\)/, "") }; };
  const bT = (id, label) => { const b = BUILDINGS.find((k) => k.id === id); return b && { map: ROOMS[id] ? id : "city", x: b.door[0] + 0.5, y: ROOMS[id] ? 3 : b.door[1] + 0.5, label, bld: id }; };
  if (n === 0) return npcT("teacher");
  const c = CAPS[n - 1]; if (!c) return null;
  const host = () => npcT("ch_" + c.host);
  if (!vocDone(S, c)) return host();
  for (const e of c.extra || []) {
    if (e.done(S)) continue;
    if (e.meet) { // la persona más cercana que todavía no conociste
      const left = MEET[c.id].filter((id) => !S.hist?.met?.[id]).map(npcT).filter(Boolean);
      left.sort((a, b) => (a.map === S.map ? 0 : 1) - (b.map === S.map ? 0 : 1) || Math.hypot(a.x - S.x, a.y - S.y) - Math.hypot(b.x - S.x, b.y - S.y));
      if (left[0]) return left[0];
      continue;
    }
    if (/COFFEE/.test(e.text)) return npcT("barista") || bT("coffee", "COFFEE");
    if (/MARKET/.test(e.text)) return npcT("cashier") || bT("super", "MARKET");
    if (/Mike/.test(e.text)) return npcT("mike");
    if (/GAS/.test(e.text)) return npcT("rosa");
  }
  return host();
}
// si la persona está en otro lugar, primero te lleva a la puerta (o a la salida)
function guidePoint() {
  const t = guideTarget(); if (!t) return null;
  if (t.map === S.map) {
    if (t.map === "school" && t.label.startsWith("Ms. Johnson")) return { ...t, teacherDesk: true };
    return t;
  }
  const m = MAPS[S.map];
  if (S.map !== "city") { // salir del edificio
    for (let j = 0; j < m.h; j++) for (let i = 0; i < m.w; i++) if (m.grid[j][i] === "E") return { x: i + 0.5, y: j + 0.5, label: "Salida", exit: true, final: t };
    return null;
  }
  const b = BUILDINGS.find((k) => k.id === t.map && k.door);
  if (!b) return null;
  const place = b.label || b.id;
  const label = place.toLowerCase() === t.label.toLowerCase() ? t.label : `${t.label} (${place})`;
  return { x: b.door[0] + 0.5, y: b.door[1] + 0.5, label, door: true, final: t };
}
let savedRoute;
function walkingRoute(target) {
  const map = MAPS[S.map], { w, h, grid } = map;
  const x = Math.floor(S.x), y = Math.floor(S.y);
  if (x < 0 || y < 0 || x >= w || y >= h) return [];
  const start = y * w + x, endX = Math.floor(target.x), endY = Math.floor(target.y);
  const exact = target.door || target.exit;
  const key = [start, target.x, target.y, exact, target.shelf].join("|");
  if (savedRoute?.map === map && savedRoute.key === key && performance.now() < savedRoute.until) return savedRoute.path;

  const queue = [start], previous = new Int32Array(w * h).fill(-1);
  const npcs = npcsOn(S.map), walls = S.map === "city" ? SOLID_CITY : SOLID_ROOM;
  const directions = Object.values(DIRV);
  previous[start] = start;
  const arrived = (tx, ty) => {
    if (exact) return tx === endX && ty === endY;
    if (target.teacherDesk) return ty === 4 && tx >= 5 && tx <= 7;
    if (target.shelf) return Math.abs(tx - endX) + Math.abs(ty - endY) === 1;
    return Math.hypot(tx + 0.5 - target.x, ty + 0.5 - target.y) <= 1.4;
  };
  let goal = -1;
  for (let i = 0; i < queue.length; i++) {
    const cell = queue[i], cx = cell % w, cy = Math.floor(cell / w);
    if (arrived(cx, cy)) { goal = cell; break; }
    for (const [dx, dy] of directions) {
      const nx = cx + dx, ny = cy + dy, next = ny * w + nx;
      const tile = grid[ny]?.[nx];
      if (!tile || previous[next] !== -1 || walls.includes(tile)) continue;
      if ((tile === "D" || tile === "E") && !(exact && arrived(nx, ny))) continue;
      if (npcs.some((n) => Math.abs(n.x - nx) < 0.75 && Math.abs(n.y + 0.2 - ny) < 0.5)) continue;
      previous[next] = cell;
      queue.push(next);
    }
  }
  const path = [];
  while (goal !== -1 && goal !== start) {
    path.push({ x: (goal % w) + 0.5, y: Math.floor(goal / w) + 0.5 });
    goal = previous[goal];
  }
  path.reverse();
  savedRoute = { map, key, path, until: performance.now() + 1000 };
  return path;
}
function drawWalkingRoute(ctx, path, cx, cy, W, H) {
  ctx.fillStyle = "#ffdc86"; ctx.strokeStyle = "#284137"; ctx.lineWidth = 0.95;
  for (const point of path) {
    const x = point.x * TS - cx, y = point.y * TS - cy;
    if (x < 4 || y < 4 || x > W - 4 || y > H - 4) continue;
    const ahead = (S.y - point.y) * TS;
    if (Math.abs(point.x - S.x) * TS < 7 && ahead >= -2 && ahead < 23) continue;
    ctx.beginPath(); ctx.arc(x, y, 2.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }
}
const _drawGuide = draw;
let visibleGuide = null;
draw = function () {
  _drawGuide();
  visibleGuide = null;
  const ctx = ovCtx();
  if (!S.guide || busy || !S.tutDone) return;
  const p = guidePoint(); if (!p) return;
  const { cx, cy, x: fx, y: fy } = cameraPosition();
  const W = VW * TS, H = VH * TS, bob = reducedMotion.matches ? 0 : Math.sin(performance.now() / 240) * 1.5;
  const X = p.x * TS - cx, Y = p.y * TS - cy;
  const path = S.inCar ? [] : walkingRoute(p);
  drawWalkingRoute(ctx, path, cx, cy, W, H);
  const near = Math.hypot(p.x - fx, p.y - fy) < 1.6;
  if (X > 8 && X < W - 8 && Y > 14 && Y < H - 8) {
    if (!near) { // flecha que rebota sobre el objetivo
      visibleGuide = p;
      if (!p.exit) drawMapBadge(ctx, X, Math.max(10, Y - 25 + bob), "!");
      ctx.beginPath(); ctx.ellipse(X, Y + 5, 7 + bob, 3, 0, 0, Math.PI * 2);
      ctx.strokeStyle = "#263b32"; ctx.lineWidth = 2.2; ctx.stroke();
      ctx.strokeStyle = "#ffda89"; ctx.lineWidth = 1; ctx.stroke();
    }
  } else { // fuera de la pantalla: flecha en el borde apuntando hacia allá
    const px0 = fx * TS - cx, py0 = fy * TS - cy;
    const next = path.find((point) => point.x * TS - cx < 12 || point.x * TS - cx > W - 12 || point.y * TS - cy < 12 || point.y * TS - cy > H - 12);
    const a = next ? Math.atan2(next.y - fy, next.x - fx) : Math.atan2(Y - py0, X - px0);
    const r = Math.min((W / 2 - 16) / Math.abs(Math.cos(a) || 1e-6), (H / 2 - 16) / Math.abs(Math.sin(a) || 1e-6));
    const ex = W / 2 + Math.cos(a) * r, ey = H / 2 + Math.sin(a) * r;
    ctx.save(); ctx.translate(ex, ey); ctx.rotate(a);
    ctx.fillStyle = "#ffcd75"; ctx.strokeStyle = "#1a1c2c"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(9 + bob, 0); ctx.lineTo(-4 + bob, -7); ctx.lineTo(-1 + bob, 0); ctx.lineTo(-4 + bob, 7); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    ctx.font = "800 7px Nunito, system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
    const tw = ctx.measureText(p.label).width / 2 + 4, lx = Math.max(tw, Math.min(W - tw, ex - Math.cos(a) * (tw + 10))), ly = Math.max(10, Math.min(H - 6, ey - Math.sin(a) * 14));
    ctx.lineWidth = 2.5; ctx.strokeStyle = "rgba(26,28,44,.85)"; ctx.strokeText(p.label, lx, ly); ctx.fillStyle = "#fff"; ctx.fillText(p.label, lx, ly);
  }
};
function drawMapBadge(ctx, x, y, text) {
  ctx.fillStyle = "#ffe3a0"; ctx.strokeStyle = "#284137"; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.roundRect(x - 5.5, y - 5.5, 11, 11, 3); ctx.fill(); ctx.stroke();
  ctx.font = "800 8px Nunito, system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillStyle = "#284137"; ctx.fillText(text, x, y + 0.3);
}
// botón para apagar/prender la guía
addHudButton("btn-guide", "🧭", "Guía: flecha al próximo objetivo (on/off)", () => { S.guide = !S.guide; save(); toast(S.guide ? "🧭 Guía activada" : "🧭 Guía desactivada", 1500); });
