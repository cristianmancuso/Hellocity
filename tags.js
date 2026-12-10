// =============== Cartelito en los pies: qué practicás con cada persona ===============
const TAGS = {
  teacher: "🍎 Lecciones", lisa: "🏡 Vecinos", jake: "🐶 Mascotas", paula: "🐾 Animales", fire: "🚒 Emergencias",
  barista: "☕ Pedir café", cashier: "🛒 Comprar", vinny: "🗽 Hablar rápido", wendy: "🌦️ El clima",
  rita: "📰 Noticias", lee: "🏙️ La ciudad", dana: "📦 Direcciones", taxi: "🚕 Ir a lugares", tex: "🤠 Acentos",
  emma: "📚 Estudiar", carlos: "🌎 Aprender juntos", holly: "🎉 Fiestas", charlie: "📱 Chatear",
  coach: "⚽ Deportes", coachv: "💪 Verbos", books: "📖 Leer", pharma: "💊 Salud", shop: "👕 Ropa",
  gamer: "🎮 Juegos", chef: "🍔 Comida", agent: "✈️ Viajes", mike: "🔧 Autos", rosa: "⛽ Nafta",
  pumpjob: "💼 Trabajo", tourist: "🗺️ Indicaciones", bus: "🚌 Transporte", grey: "🔍 Misterios",
  mayor: "🏛️ Alcalde", cinema: "🎬 Cine", nightowl: "🌙 La noche", nina: "👧 Charlar",
};
function npcTag(n) {
  if (n.id.startsWith("ch_")) { const c = CAPS.find((k) => "ch_" + k.host === n.id); return c && `${c.icon} Capítulo: ${c.place}`; }
  return TAGS[n.id];
}
const _drawTags = draw;
draw = function () {
  _drawTags();
  const ctx = ovCtx();
  if (busy || juniorMode()) return;
  const { cx, cy, x, y } = cameraPosition(), W = VW * TS, H = VH * TS;
  let closest, distance = 3.5;
  for (const npc of npcsOn(S.map)) {
    const nx = npc.x + 0.5, ny = npc.y + 0.5, X = nx * TS - cx, Y = ny * TS - cy;
    if (X < 7 || X > W - 7 || Y < 8 || Y > H + 10) continue;
    const target = visibleGuide?.x === nx && visibleGuide?.y === ny, fresh = npc.hasNew?.(S);
    if (fresh && !target) drawMapBadge(ctx, X, Math.max(9, Y - 24), "!");
    const d = Math.hypot(nx - x, ny - y), tag = npcTag(npc);
    if (tag && d < distance) { closest = { X, Y, tag }; distance = d; }
  }
  if (!closest || S.inCar) return;
  ctx.font = "800 6.6px Nunito, system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  const w = ctx.measureText(closest.tag).width + 10;
  const X = Math.max(w / 2 + 3, Math.min(W - w / 2 - 3, closest.X)), Y = Math.min(H - 8, closest.Y + 15);
  ctx.fillStyle = "#fff8e4"; ctx.strokeStyle = "#345148"; ctx.lineWidth = 0.65;
  ctx.beginPath(); ctx.roundRect(X - w / 2, Y - 5.5, w, 11, 4); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#253b31"; ctx.fillText(closest.tag, X, Y + 0.4);
};
