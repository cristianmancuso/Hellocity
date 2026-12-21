// ---------- Interfaz más simple para aprender ----------
// 1) Barra de arriba: solo 5 botones con nombre; el resto va al menú ☰
const UI_MAIN = [["btn-quests", "Misiones"], ["btn-dict", "Cuaderno"], ["btn-review", "Repasar"], ["btn-eng", "Mi inglés"], ["btn-help", "Ayuda"]];
(function buildHud() {
  const bar = document.querySelector(".hud-right"); if (!bar) return;
  const menu = document.createElement("div"); menu.id = "ui-menu"; menu.className = "hidden";
  const menuList = document.createElement("div"); menuList.className = "ui-menu-list"; menu.append(menuList);
  const game = $("game"), links = game.querySelector(".foot");
  const touchLayout = matchMedia("(any-pointer: coarse), (max-width: 680px)");
  const tog = document.createElement("button"); tog.id = "btn-menu"; tog.textContent = "☰"; tog.dataset.nm = "Más"; tog.classList.add("ui-main");
  tog.setAttribute("aria-label", "Más opciones");
  tog.setAttribute("aria-controls", menu.id);
  const setMenu = (open) => {
    menu.classList.toggle("hidden", !open);
    tog.setAttribute("aria-expanded", open);
  };
  setMenu(false);
  bar.addEventListener("click", (e) => {
    if (!busy || !e.target.closest("button, .ui-row") || e.target.closest("#btn-menu, .foot")) return;
    e.stopPropagation();
    setMenu(false);
    toast("Cerrá la actividad actual para usar este botón.", 2600);
  }, true);
  tog.onclick = (e) => { e.stopPropagation(); setMenu(menu.classList.contains("hidden")); };
  const mainIds = UI_MAIN.map((m) => m[0]);
  [...bar.querySelectorAll("button")].forEach((b) => {
    if (mainIds.includes(b.id)) return;
    const row = document.createElement("div"); row.className = "ui-row";
    const tip = (b.dataset.tip || b.title || "").replace(/\s*\(.\)$/, "");
    const lab = document.createElement("span"); lab.textContent = tip; row.append(b, lab);
    row.onclick = (e) => { if (!b.contains(e.target)) b.click(); setMenu(false); };
    b.addEventListener("click", () => setMenu(false));
    menuList.appendChild(row);
  });
  UI_MAIN.forEach(([id, nm]) => { const b = $(id); if (!b) return; b.classList.add("ui-main"); b.dataset.nm = nm; b.setAttribute("aria-label", nm); bar.appendChild(b); });
  bar.append(tog, menu);
  const moveLinks = () => {
    if (touchLayout.matches && !game.classList.contains("is-intro")) menu.append(links);
    else if (links.parentElement !== game) game.append(links);
  };
  moveLinks();
  touchLayout.addEventListener("change", moveLinks);
  new MutationObserver(moveLinks).observe(game, { attributes: true, attributeFilter: ["class"] });
  document.addEventListener("click", (e) => { if (!menu.contains(e.target)) setMenu(false); });
  bar.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !menu.classList.contains("hidden")) { e.stopPropagation(); setMenu(false); tog.focus(); }
  });
  // botones que se agreguen después van al menú
  addHudButton = function (id, text, title, fn) {
    const b = document.createElement("button"); b.id = id; b.title = title; b.textContent = text; b.onclick = () => { if (!busy) fn(); };
    const row = document.createElement("div"); row.className = "ui-row"; const lab = document.createElement("span"); lab.textContent = title.replace(/\s*\(.\)$/, ""); row.append(b, lab); row.onclick = (e) => { if (!b.contains(e.target)) b.click(); setMenu(false); }; menuList.appendChild(row);
  };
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
    UI_KW_RE.lastIndex = 0;
    if (!UI_KW_RE.test(n.nodeValue)) return;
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

// La gente también te dice adónde ir al terminar de hablar.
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
    const who = t.label.replace(/ \(.*\)$/, ""), key = who + "@" + t.map + "|" + (S.hist ? Object.keys(S.hist).length : 0);
    if (who === npc.name.replace(/ \(.*\)/, "") || key === uiLastHint) return; uiLastHint = key;
    const [en, es] = uiWhere(t);
    const line = `Now go talk to ${who}. ${who} is ${t.map !== "city" ? "in " : ""}${en}.`;
    say(line, npc.voice);
    toast(`<b>${npc.name.replace(/ \(.*\)/, "")}:</b> "${line}"<br><small>👉 Ahora andá a hablar con ${who}, ${t.map !== "city" ? "en" : ""} ${es}.</small>`.replace(" en cerca", " cerca").replace(/\bde el\b/g, "del"), 6000);
  }, 300);
  return r;
};

// 7) Puertas más fáciles: si empujás hacia arriba contra el frente, al lado de la puerta, entrás igual
const _updUI = update;
update = function (dt) {
  if (!busy && S.map === "city" && !S.inCar && movementDirection() === "up") {
    const tx = Math.floor(S.x), ty = Math.floor(S.y - 0.5);
    const b = BUILDINGS.find((k) => k.door && ROOMS[k.id] && k.door[1] === ty && Math.abs(k.door[0] - tx) <= 1 && tx >= k.x && tx < k.x + k.w);
    if (b && Math.floor(S.x) !== b.door[0] && S.y - ty < 1.25) { useDoor(b); return; }
  }
  return _updUI(dt);
};
