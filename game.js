// =============== Motor del juego: Ciudad (inglés de EE.UU.) ===============
const $ = (id) => document.getElementById(id);
const VW = 20, VH = 12; // vista en baldosas
const canvas = $("canvas"), ctx = canvas.getContext("2d");
canvas.width = VW * TS * 2; canvas.height = VH * TS * 2;
ctx.imageSmoothingEnabled = false;

// ---------- Guardado ----------
const SAVE_KEY = "ciudad-usa-v1";
const fresh = () => ({ map: "school", x: 6.5, y: 8.5, dir: "up", money: 30, xp: 0, level: 1, combo: 0, best: 0, lessons: {},
  list: ["milk", "egg", "apple"], cart: [], subs: true, skin: "chico-hd", gender: "chico", phrases: {}, fuel: 8, inCar: false, carX: 25.5, carY: 38.6, carDir: "left", started: false });
let S = (() => { try { return { ...fresh(), ...JSON.parse(localStorage.getItem(SAVE_KEY)) }; } catch { return fresh(); } })();
const save = () => localStorage.setItem(SAVE_KEY, JSON.stringify(S));

// ---------- Sonido y voz ----------
let AC;
function beep(f, d = 0.08, type = "square", vol = 0.05, when = 0) {
  try {
    AC = AC || new AudioContext();
    const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + when;
    o.type = type; o.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + d);
  } catch {}
}
const sfx = {
  ok: () => { beep(660, 0.08); beep(990, 0.12, "square", 0.05, 0.08); },
  bad: () => { beep(440, 0.12, "sine", 0.04); beep(370, 0.16, "sine", 0.04, 0.1); },
  quest: () => [523, 659, 784, 1046].forEach((f, i) => beep(f, 0.12, "square", 0.05, i * 0.1)),
  level: () => [392, 523, 659, 784, 1046, 1318].forEach((f, i) => beep(f, 0.1, "triangle", 0.07, i * 0.08)),
  door: () => beep(300, 0.06, "triangle"),
  honk: () => { beep(330, 0.15, "square", 0.04); beep(330, 0.15, "square", 0.04, 0.2); },
  coin: () => { beep(988, 0.05); beep(1318, 0.12, "square", 0.05, 0.05); },
};
let VOICE = null;
function pickVoice() {
  const vs = speechSynthesis.getVoices();
  VOICE = vs.find((v) => v.lang === "en-US" && /Google|Natural|Aria|Jenny|Samantha/i.test(v.name)) || vs.find((v) => v.lang === "en-US") || vs.find((v) => v.lang.startsWith("en"));
}
if ("speechSynthesis" in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
function say(text, voice = {}, queue = false) {
  if (!("speechSynthesis" in window)) return;
  if (!queue) speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/[^\p{L}\p{N}\s.,!?'’$-]/gu, ""));
  u.lang = "en-US"; if (VOICE) u.voice = VOICE; u.pitch = voice.pitch || 1; u.rate = (voice.rate || 1) * 0.92;
  speechSynthesis.speak(u);
}

// ---------- Mapas ----------
const ROADISH = "hrvxzZcY";
const gateOpen = (gt) => lessonDone(S, gt.lesson);
const MAPS = {};
function buildMaps() {
  const g = buildCity();
  GATES.forEach((gt) => gateOpen(gt) && gt.tiles.forEach(([x, y]) => (g[y][x] = "r")));
  const c = mk(CW * TS * 2, CH * TS * 2), x = c.getContext("2d");
  x.setTransform(2, 0, 0, 2, 0, 0); x.imageSmoothingQuality = "high";
  for (let j = 0; j < CH; j++) for (let i = 0; i < CW; i++) paintCityTileAI(x, g[j][i], i, j);
  drawExtrasAI(x);
  // edificios y objetos altos, ordenados de arriba hacia abajo para que se superpongan bien
  const tall = [];
  BUILDINGS.forEach((b) => tall.push({ y: b.y + b.h, f: () => drawBuildingAI(x, b) }));
  for (let j = 0; j < CH; j++) for (let i = 0; i < CW; i++) if ("TLSnYF".includes(g[j][i])) tall.push({ y: j + 1, f: () => paintCityDecorAI(x, g[j][i], i, j) });
  tall.sort((a, b) => a.y - b.y).forEach((t) => t.f());
  MAPS.city = { grid: g, w: CW, h: CH, canvas: c };
  for (const [id, room] of Object.entries(ROOMS)) {
    const grid = room.grid.map((r) => [...r]), w = grid[0].length, h = grid.length;
    const rc = mk(w * TS * 2, h * TS * 2), rx = rc.getContext("2d");
    rx.setTransform(2, 0, 0, 2, 0, 0);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) paintRoomTileK(rx, grid[j][i], i, j, room, grid);
    MAPS[id] = { grid, w, h, canvas: rc, room };
  }
}
const tileAt = (m, x, y) => MAPS[m].grid[Math.floor(y)]?.[Math.floor(x)] ?? "X";
const SOLID_CITY = "BTwFYnSpL", SOLID_ROOM = "XCKqHtmPf";
function solid(m, x, y, car) {
  const t = tileAt(m, x, y);
  if (m === "city") {
    if (car) return !ROADISH.includes(t) || t === "Y";
    if (SOLID_CITY.includes(t)) return true;
  } else if (SOLID_ROOM.includes(t)) return true;
  if (!car && npcsOn(m).some((n) => Math.abs(n.x + 0.5 - x) < 0.45 && Math.abs(n.y + 0.7 - y) < 0.35)) return true;
  return false;
}

// ---------- Personajes ----------
const CHAR = {};
const charSpr = (look) => { const k = JSON.stringify(look); return (CHAR[k] = CHAR[k] || (look.ai ? aiChar(look.ai) : look.k != null ? kenneyChar(look.k) : makeChar(look))); };
const playerLook = () => (mySkins().find((k) => k.id === S.skin) || mySkins()[0]).look;
const npcsOn = (m) => NPCS.filter((n) => n.map === m && !(n.hidden && n.hidden(S)) && !(n.dogSprite && (S.dogFollow || S.dogBack)));
const PORTRAITS = {};
function portraitOf(npc) {
  if (PORTRAITS[npc.id]) return PORTRAITS[npc.id];
  const spr = npc.item ? ITEM_SPR[npc.item] : npc.dogSprite ? aiDog(0) : charSpr(npc.look).down[0];
  return (PORTRAITS[npc.id] = portrait(spr, npc.item ? 8 : 6, npc.item ? "#c9d2dc" : "#ffcd75"));
}

// ---------- Tráfico ----------
const TRAFFIC = [
  { path: [[14.5, 10.6], [41.5, 10.6], [41.5, 33.6], [14.5, 33.6]], t: 0, color: "#b13e53", speed: 3.2 },
  { path: [[15.5, 11.6], [15.5, 32.6], [40.5, 32.6], [40.5, 11.6]], t: 20, color: "#41a6f6", speed: 2.6 },
  { path: [[14.5, 10.6], [41.5, 10.6], [41.5, 33.6], [14.5, 33.6]], t: 50, color: "#ffcd75", speed: 3 },
];
TRAFFIC.forEach((c) => { c.len = c.path.reduce((a, p, i) => { const q = c.path[(i + 1) % c.path.length]; return a + Math.abs(q[0] - p[0]) + Math.abs(q[1] - p[1]); }, 0); });
function carPos(c, t) {
  t = ((t % c.len) + c.len) % c.len;
  for (let i = 0; i < c.path.length; i++) {
    const p = c.path[i], q = c.path[(i + 1) % c.path.length], d = Math.abs(q[0] - p[0]) + Math.abs(q[1] - p[1]);
    if (t <= d) { const k = t / d; return { x: p[0] + (q[0] - p[0]) * k, y: p[1] + (q[1] - p[1]) * k, dir: q[0] > p[0] ? "right" : q[0] < p[0] ? "left" : q[1] > p[1] ? "down" : "up" }; }
    t -= d;
  }
}

// ---------- Entrada ----------
const held = new Set();
let busy = null; // "dialog" | "lesson" | "panel" | "fade" | "intro" | "popup"
const KEYMAP = { ArrowUp: "up", KeyW: "up", ArrowDown: "down", KeyS: "down", ArrowLeft: "left", KeyA: "left", ArrowRight: "right", KeyD: "right" };
addEventListener("keydown", (e) => {
  if (KEYMAP[e.code]) { held.add(KEYMAP[e.code]); e.preventDefault(); }
  if (busy === "intro") { if (e.code === "Enter" || e.code === "Space") { e.preventDefault(); startGame(); } return; }
  if (busy === "dialog") return dialogKey(e);
  if (busy === "lesson") return lessonKey(e);
  if (busy === "popup") { if (["Space", "Enter", "Escape"].includes(e.code)) { e.preventDefault(); closePopup(); } return; }
  if (busy === "panel") { if (e.code === "Escape" || ["KeyQ", "KeyF", "KeyL"].includes(e.code)) closePanel(); return; }
  if (busy) return;
  if (e.code === "Space" || e.code === "KeyE" || e.code === "Enter") { e.preventDefault(); interact(); }
  if (e.code === "KeyQ") openPanel("quests");
  if (e.code === "KeyF") openPanel("dict");
  if (e.code === "KeyL") openPanel("medals");
  if (e.code === "KeyT") toggleSubs();
});
addEventListener("keyup", (e) => KEYMAP[e.code] && held.delete(KEYMAP[e.code]));
addEventListener("blur", () => held.clear());

// ---------- Movimiento ----------
let walkT = 0, moving = false, last = performance.now();
const DIRV = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
function update(dt) {
  dt = Math.min(dt, 50);
  TRAFFIC.forEach((c) => {
    const p = carPos(c, c.t + 1.2), me = S.inCar ? { x: S.carX, y: S.carY } : S;
    const blocked = S.map === "city" && Math.abs(p.x - me.x) < 1 && Math.abs(p.y - me.y) < 1;
    if (blocked) { if (!c.honked) { c.honked = true; if (!S.inCar && !busy) sfx.honk(); } } else { c.honked = false; c.t += (c.speed * dt) / 1000; }
  });
  if (busy) { moving = false; return; }
  const dirs = ["up", "down", "left", "right"].filter((d) => held.has(d));
  moving = dirs.length > 0;
  if (!moving) return;
  const d = dirs[dirs.length - 1];
  const [vx, vy] = DIRV[d];
  if (S.inCar) {
    if (S.fuel <= 0) { moving = false; return gateToastMsg("⛽ ¡Sin nafta! Bajate (ESPACIO) y hablá con Rosa en la GAS STATION."); }
    const sp = (7.5 * dt) / 1000;
    S.carDir = d;
    const nx = S.carX + vx * sp, ny = S.carY + vy * sp;
    if (!solid("city", nx + vx * 0.6, ny + vy * 0.4, true)) { S.carX = nx; S.carY = ny; S.fuel = Math.max(0, S.fuel - sp * 0.12); S.x = S.carX; S.y = S.carY; }
    else if (tileAt("city", nx + vx * 0.7, ny + vy * 0.5) === "Y") gateToast(nx + vx * 0.7, ny + vy * 0.5);
    return;
  }
  const sp = (4.2 * dt) / 1000;
  S.dir = d; walkT += dt;
  const box = (x, y) => [[x - 0.3, y - 0.15], [x + 0.3, y - 0.15], [x - 0.3, y + 0.15], [x + 0.3, y + 0.15]].some(([a, b]) => solid(S.map, a, b));
  const nx = S.x + vx * sp, ny = S.y + vy * sp;
  if (!box(nx, S.y)) S.x = nx;
  if (!box(S.x, ny)) S.y = ny;
  if (S.map === "city") { const t = tileAt("city", S.x + vx * 0.45, S.y + vy * 0.3); if (t === "Y") gateToast(S.x + vx * 0.45, S.y + vy * 0.3); }
  if (S.dogFollow) { if (S.dogX == null) { S.dogX = S.x; S.dogY = S.y; } const dx = S.x - S.dogX, dy = S.y - S.dogY; if (Math.hypot(dx, dy) > 1.1) { S.dogX += dx * 0.08; S.dogY += dy * 0.08; } }
  checkTriggers();
}
let lastGateToast = 0;
function gateToastMsg(m) { if (performance.now() - lastGateToast < 2500) return; lastGateToast = performance.now(); toast(m); }
function gateToast(x, y) {
  const gt = GATES.find((g) => g.tiles.some(([a, b]) => a === Math.floor(x) && b === Math.floor(y)));
  const l = gt && LESSONS.find((k) => k.id === gt.lesson);
  if (l) gateToastMsg(`🚧 ${gt.name} está cerrado. Aprobá la lección “${l.title}” en la SCHOOL para abrirlo.`);
}
function checkTriggers() {
  const t = tileAt(S.map, S.x, S.y);
  if (S.map === "city" && t === "D") {
    const b = BUILDINGS.find((b) => b.door && b.door[0] === Math.floor(S.x) && b.door[1] === Math.floor(S.y));
    if (b && ROOMS[b.id]) {
      const g = MAPS[b.id].grid, ey = g.length - 1, ex = g[ey].indexOf("E");
      return goTo(b.id, ex + 0.5, ey - 0.4, "up");
    }
  }
  if (S.map !== "city" && t === "E") {
    const b = BUILDINGS.find((b) => b.id === S.map);
    return goTo("city", b.door[0] + 0.5, b.door[1] + 1.5, "down");
  }
}
function goTo(map, x, y, dir) {
  busy = "fade"; sfx.door(); $("fade").classList.add("on");
  setTimeout(() => {
    S.map = map; S.x = x; S.y = y; S.dir = dir; save(); $("fade").classList.remove("on"); busy = null;
    const n = { city: "Downtown", school: "SCHOOL · escuela", coffee: "COFFEE SHOP · cafetería", super: "SUPERMARKET · supermercado" }[map];
    if (n) toast("📍 " + n);
  }, 250);
}

// ---------- Interacción ----------
function front() { const [vx, vy] = DIRV[S.dir]; return [S.x + vx * 0.8, S.y - 0.1 + vy * 0.8]; }
function nearNpc() {
  let best = null, bd = 1.5;
  npcsOn(S.map).forEach((n) => { const d = Math.hypot(n.x + 0.5 - S.x, n.y + 0.7 - S.y); if (d < bd) { bd = d; best = n; } });
  return best;
}
const keysVisible = () => S.askedKeys && !S.keysFound;
function nearThing() {
  if (S.inCar) return { kind: "exitcar", text: "ESPACIO: bajar del auto" };
  const n = nearNpc(); if (n) return { kind: "npc", npc: n, text: `ESPACIO: hablar con ${n.name}` };
  if (S.map === "city") {
    if (S.mike && Math.hypot(S.carX - S.x, S.carY - S.y) < 1.6) return { kind: "car", text: "ESPACIO: subir al auto 🚗" };
    if (keysVisible() && Math.hypot(19.5 - S.x, 5.6 - S.y) < 1.4) return { kind: "keys", text: "ESPACIO: agarrar las llaves 🔑" };
  }
  if (S.map === "super") { const [fx, fy] = front(); const it = tileAt("super", fx, fy) === "H" && itemAt("super", Math.floor(fx), Math.floor(fy)); if (it) return { kind: "shelf", item: it, text: "ESPACIO: mirar el estante" }; }
  return null;
}
function interact() {
  const t = nearThing(); if (!t) return;
  if (t.kind === "npc") {
    const n = t.npc;
    if (!n.dogSprite) { const dx = S.x - (n.x + 0.5), dy = S.y - (n.y + 0.7); n.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : dy > 0 ? "down" : "up"; }
    openDialog(n, n.start(S));
  }
  if (t.kind === "car") { S.inCar = true; S.x = S.carX; S.y = S.carY; sfx.honk(); toast(`🚗 ¡A manejar! Solo por la calle. Nafta: ${Math.round((S.fuel / FUEL_MAX) * 100)}%`); hud(); }
  if (t.kind === "exitcar") { S.inCar = false; S.y = S.carY + 0.1; toast("Te bajaste del auto."); hud(); }
  if (t.kind === "keys") { S.keysFound = true; sfx.coin(); toast("🔑 ¡Encontraste las llaves! (the keys) Llevalas al alcalde."); save(); }
  if (t.kind === "shelf") openShelf(t.item);
}
function openShelf(item) {
  const it = ITEMS[item];
  const bad = [...SILLY].sort(() => Math.random() - 0.5).slice(0, 2);
  const npc = { id: "shelf_" + item, item, name: "Estante", voice: { pitch: 1 }, nodes: { q: {
    say: "What is it?", es: "¿Qué es?", pics: [item, 1],
    options: [{ en: it.say, es: it.es, ok: true, do: () => {
      if (S.paid || !S.list.includes(item) || S.cart.includes(item)) return;
      S.cart.push(item); toast(`🛒 Agregaste <b>${it.word}</b> (${it.wes}) al carrito.`);
      if (hasAll(S)) setTimeout(() => toast("✅ ¡Tenés todo! Andá a pagar a la caja (Cashier Kim)."), 1500);
    } }, ...bad] } } };
  openDialog(npc, "q");
}

// ---------- Diálogo ----------
let DLG = null;
function openDialog(npc, nodeId) { busy = "dialog"; DLG = { npc }; showNode(nodeId); }
function closeDialog() { $("dialog").classList.add("hidden"); DLG = null; busy = null; save(); }
function showNode(id) {
  const npc = DLG.npc, node = npc.nodes[id];
  DLG.node = node; DLG.opts = [...node.options].sort(() => Math.random() - 0.5); DLG.locked = false;
  say(node.say, npc.voice, true);
  const pics = node.pics ? `<div class="pics">${Array.from({ length: node.pics[1] }, () => `<img src="${portrait(ITEM_SPR[node.pics[0]], 5, "#c9d2dc")}">`).join("")}</div>` : "";
  $("dialog").innerHTML = `
    <div class="d-top"><img class="face" src="${portraitOf(npc)}"><div class="d-text">
      <div class="d-name">${npc.name} <button class="mini" id="d-replay" title="Escuchar de nuevo">🔊</button></div>
      <div class="d-say">${node.say}</div>
      <div class="es ${S.subs ? "" : "blur"}" title="Click para ver la traducción">${node.es}</div>${pics}
    </div></div>
    <div class="d-react hidden" id="d-react"></div>
    <div class="d-me"><img class="face me" src="${myFace()}"><div class="d-opts">${DLG.opts.map((o, i) => `<button class="opt" data-i="${i}"><b>${i + 1}</b> ${o.en}<span class="es ${S.subs ? "" : "blur"}">${o.es}</span></button>`).join("")}</div></div>
    <div class="d-foot"><button class="mini" id="d-mic">🎤 Responder hablando</button><span>1-${DLG.opts.length}: elegir · ESC: salir</span></div>`;
  $("dialog").classList.remove("hidden");
  $("dialog").querySelectorAll(".opt").forEach((b) => (b.onclick = () => choose(+b.dataset.i)));
  $("dialog").querySelectorAll(".es.blur").forEach((e) => (e.onclick = (ev) => { ev.stopPropagation(); e.classList.remove("blur"); }));
  $("d-replay").onclick = () => say(node.say, npc.voice);
  $("d-mic").onclick = listen;
}
function dialogKey(e) {
  if (e.code === "Escape") return closeDialog();
  const n = parseInt(e.key); if (n >= 1 && n <= DLG.opts.length) choose(n - 1);
}
function choose(i) {
  if (!DLG || DLG.locked) return;
  const o = DLG.opts[i], npc = DLG.npc, btn = $("dialog").querySelectorAll(".opt")[i];
  say(o.en, { pitch: 1.05, rate: 1 });
  if (o.ok) {
    DLG.locked = true; btn.classList.add("good"); sfx.ok();
    S.phrases[o.en] = o.es; S.combo++; S.best = Math.max(S.best, S.combo);
    gainXP(Math.round((5 + Math.min(S.combo, 10)) * (S.subs ? 1 : 1.5)), btn);
    const d = DLG;
    setTimeout(() => {
      if (DLG === d) { if (o.next) showNode(o.next); else closeDialog(); }
      if (o.do) o.do(S);
      hud(); save();
    }, 650);
  } else {
    sfx.bad(); S.combo = 0; btn.classList.add("bad");
    const r = $("d-react"); r.classList.remove("hidden");
    r.innerHTML = `<div>${o.reaction || "Hmm... 🤔 That doesn't make sense!"}</div><div class="why">Esa no era la opción correcta, pero no te preocupes 🙂 La que elegiste, <b>“${o.en}”</b>, significa <i>“${o.es}”</i>. ¡Probá con otra!</div>`;
    say(o.reaction || "That doesn't make sense!", npc.voice, true);
    hud();
  }
}
// reconocimiento de voz
const norm = (t) => t.toLowerCase().replace(/[^a-z0-9' ]/g, " ").split(/\s+/).filter(Boolean);
function similarity(a, b) { const A = norm(a), B = new Set(norm(b)); if (!A.length) return 0; return A.filter((w) => B.has(w)).length / Math.max(A.length, B.size); }
function listen() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return toast("🎤 Tu navegador no tiene reconocimiento de voz. Probá con Chrome o Edge.");
  const r = new SR(); r.lang = "en-US"; r.maxAlternatives = 3;
  $("d-mic").textContent = "🎤 Escuchando…";
  r.onresult = (e) => {
    const heard = [...e.results[0]].map((a) => a.transcript);
    let best = -1, bs = 0;
    DLG?.opts.forEach((o, i) => heard.forEach((h) => { const s = similarity(o.en, h); if (s > bs) { bs = s; best = i; } }));
    toast(`🎤 Escuché: “${heard[0]}”`);
    if (best >= 0 && bs >= 0.5) choose(best); else toast("🎤 No te entendí bien. ¡Probá de nuevo o elegí con el número!");
  };
  r.onend = () => $("d-mic") && ($("d-mic").textContent = "🎤 Responder hablando");
  r.start();
}

// ---------- Recompensas ----------
const xpNeed = (l) => 60 + l * 40;
function gainXP(n, el) {
  S.xp += n; floatText(`+${n} XP${S.combo >= 3 ? ` 🔥x${S.combo}` : ""}`, el);
  while (S.xp >= xpNeed(S.level)) { S.xp -= xpNeed(S.level); S.level++; levelUp(); }
  hud();
}
let pendingPopups = [];
function levelUp() {
  S.money += 5; sfx.level();
  const skin = mySkins().find((k) => k.level === S.level);
  queuePopup(`<h2>⬆ ¡NIVEL ${S.level}!</h2><p>+$5 de premio 💵</p>${skin ? `<p>Nueva ropa desbloqueada: <b>${skin.name}</b></p><img class="big" src="${skinFace(skin)}"><p class="small">Cambiala en LOGROS (L)</p>` : ""}`);
}
function queuePopup(html) { pendingPopups.push(html); }
function questDone(msg) { sfx.quest(); toast("🏆 " + msg, 4500); gainXP(25); celebrate(true); hud(); save(); }
function floatText(t, el) {
  const f = document.createElement("div"); f.className = "float"; f.textContent = t;
  const r = (el || $("canvas")).getBoundingClientRect(); f.style.left = r.left + r.width / 2 + "px"; f.style.top = r.top + scrollY + "px";
  document.body.appendChild(f); setTimeout(() => f.remove(), 1200);
}
function celebrate(small) {
  const c = $("confetti"); const n = small ? 30 : 120;
  for (let i = 0; i < n; i++) {
    const p = document.createElement("i"); p.style.left = Math.random() * 100 + "vw"; p.style.background = ["#ffcd75", "#ef7d57", "#38b764", "#41a6f6", "#b13e53", "#f4f4f4"][i % 6];
    p.style.animationDelay = Math.random() * 0.6 + "s"; p.style.animationDuration = 1.5 + Math.random() * 1.5 + "s"; c.appendChild(p); setTimeout(() => p.remove(), 3500);
  }
}
let toastT;
function toast(msg, ms = 3200) { const t = $("toast"); t.innerHTML = msg; t.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("on"), ms); }
function popup(html) { busy = "popup"; $("popup").innerHTML = html + `<button id="pop-ok">¡Genial! (ESPACIO)</button>`; $("popup").classList.remove("hidden"); $("pop-ok").onclick = closePopup; }
function closePopup() { $("popup").classList.add("hidden"); busy = null; }
function toggleSubs() { S.subs = !S.subs; save(); hud(); toast(S.subs ? "💬 Subtítulos en español: ON" : "🎓 Modo experto: subtítulos OFF · ¡XP x1.5! (click en una frase para espiar)"); }

// ---------- Lecciones ----------
let LES = null;
function openLesson(id) {
  const l = LESSONS.find((k) => k.id === id); if (!l) return;
  busy = "lesson"; LES = { l, page: 0, quiz: null };
  $("lesson").classList.remove("hidden"); renderLesson();
}
function renderLesson() {
  const { l } = LES, el = $("lesson");
  if (!LES.quiz) {
    const p = l.pages[LES.page];
    el.innerHTML = `<div class="l-head"><span>${l.medal} LECCIÓN ${l.id.slice(1)} · ${l.title}</span><span>${LES.page + 1}/${l.pages.length + 1}</span></div>
      <h2>${p.title}</h2><p>${p.text}</p>
      <div class="ex">${p.ex.map(([en, es], i) => `<div class="ex-row"><button class="mini" data-i="${i}">🔊</button><b>${en}</b><span>${es}</span></div>`).join("")}</div>
      <div class="l-nav"><button id="l-prev" ${LES.page ? "" : "disabled"}>◀ Anterior</button><span class="small">🔊 = escuchar · ← → para pasar</span><button id="l-next">${LES.page === l.pages.length - 1 ? "¡Al quiz! ▶" : "Siguiente ▶"}</button></div>`;
    el.querySelectorAll(".ex-row .mini").forEach((b) => (b.onclick = () => say(p.ex[+b.dataset.i][0], { rate: 0.9 })));
    $("l-prev").onclick = () => { LES.page--; renderLesson(); };
    $("l-next").onclick = lessonNext;
    return;
  }
  const Q = LES.quiz, q = Q.queue[0];
  if (!q) return passLesson();
  Q.opts = [...q.options].sort(() => Math.random() - 0.5);
  el.innerHTML = `<div class="l-head"><span>${l.medal} QUIZ · ${l.title}</span><span>✔ ${Q.done}/${l.quiz.length}</span></div>
    <h2>${q.q}</h2><div class="d-opts">${Q.opts.map((o, i) => `<button class="opt" data-i="${i}"><b>${i + 1}</b> ${o}</button>`).join("")}</div>
    <div id="l-why" class="d-react hidden"></div>`;
  el.querySelectorAll(".opt").forEach((b) => (b.onclick = () => quizPick(+b.dataset.i)));
  Q.locked = false;
}
function lessonNext() { if (LES.page < LES.l.pages.length - 1) { LES.page++; renderLesson(); } else { LES.quiz = { queue: [...LES.l.quiz], done: 0, miss: 0 }; renderLesson(); } }
function quizPick(i) {
  const Q = LES.quiz; if (Q.locked) return;
  const q = Q.queue[0], pick = Q.opts[i], btn = $("lesson").querySelectorAll(".opt")[i];
  if (/[a-z]{2}/i.test(pick) && !/[áéíóúñ]/.test(pick)) say(pick);
  if (pick === q.options[0]) {
    Q.locked = true; btn.classList.add("good"); sfx.ok(); Q.queue.shift(); Q.done++; S.combo++; S.best = Math.max(S.best, S.combo); gainXP(5, btn);
    setTimeout(renderLesson, 700);
  } else {
    Q.locked = true; btn.classList.add("bad"); sfx.bad(); S.combo = 0; Q.miss++;
    const w = $("l-why"); w.classList.remove("hidden");
    w.innerHTML = `<div class="why">Esa no era la opción correcta, pero no te preocupes 🙂 Elegiste “${pick}”. ${q.why}</div><div class="small">La correcta es <b>${q.options[0]}</b> · Esta pregunta vuelve más adelante para que la practiques.</div><button id="l-cont">Continuar (ESPACIO)</button>`;
    Q.queue.push(Q.queue.shift());
    $("l-cont").onclick = renderLesson;
  }
  hud();
}
function closeLesson() { $("lesson").classList.add("hidden"); busy = null; LES = null; save(); hud(); showPending(); }
function lessonKey(e) {
  if (LES.passed) { if (["Space", "Enter", "Escape"].includes(e.code)) { e.preventDefault(); closeLesson(); } return; }
  if (e.code === "Escape") { closeLesson(); return toast("Podés volver a la lección hablando con Ms. Johnson."); }
  if (!LES.quiz) {
    if (e.code === "ArrowRight" || e.code === "Enter" || e.code === "Space") { e.preventDefault(); lessonNext(); }
    if (e.code === "ArrowLeft" && LES.page) { LES.page--; renderLesson(); }
    return;
  }
  if ((e.code === "Space" || e.code === "Enter") && $("l-cont")) { e.preventDefault(); return renderLesson(); }
  const n = parseInt(e.key); if (n >= 1 && n <= (LES.quiz.opts?.length || 0)) quizPick(n - 1);
}
function passLesson() {
  const { l } = LES, Q = LES.quiz;
  LES.passed = true; S.lessons[l.id] = true; buildMaps(); sfx.level(); celebrate();
  const opens = GATES.find((g) => g.lesson === l.id);
  $("lesson").innerHTML = `<div class="center"><div class="medal">${l.medal}</div><h2>¡Lección aprobada!</h2><p>Ganaste la <b>${l.medalName}</b></p>
    <p>${Q.miss ? `Errores: ${Q.miss} — ¡pero los corregiste todos!` : "¡Perfecta, sin errores! 🌟 +30 XP extra"}</p>
    ${opens ? `<p class="big-note">🚧 ➜ 🛣 ¡Se abrió <b>${opens.name}</b>!</p>` : `<p class="big-note">Ahora salí a la ciudad y saludá a la gente 👋</p>`}
    <button id="l-close">¡A jugar! (ESPACIO)</button></div>`;
  $("l-close").onclick = closeLesson;
  gainXP(50 + (Q.miss ? 0 : 30));
  save();
}
function showPending() { if (pendingPopups.length && !busy) popup(pendingPopups.shift()); }

// ---------- Paneles ----------
function openPanel(kind) {
  busy = "panel"; const p = $("panel"); let h = "";
  if (kind === "quests") h = `<h2>📋 MISIONES</h2><ul class="quests">${QUESTS.map((q) => `<li class="${q.done(S) ? "done" : ""}">${q.done(S) ? "✅" : "⬜"} ${q.text}</li>`).join("")}</ul>`;
  if (kind === "dict") { const ph = Object.entries(S.phrases); h = `<h2>📖 FRASES APRENDIDAS (${ph.length})</h2><p class="small">Click para escuchar</p><div class="ex">${ph.map(([en, es]) => `<div class="ex-row say" data-en="${en.replace(/"/g, "&quot;")}"><button class="mini">🔊</button><b>${en}</b><span>${es}</span></div>`).join("") || "<p>Todavía nada… ¡andá a charlar!</p>"}</div>`; }
  if (kind === "medals") h = `<h2>🏅 LOGROS</h2><div class="medals">${LESSONS.map((l) => `<div class="m ${lessonDone(S, l.id) ? "" : "off"}"><span>${l.medal}</span>${l.medalName}</div>`).join("")}</div>
    <p>Nivel <b>${S.level}</b> · Mejor racha: <b>🔥${S.best}</b> · Frases: <b>${Object.keys(S.phrases).length}</b></p>
    <h2>👕 ROPA</h2><div class="skins">${mySkins().map((k) => `<button class="skin ${S.skin === k.id ? "on" : ""}" data-id="${k.id}" ${S.level >= k.level ? "" : "disabled"}><img src="${skinFace(k)}"><span>${S.level >= k.level ? k.name : "🔒 Nivel " + k.level}</span></button>`).join("")}</div>`;
  p.innerHTML = h + `<button id="p-close">Cerrar (ESC)</button>`; p.classList.remove("hidden");
  $("p-close").onclick = closePanel;
  p.querySelectorAll(".say").forEach((r) => (r.onclick = () => say(r.dataset.en)));
  p.querySelectorAll(".skin").forEach((b) => (b.onclick = () => { S.skin = b.dataset.id; save(); openPanel("medals"); }));
}
function closePanel() { $("panel").classList.add("hidden"); busy = null; }
function showDiploma() {
  closeDialog();
  popup(`<div class="diploma"><h2>🎓 DIPLOMA</h2><p>The City certifies that</p><h1>ALEX</h1><p>speaks American English! 🇺🇸</p>
    <p class="small">Nivel ${S.level} · ${Object.keys(S.phrases).length} frases · ${LESSONS.length} medallas</p><div class="medal">${LESSONS.map((l) => l.medal).join(" ")}</div></div>`);
}

