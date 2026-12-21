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
$("btn-level")?.closest(".ui-row")?.remove();
const pj = $("play-junior"); if (pj) pj.style.display = "none";

function missionPanel() {
  const target = levelTarget();
  const levels = LEVELS.map(level => {
    const tasks = levelReqs(level);
    const count = tasks.filter(([, done]) => done(S)).length;
    return `<details ${target === level ? "open" : ""}>
      <summary>${S.cert?.[level.id] ? "✅" : "📚"} ${level.name} · ${count}/${tasks.length}</summary>
      <ul class="quests">${tasks.map(([label, done]) => `<li>${done(S) ? "✅" : "⬜"} ${label}</li>`).join("")}
      <li>${S.cert?.[level.id] ? "✅" : levelReady(level) && level === target ? "👉" : "🔒"} Examen ${level.id} en Mi inglés</li></ul>
    </details>`;
  }).join("");
  const other = QUESTS.filter(q => !/^(Lección \d+:|⭐ Extra: aprobá el examen)/.test(q.text));
  return `<h2>📋 Misiones</h2><p>${$("goal").textContent}</p>${levels}
    <details ${chNow() <= 8 ? "open" : ""}><summary>Historia de la ciudad y extras</summary>
    <ul class="quests">${other.map(q => `<li class="${q.done(S) ? "done" : ""}">${q.done(S) ? "✅" : "⬜"} ${q.text}</li>`).join("")}</ul></details>`;
}

const courseHud = hud;
hud = function () {
  courseHud();
  if (juniorMode() || !S.started) return;
  const level = levelTarget();
  if (!level) {
    $("goal").textContent = "🎓 C1 aprobado · Completaste el curso. Podés seguir con los extras y repasos.";
  } else if (chNow() > 8 && levelReady(level)) {
    $("goal").textContent = "📝 Rendí el examen " + level.id + " en Mi inglés.";
  } else if (lessonDue() && !S.cert?.A2) {
    $("goal").textContent = "📚 Escuela · " + lessonDue().title + " con Ms. Johnson";
  }
};
