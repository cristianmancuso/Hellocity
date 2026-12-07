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
  if (t.map === S.map) return t;
  const m = MAPS[S.map];
  if (S.map !== "city") { // salir del edificio
    for (let j = 0; j < m.h; j++) for (let i = 0; i < m.w; i++) if (m.grid[j][i] === "E") return { x: i + 0.5, y: j + 0.5, label: "Salida", exit: true, final: t };
    return null;
  }
  const b = BUILDINGS.find((k) => k.id === t.map && k.door);
  return b ? { x: b.door[0] + 0.5, y: b.door[1] + 0.5, label: `${t.label} (${b.label || b.id})`, final: t } : null;
}
const _drawGuide = draw;
draw = function () {
  _drawGuide();
  if (!S.guide || busy || !S.tutDone) return;
  const p = guidePoint(); if (!p) return;
  const m = MAPS[S.map], fx = S.inCar ? S.carX : S.x, fy = S.inCar ? S.carY : S.y;
  let cx = fx * TS - (VW * TS) / 2, cy = fy * TS - (VH * TS) / 2;
  cx = m.w <= VW ? (m.w * TS - VW * TS) / 2 : Math.max(0, Math.min(cx, m.w * TS - VW * TS));
  cy = m.h <= VH ? (m.h * TS - VH * TS) / 2 : Math.max(0, Math.min(cy, m.h * TS - VH * TS));
  const W = VW * TS, H = VH * TS, t = performance.now(), bob = Math.sin(t / 220) * 2;
  const X = p.x * TS - cx, Y = p.y * TS - cy;
  ctx.setTransform(2, 0, 0, 2, 0, 0);
  const near = Math.hypot(p.x - fx, p.y - fy) < 1.6;
  if (X > 8 && X < W - 8 && Y > 14 && Y < H - 8) {
    if (!near) { // flecha que rebota sobre el objetivo
      const y0 = Y - 22 + bob;
      ctx.fillStyle = "#ffcd75"; ctx.strokeStyle = "#1a1c2c"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(X - 5, y0); ctx.lineTo(X + 5, y0); ctx.lineTo(X, y0 + 7); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(X, Y + 5, 7 + bob, 3 + bob / 3, 0, 0, 7); ctx.strokeStyle = "rgba(255,205,117,.8)"; ctx.stroke();
    }
  } else { // fuera de la pantalla: flecha en el borde apuntando hacia allá
    const px0 = fx * TS - cx, py0 = fy * TS - cy, a = Math.atan2(Y - py0, X - px0);
    const r = Math.min((W / 2 - 16) / Math.abs(Math.cos(a) || 1e-6), (H / 2 - 16) / Math.abs(Math.sin(a) || 1e-6));
    const ex = W / 2 + Math.cos(a) * r, ey = H / 2 + Math.sin(a) * r;
    ctx.save(); ctx.translate(ex, ey); ctx.rotate(a);
    ctx.fillStyle = "#ffcd75"; ctx.strokeStyle = "#1a1c2c"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(9 + bob, 0); ctx.lineTo(-4 + bob, -7); ctx.lineTo(-1 + bob, 0); ctx.lineTo(-4 + bob, 7); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    ctx.font = "bold 7px sans-serif"; ctx.textAlign = "center";
    const tw = ctx.measureText(p.label).width / 2 + 4, lx = Math.max(tw, Math.min(W - tw, ex - Math.cos(a) * (tw + 10))), ly = Math.max(10, Math.min(H - 6, ey - Math.sin(a) * 14));
    ctx.lineWidth = 2.5; ctx.strokeStyle = "rgba(26,28,44,.85)"; ctx.strokeText(p.label, lx, ly); ctx.fillStyle = "#fff"; ctx.fillText(p.label, lx, ly);
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
};
// botón para apagar/prender la guía
addHudButton("btn-guide", "🧭", "Guía: flecha al próximo objetivo (on/off)", () => { S.guide = !S.guide; save(); toast(S.guide ? "🧭 Guía activada" : "🧭 Guía desactivada", 1500); });