// ---------- HUD ----------
function hud() {
  $("money").textContent = "$" + S.money;
  $("lvl").textContent = S.level;
  $("xpbar").style.width = Math.min(100, (S.xp / xpNeed(S.level)) * 100) + "%";
  $("combo").textContent = S.combo >= 2 ? `🔥x${S.combo}` : "";
  $("btn-subs").textContent = S.subs ? "💬 SUBS ON" : "🎓 SUBS OFF";
  $("btn-subs").classList.toggle("expert", !S.subs);
  const q = QUESTS.find((q) => !q.done(S));
  $("goal").textContent = q ? "🎯 " + q.text : "🎉 ¡Completaste todo!";
  $("cart").textContent = S.inCar ? `⛽ ${Math.round((S.fuel / FUEL_MAX) * 100)}%` : S.lessons.l3 && !S.paid ? "🛒 " + S.list.map((i) => (S.cart.includes(i) ? "✅" : "⬜") + ITEMS[i].word).join(" ") : "";
}

// ---------- Dibujo ----------
function draw() {
  const m = MAPS[S.map];
  const fx = S.inCar ? S.carX : S.x, fy = S.inCar ? S.carY : S.y;
  let cx = fx * TS - (VW * TS) / 2, cy = fy * TS - (VH * TS) / 2;
  if (m.w <= VW) cx = (m.w * TS - VW * TS) / 2; else cx = Math.max(0, Math.min(cx, m.w * TS - VW * TS));
  if (m.h <= VH) cy = (m.h * TS - VH * TS) / 2; else cy = Math.max(0, Math.min(cy, m.h * TS - VH * TS));
  cx = Math.round(cx); cy = Math.round(cy);
  ctx.setTransform(2, 0, 0, 2, 0, 0); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = "high";
  ctx.fillStyle = "#1a1c2c"; ctx.fillRect(0, 0, VW * TS, VH * TS);
  ctx.drawImage(m.canvas, -cx, -cy, m.canvas.width / 2, m.canvas.height / 2);
  const ents = [], tnow = performance.now();
  if (S.map === "city") for (let j = 26; j <= 28; j++) for (let i = 20; i <= 24; i++) for (let k = 0; k < 2; k++) {
    const ph = (tnow / 900 + rnd(i, j, k + 20) * 6) % 6; if (ph > 2) continue;
    px(ctx, `rgba(220,240,255,${0.7 - ph * 0.3})`, i * TS + Math.floor(rnd(i, j, k) * 11) - cx, j * TS + 2 + Math.floor(rnd(i, j, k + 5) * 10) - cy, 3 + Math.floor(ph * 2), 1);
  }
  npcsOn(S.map).forEach((n) => ents.push({ y: n.y + 1, f: () => {
    const X = n.x * TS - cx, Y = n.y * TS - cy;
    if (n.dogSprite) dogDraw(Math.floor(tnow / 400) % 2, X + 1, Y + 4);
    else drawChar(charSpr(n.look), n.dir || "down", 0, X + 2, Y - (Math.floor(tnow / 600 + n.x) % 2));
    if (n.hasNew(S)) { const Y = (n.look?.ai ? n.y * TS - 9 : n.y * TS) - cy, b = Math.round(Math.sin(tnow / 200) * 2); px(ctx, "#1a1c2c", X + 6, Y - 10 + b, 4, 8); px(ctx, "#ffcd75", X + 7, Y - 9 + b, 2, 4); px(ctx, "#ffcd75", X + 7, Y - 4 + b, 2, 1); }
  } }));
  if (S.map === "city") {
    if (S.dogBack) ents.push({ y: 24, f: () => dogDraw(Math.floor(tnow / 400) % 2, 4 * TS - cx, 23 * TS + 4 - cy) });
    if (S.dogFollow && S.dogX != null) ents.push({ y: S.dogY, f: () => dogDraw(moving ? Math.floor(tnow / 150) % 2 : 0, Math.round(S.dogX * TS - 7 - cx), Math.round(S.dogY * TS - 11 - cy)) });
    if (keysVisible()) ents.push({ y: 5.6, f: () => { const b = Math.round(Math.sin(tnow / 250) * 1.5); aiAt(ctx, AB.keys, 19 * TS + 8 - cx, 6 * TS + b - cy, 0.4); } });
    if (S.mike) ents.push({ y: S.carY, f: () => drawCar(ctx, Math.round(S.carX * TS - cx), Math.round(S.carY * TS - 4 - cy), S.carDir, "#38b764") });
    TRAFFIC.forEach((c) => { const p = carPos(c, c.t); ents.push({ y: p.y, f: () => drawCar(ctx, Math.round(p.x * TS - cx), Math.round(p.y * TS - 4 - cy), p.dir, c.color) }); });
  }
  if (!S.inCar) ents.push({ y: S.y, f: () => drawChar(charSpr(playerLook()), S.dir, moving ? 1 + (Math.floor(walkT / 140) % 2) : 0, Math.round(S.x * TS - 6 - cx), Math.round(S.y * TS - 15 - cy)) });
  ents.sort((a, b) => a.y - b.y).forEach((e) => e.f());
  if (S.map === "city") {
    // sombras de nubes que pasan y pájaros
    for (let k = 0; k < 3; k++) {
      const ux = ((tnow / 120 + k * 330) % (CW * TS + 200)) - 100 - cx, uy = (k * 211 + 90) % (CH * TS) - cy;
      ctx.fillStyle = "rgba(20,30,60,.10)"; ctx.beginPath(); ctx.ellipse(ux, uy, 60, 22, 0, 0, 7); ctx.ellipse(ux + 40, uy + 8, 40, 16, 0, 0, 7); ctx.fill();
    }
    for (let k = 0; k < 3; k++) {
      const bx = ((tnow / 40 + k * 500) % (CW * TS + 300)) - 150 - cx, by = 60 + k * 170 + Math.sin(tnow / 500 + k) * 8 - cy, f = Math.floor(tnow / 180 + k) % 2;
      px(ctx, "#1a1c2c", bx, by, 1, 1); px(ctx, "#1a1c2c", bx - 2, by - 1 - f, 2, 1); px(ctx, "#1a1c2c", bx + 1, by - 1 - f, 2, 1);
    }
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  // luz cálida y viñeta
  if (!VIG) { VIG = ctx.createRadialGradient(canvas.width / 2, canvas.height / 2, canvas.height * 0.45, canvas.width / 2, canvas.height / 2, canvas.width * 0.65); VIG.addColorStop(0, "rgba(255,220,160,0)"); VIG.addColorStop(1, "rgba(20,15,40,.35)"); }
  ctx.fillStyle = VIG; ctx.fillRect(0, 0, canvas.width, canvas.height);
  const t = !busy && nearThing();
  $("prompt").classList.toggle("hidden", !t); if (t) $("prompt").textContent = t.text;
  if (!busy) showPending();
}
let VIG = null;
const DOGS = [];
function dogDraw(i, x, y) { const B = WALK_IMG.buddy; if (B && B.naturalWidth) { const f = Math.floor(performance.now() / 160) % 3; ctx.drawImage(B, f * 64, 0, 64, 84, x - 6, y - 16, 64 * 0.3, 84 * 0.3); return; } const d = (DOGS[0] = DOGS[0] || aiDog(0)); y += i ? -1 : 0; ctx.drawImage(d, x - 3, y - 3, d.width * 0.42, d.height * 0.42); }
function drawChar(spr, dir, frame, x, y) {
  if (spr.walk) {
    const img = (dir === "right" ? spr.side : spr[dir])[frame] || spr.down[0], S2 = 0.36, w = 64 * S2, h = 84 * S2;
    ctx.fillStyle = "rgba(0,0,0,.28)"; ctx.beginPath(); ctx.ellipse(x + 6, y + 15.5, 5.5, 2, 0, 0, 7); ctx.fill();
    ctx.drawImage(img, x + 6 - w / 2, y + 16.5 - h, w, h);
    return;
  }
  if (spr.ai) {
    const img = (dir === "up" ? spr.up : spr.down)[0], w = img.width * 0.5, h = img.height * 0.5, bob = frame ? -1 : 0;
    ctx.fillStyle = "rgba(0,0,0,.28)"; ctx.beginPath(); ctx.ellipse(x + 6, y + 15.5, 5.5, 2, 0, 0, 7); ctx.fill();
    if (dir === "left") { ctx.save(); ctx.translate(x + 6, 0); ctx.scale(-1, 1); ctx.drawImage(img, -w / 2, y + 16 - h + bob, w, h); ctx.restore(); }
    else ctx.drawImage(img, x + 6 - w / 2, y + 16 - h + bob, w, h);
    return;
  }
  if (spr.k) x -= 2; else frame = Math.min(frame, 1);
  ctx.fillStyle = "rgba(0,0,0,.28)"; ctx.beginPath(); ctx.ellipse(x + 6, y + 15.5, 5, 2, 0, 0, 7); ctx.fill();
  if (dir === "left") { ctx.save(); ctx.scale(-1, 1); ctx.drawImage(spr.side[frame], -x - spr.side[frame].width, y); ctx.restore(); }
  else ctx.drawImage(dir === "right" ? spr.side[frame] : spr[dir][frame], x, y);
}
function loop(now) { update(now - last); last = now; draw(); requestAnimationFrame(loop); }

// ---------- Inicio ----------
function startGame() {
  $("intro").classList.add("hidden"); busy = null;
  try { AC = AC || new AudioContext(); } catch {}
  if (!S.started) {
    S.started = true; save();
    const t = NPCS.find((n) => n.id === "teacher");
    setTimeout(() => openDialog(t, t.start(S)), 400);
  }
}
$("btn-quests").onclick = () => !busy && openPanel("quests");
$("btn-dict").onclick = () => !busy && openPanel("dict");
$("btn-medals").onclick = () => !busy && openPanel("medals");
$("btn-subs").onclick = toggleSubs;
$("btn-reset").onclick = () => { if (confirm("¿Empezar de cero? Se borra tu progreso.")) { localStorage.removeItem(SAVE_KEY); location.reload(); } };
$("play").onclick = startGame;
document.querySelectorAll(".pick-g").forEach((b) => { b.classList.toggle("on", b.dataset.g === (S.gender || "chico")); b.onclick = () => { S.gender = b.dataset.g; S.skin = `${S.gender}-hd`; save(); document.querySelectorAll(".pick-g").forEach((x) => x.classList.toggle("on", x === b)); }; });
$("play").textContent = S.started ? "▶ CONTINUAR" : "▶ JUGAR";
busy = "intro";
hud();
const boot = () => { useHcItems(); buildMaps(); requestAnimationFrame(loop); };
const imgReady = (im) => new Promise((r) => { if (im.complete) return r(); im.addEventListener("load", r, { once: true }); im.addEventListener("error", r, { once: true }); });
Promise.race([Promise.all([...Object.values(HC), KEN, KIN, AI, AI3, ...Object.values(WALK_IMG), ...Object.values(PROP)].map(imgReady)), new Promise((r) => setTimeout(r, 8000))]).then(boot);
