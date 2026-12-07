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
  if (busy) return;
  const m = MAPS[S.map], fx = S.inCar ? S.carX : S.x, fy = S.inCar ? S.carY : S.y;
  let cx = fx * TS - (VW * TS) / 2, cy = fy * TS - (VH * TS) / 2;
  cx = m.w <= VW ? (m.w * TS - VW * TS) / 2 : Math.max(0, Math.min(cx, m.w * TS - VW * TS));
  cy = m.h <= VH ? (m.h * TS - VH * TS) / 2 : Math.max(0, Math.min(cy, m.h * TS - VH * TS));
  ctx.setTransform(2, 0, 0, 2, 0, 0);
  ctx.font = "bold 5.5px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  npcsOn(S.map).forEach((n) => {
    const tag = npcTag(n); if (!tag) return;
    const d = Math.hypot(n.x + 0.5 - fx, n.y + 0.5 - fy), isNew = n.hasNew?.(S);
    if (!isNew && d > 4) return; // solo los que tienen "!" o los que están cerca
    const X = Math.round(n.x * TS + 8 - cx), Y = Math.round(n.y * TS + 21 - cy), w = ctx.measureText(tag).width + 8;
    ctx.globalAlpha = isNew || d < 2.5 ? 1 : 0.75;
    ctx.fillStyle = isNew ? "rgba(255,205,117,.95)" : "rgba(255,255,255,.9)";
    ctx.strokeStyle = "rgba(26,28,44,.55)"; ctx.lineWidth = 0.6;
    ctx.beginPath(); ctx.roundRect(X - w / 2, Y - 4.5, w, 9, 4.5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#1a1c2c"; ctx.fillText(tag, X, Y + 0.3);
  });
  ctx.globalAlpha = 1; ctx.textBaseline = "alphabetic"; ctx.setTransform(1, 0, 0, 1, 0, 0);
};
