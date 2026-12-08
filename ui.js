// ---------- Interfaz más simple para aprender ----------
// 1) Barra de arriba: solo 5 botones con nombre; el resto va al menú ☰
const UI_MAIN = [["btn-quests", "Misiones"], ["btn-dict", "Cuaderno"], ["btn-review", "Repasar"], ["btn-eng", "Mi inglés"], ["btn-help", "Ayuda"]];
(function buildHud() {
  const bar = document.querySelector(".hud-right"); if (!bar) return;
  const menu = document.createElement("div"); menu.id = "ui-menu"; menu.className = "hidden";
  const tog = document.createElement("button"); tog.id = "btn-menu"; tog.textContent = "☰"; tog.dataset.nm = "Más"; tog.classList.add("ui-main");
  tog.onclick = (e) => { e.stopPropagation(); menu.classList.toggle("hidden"); };
  const mainIds = UI_MAIN.map((m) => m[0]);
  [...bar.querySelectorAll("button")].forEach((b) => {
    if (mainIds.includes(b.id)) return;
    const row = document.createElement("div"); row.className = "ui-row";
    const tip = (b.dataset.tip || b.title || "").replace(/\s*\(.\)$/, "");
    const lab = document.createElement("span"); lab.textContent = tip; row.append(b, lab);
    row.onclick = (e) => { if (e.target !== b) b.click(); menu.classList.add("hidden"); };
    b.addEventListener("click", () => menu.classList.add("hidden"));
    menu.appendChild(row);
  });
  UI_MAIN.forEach(([id, nm]) => { const b = $(id); if (!b) return; b.classList.add("ui-main"); b.dataset.nm = nm; bar.appendChild(b); });
  bar.append(tog, menu);
  document.addEventListener("click", (e) => { if (!menu.contains(e.target)) menu.classList.add("hidden"); });
  // botones que se agreguen después van al menú
  addHudButton = function (id, text, title, fn) {
    const b = document.createElement("button"); b.id = id; b.title = title; b.textContent = text; b.onclick = () => { if (!busy) fn(); };
    const row = document.createElement("div"); row.className = "ui-row"; const lab = document.createElement("span"); lab.textContent = title.replace(/\s*\(.\)$/, ""); row.append(b, lab); row.onclick = (e) => { if (e.target !== b) b.click(); menu.classList.add("hidden"); }; menu.appendChild(row);
  };
})();

// 2) Objetivo destacado: "👉 Ahora: …"
(function goalCard() {
  const g = $("goal"); if (!g) return;
  const fix = () => { const t = g.textContent; if (t.startsWith("🎯 ")) g.textContent = "👉 Ahora: " + t.slice(3); };
  new MutationObserver(fix).observe(g, { childList: true, characterData: true, subtree: true }); fix();
})();

// 3) Progreso que se ve: frases aprendidas y racha de días
(function progress() {
  const left = document.querySelector(".hud-left"); if (!left) return;
  const p = document.createElement("span"); p.id = "ui-prog"; left.insertBefore(p, $("combo"));
  const upd = () => {
    const n = Object.keys(S.phrases || {}).length, st = S.streak || 0;
    p.innerHTML = `<b>📖 ${n}</b> ${n === 1 ? "frase" : "frases"}` + (st ? ` <b class="fire">🔥 ${st}</b> ${st === 1 ? "día" : "días"}` : "");
  };
  upd(); setInterval(upd, 1500);
})();

// 4) Diálogo: inglés grande, palabras clave resaltadas y tocables
const UI_KW = [...new Set(ALL_WORDS)].filter((w) => w.length > 2).sort((a, b) => b.length - a.length);
const UI_KW_RE = new RegExp(`\\b(${UI_KW.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\b`, "gi");
function uiMarkWords(el) {
  if (!el || el.dataset.kw) return; el.dataset.kw = 1;
  const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [];
  for (let n; (n = w.nextNode()); ) nodes.push(n);
  nodes.forEach((n) => {
    if (!UI_KW_RE.test(n.nodeValue)) return; UI_KW_RE.lastIndex = 0;
    const span = document.createElement("span");
    span.innerHTML = n.nodeValue.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]).replace(UI_KW_RE, '<b class="kw" title="Tocá para escucharla">$1</b>');
    n.replaceWith(...span.childNodes);
  });
  el.querySelectorAll(".kw").forEach((k) => (k.onclick = (e) => { e.stopPropagation(); say(k.textContent, { rate: 0.8 }); }));
}
const _showNodeUI = showNode;
showNode = function (id) { const r = _showNodeUI(id); uiMarkWords(document.querySelector("#dialog .d-say")); return r; };

