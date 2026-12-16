// =============== Una sola historia para todos: de Inicio a C1 ===============
// Ya no se elige nivel ni hay aventura aparte para nenes: todos arrancan desde cero
// y la ayuda en español se retira sola a medida que aprobás exámenes.
//   Inicio y A1 → todo traducido (🌱) · A2 y B1 → tocás para ver el español (🌿) · B2 y C1 → solo inglés (🌳)
const autoEng = () => ({ "Pre-A1": "cero", A1: "cero", A2: "poco", B1: "poco" }[cefr()] || "bien");
function syncEng() {
  if (juniorMode()) return;
  const e = autoEng();
  if (S.eng !== e) { const was = S.eng; S.eng = e; S.subs = e !== "bien"; if (was) toast(e === "poco" ? "🌿 Subiste de nivel: ahora el español aparece solo si lo tocás." : "🌳 Nivel avanzado: desde ahora todo es en inglés.", 3500); }
}
askLevel = function (then) { syncEng(); save(); if (S.eng === "cero" && !S.firstSteps) firstSteps(then); else then?.(); };
const _hudUnify = hud;
hud = function () { syncEng(); return _hudUnify.apply(this, arguments); };
const _showNodeUnify = showNode;
showNode = function (id) { syncEng(); return _showNodeUnify(id); };
$("btn-level")?.remove();
const pj = $("play-junior"); if (pj) pj.style.display = "none";
