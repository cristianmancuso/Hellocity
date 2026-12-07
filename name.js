// ---------- Nombre del personaje ----------
const pname = () => (S.pname || "Alex").trim() || "Alex";
// textos en femenino si elegiste "chica"
const FEM = [[/\byoung man\b/g, "young lady"], [/\b(E|e)stás enfermo\b/g, "$1stás enferma"], [/\bbuen trabajador\b/g, "buena trabajadora"],[/\b(B|b)ienvenido\b/g, "$1ienvenida"], [/¿Sos nuevo\b/g, "¿Sos nueva"], [/¿Listo\b/g, "¿Lista"], [/(E|e)stoy listo\b/g, "$1stoy lista"],
  [/(E|e)stás listo\b/g, "$1stás lista"], [/¡Encantado también!/g, "¡Encantada también!"], [/\b(E|e)ncantado\b(?! también)/g, "$1ncantada"],
  [/estás cansado\b/g, "estás cansada"], [/estoy cansado\b/g, "estoy cansada"], [/estoy ocupado\b/g, "estoy ocupada"],
  [/(S|s)os un gran amigo\b/g, "$1os una gran amiga"], [/Sos un héroe\b/g, "Sos una heroína"], [/Sos un gran trabajador\b/g, "Sos una gran trabajadora"],
  [/te doy, amigo\?/g, "te doy, amiga?"], [/Hola, mi amigo\b/g, "Hola, mi amiga"], [/mejor amigo!/g, "mejor amiga!"], [/¡Hola, vecino!/g, "¡Hola, vecina!"]];
const isFem = () => S.gender === "chica";
const withName = (t) => { if (typeof t !== "string") return t; if (pname() !== "Alex") t = t.replace(/\bAlex\b/g, pname()); if (isFem()) for (const [a, b] of FEM) t = t.replace(a, b); return t; };
// voz: lo que dicen los personajes usa tu nombre
const _sayN = say;
say = function (text, ...a) { return _sayN(withName(text), ...a); };
// pantalla: cualquier texto visible con "Alex" pasa a tu nombre
function nameWalk(root) {
  if ((pname() === "Alex" && !isFem()) || !root) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let n; (n = w.nextNode()); ) { const v = withName(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; }
  root.querySelectorAll?.("[placeholder*=Alex]").forEach((e) => (e.placeholder = withName(e.placeholder)));
}
new MutationObserver((ms) => { for (const m of ms) { if (m.type === "characterData") nameWalk(m.target.parentNode); else m.addedNodes.forEach((n) => nameWalk(n.nodeType === 3 ? n.parentNode : n)); } })
  .observe(document.body, { childList: true, subtree: true, characterData: true });

function askName(then) {
  let ov = $("name-ov");
  if (!ov) {
    ov = document.createElement("div"); ov.id = "name-ov";
    ov.innerHTML = `<div class="name-card"><div class="name-emoji">👋</div><h2>¿Quién es tu personaje?</h2>
      <p class="small">Así te van a llamar todos en la ciudad.</p>
      <div class="gender"><button data-g="chico">🧑 Chico</button><button data-g="chica">👩 Chica</button></div>
      <input id="name-in" maxlength="14" autocomplete="off" spellcheck="false" placeholder="Alex">
      <div id="name-err" class="small"></div><button id="name-ok">Listo</button></div>`;
    document.body.appendChild(ov);
  }
  let g = S.gender || "chico";
  const gb = ov.querySelectorAll(".gender button"); const mark = () => gb.forEach((b) => b.classList.toggle("on", b.dataset.g === g)); mark();
  gb.forEach((b) => (b.onclick = () => { g = b.dataset.g; mark(); $("name-err").textContent = ""; }));
  const inp = $("name-in"); inp.value = S.pname || ""; ov.classList.remove("hidden"); busy = "name";
  setTimeout(() => inp.focus(), 50);
  const done = () => {
    const v = inp.value.trim().replace(/[<>"]/g, "");
    if (v && !/^[\p{L} '.-]+$/u.test(v)) { $("name-err").textContent = "Usá solo letras 🙂"; return; }
    if (!g) { $("name-err").textContent = "Elegí chico o chica 🙂"; return; }
    const old = pname(), oldG = S.gender; S.gender = g; if (oldG !== g) S.skin = `${g}-hd`; S.pname = v ? v[0].toUpperCase() + v.slice(1) : "Alex"; save();
    ov.classList.add("hidden"); busy = null; inp.onkeydown = null;
    if (old !== pname() || oldG !== g) { if ((old !== "Alex" && old !== pname()) || (oldG === "chica" && g === "chico")) return location.reload(); nameWalk(document.body); }
    then?.();
  };
  $("name-ok").onclick = done;
  inp.onkeydown = (e) => { e.stopPropagation(); if (e.key === "Enter") done(); };
}
// primera vez: nombre → tutorial → profesora
$("play").onclick = () => {
  if (S.tutDone) return startGame();
  $("intro").classList.add("hidden"); hud();
  const go = () => setTimeout(() => startTutorial(startGame), 200);
  S.pname ? go() : askName(go);
};
addHudButton("btn-name", "🪪", "Cambiar nombre", () => askName());
nameWalk(document.body);
// si cambiás chico/chica en la pantalla de inicio, los textos se actualizan
document.querySelectorAll(".pick-g").forEach((b) => { let was; b.addEventListener("pointerdown", () => (was = isFem())); b.addEventListener("click", () => setTimeout(() => (isFem() ? nameWalk(document.body) : was && location.reload()), 0)); });
// si el personaje queda adentro de algo sólido (ej. un pupitre), lo corremos al lugar libre más cercano
const _updN = update;
update = function (dt) {
  if (!busy && !S.inCar && MAPS[S.map]) {
    const inside = (x, y) => [[x - 0.3, y - 0.15], [x + 0.3, y - 0.15], [x - 0.3, y + 0.15], [x + 0.3, y + 0.15]].some(([a, b]) => solid(S.map, a, b));
    if (inside(S.x, S.y)) {
      let best = null;
      for (let r = 0.5; r <= 4 && !best; r += 0.5) for (let a = 0; a < 16 && !best; a++) {
        const x = Math.floor(S.x + Math.cos(a * Math.PI / 8) * r) + 0.5, y = Math.floor(S.y + Math.sin(a * Math.PI / 8) * r) + 0.5;
        if (!inside(x, y)) best = [x, y];
      }
      if (best) [S.x, S.y] = best;
    }
  }
  return _updN(dt);
};
// sin guardarropa: siempre el atuendo clásico
S.skin = `${S.gender || "chico"}-hd`;