// 5) Sin Charlie: su chat libre respondía sin sentido
(function noCharlie() {
  const i = NPCS.findIndex((n) => n.id === "charlie"); if (i >= 0) NPCS.splice(i, 1);
  Object.values(MEET).forEach((ids) => { const k = ids.indexOf("charlie"); if (k >= 0) ids.splice(k, 1); });
})();

// 6) Sin marcador fijo: la gente te dice adónde ir (la flecha 🧭 se puede prender desde el menú)
const uiGuideOff = () => { if (!S.guideV2) { S.guide = false; S.guideV2 = true; } }; uiGuideOff(); setInterval(uiGuideOff, 1000);
const UI_PLACE = { h1: ["my house", "tu casa"], h2: ["the pink house", "la casa rosa"], h3: ["the yellow house", "la casa amarilla"], apts: ["the apartments", "los departamentos"],
  school: ["the school", "la escuela"], bank: ["the bank", "el banco"], library: ["the library", "la biblioteca"], coffee: ["the coffee shop", "la cafetería"],
  super: ["the supermarket", "el súper"], diner: ["the diner", "el diner"], garage: ["the garage", "el taller"], cityhall: ["City Hall", "la municipalidad"] };
function uiWhere(t) {
  if (t.map !== "city") { const p = UI_PLACE[t.map]; const b = BUILDINGS.find((k) => k.id === t.map); return p || (b?.label ? [b.label.toLowerCase(), b.label.toLowerCase()] : ["that building", "ese edificio"]); }
  let best = null, d = 1e9; BUILDINGS.forEach((b) => { const dd = Math.hypot(b.x + b.w / 2 - t.x, b.y + b.h / 2 - t.y); if (dd < d) { d = dd; best = b; } });
  const p = best && (UI_PLACE[best.id] || (best.label && [best.label.toLowerCase(), best.label.toLowerCase()]));
  return p ? ["near " + p[0], "cerca de " + p[1]] : ["outside, in the city", "afuera, en la ciudad"];
}
let uiLastHint = "";
const _closeDialogUI = closeDialog;
closeDialog = function () {
  const npc = DLG?.npc; const r = _closeDialogUI();
  setTimeout(() => {
    if (busy || !S.tutDone || !npc) return;
    const t = guideTarget(); if (!t) return;
    const who = t.label, key = who + "@" + t.map + "|" + (S.hist ? Object.keys(S.hist).length : 0);
    if (who === npc.name.replace(/ \(.*\)/, "") || key === uiLastHint) return; uiLastHint = key;
    const [en, es] = uiWhere(t);
    const line = `Now go talk to ${who}. ${who} is ${t.map !== "city" ? "in " : ""}${en}.`;
    say(line, npc.voice);
    toast(`<b>${npc.name.replace(/ \(.*\)/, "")}:</b> "${line}"<br><small>👉 Ahora andá a hablar con ${who}, ${t.map !== "city" ? "en" : ""} ${es}.</small>`.replace(" en cerca", " cerca"), 6000);
  }, 300);
  return r;
};

// 7) Puertas más fáciles: si empujás hacia arriba contra el frente, al lado de la puerta, entrás igual
const _updUI = update;
update = function (dt) {
  if (!busy && S.map === "city" && !S.inCar && held.has("up")) {
    const tx = Math.floor(S.x), ty = Math.floor(S.y - 0.5);
    const b = BUILDINGS.find((k) => k.door && ROOMS[k.id] && k.door[1] === ty && Math.abs(k.door[0] - tx) <= 1 && tx >= k.x && tx < k.x + k.w);
    if (b && Math.floor(S.x) !== b.door[0] && S.y - ty < 1.25) { const g = MAPS[b.id].grid, ey = g.length - 1, ex = g[ey].indexOf("E"); goTo(b.id, ex + 0.5, ey - 0.4, "up"); return; }
  }
  return _updUI(dt);
};
