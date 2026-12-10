// =============== Motor del juego: Ciudad (inglés de EE.UU.) ===============
const $ = (id) => document.getElementById(id);
let VW = 20, VH = 12; // vista en baldosas
const canvas = $("canvas"), ctx = canvas.getContext("2d");
const compactView = matchMedia("(max-width: 680px), (max-width: 1024px) and (any-pointer: coarse)");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let vignette;
function resizeView() {
  const screen = $("screen");
  const full = compactView.matches && !$("game").classList.contains("is-intro") && screen.clientWidth && screen.clientHeight;
  const ratio = full ? screen.clientWidth / screen.clientHeight : 20 / 12;
  const map = MAPS[S.map];
  let width = full ? Math.max(14, 10 * ratio) : 20;
  if (full && ratio < 1 && map?.room) width = Math.max(7, Math.min(map.w, (map.h + 1) * ratio));
  const height = width / ratio;
  const w = Math.round(width * TS * 2), h = Math.round(height * TS * 2);
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w; canvas.height = h;
    vignette = null;
  }
  VW = w / (TS * 2); VH = h / (TS * 2);
}
compactView.addEventListener("change", resizeView);
new ResizeObserver(resizeView).observe($("screen"));

// ---------- Guardado ----------
const SAVE_KEY = "ciudad-usa-v1";
const JUNIOR_SAVE_KEY = "hello-city-infantil-v1";
let activeSaveKey = SAVE_KEY;
const fresh = () => ({ map: "school", x: 7.5, y: 8.5, dir: "up", money: 30, xp: 0, level: 1, combo: 0, best: 0, lessons: {},
  list: ["milk", "egg", "apple"], cart: [], subs: true, skin: "chico-hd", gender: "chico", phrases: {}, fuel: 8, inCar: false, carX: 25.5, carY: 38.6, carDir: "left", started: false });
function loadSave(key) {
  try { return { ...fresh(), ...JSON.parse(localStorage.getItem(key)) }; } catch { return fresh(); }
}
let S = loadSave(SAVE_KEY);
const juniorMode = () => activeSaveKey === JUNIOR_SAVE_KEY;
const JUNIOR_NPCS = ["teacher", "emma", "carlos", "paula", "holly", "coach", "lisa", "jake"];
const save = () => {
  try { localStorage.setItem(activeSaveKey, JSON.stringify(S)); } catch {
    if (!save.warned) {
      save.warned = true;
      toast("El navegador no pudo guardar tu partida. Podés seguir jugando en esta pestaña.", 6000);
    }
  }
};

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
  const cityNpcs = NPCS.filter((npc) => npc.map === "city" && !npc.sit);
  const trees = [];
  for (let y = 0; y < CH; y++) for (let x = 0; x < CW; x++) {
    if (g[y][x] !== "T") continue;
    if (cityNpcs.some((npc) => cityTreeCovers(x, y, npc))) g[y][x] = "g";
    else trees.push([x, y]);
  }
  GATES.forEach((gt) => gateOpen(gt) && gt.tiles.forEach(([x, y]) => (g[y][x] = "r")));
  const c = mk(CW * TS * 2, CH * TS * 2), x = c.getContext("2d");
  x.setTransform(2, 0, 0, 2, 0, 0); x.imageSmoothingQuality = "high";
  for (let j = 0; j < CH; j++) for (let i = 0; i < CW; i++) paintCityTileAI(x, g[j][i], i, j);
  drawExtrasAI(x);
  // Las fachadas y el follaje comparten el orden de profundidad con los personajes.
  const scenery = BUILDINGS.map((b) => ({
    x: b.x, right: b.x + b.w, y: b.y + b.h, paint: (layer) => drawBuildingAI(layer, b),
  }));
  const lamps = [];
  for (let j = 0; j < CH; j++) for (let i = 0; i < CW; i++) {
    const tile = g[j][i];
    if (!"TLSnYF".includes(tile)) continue;
    scenery.push({ x: i, right: i + 1, y: j + 1, paint: (layer) => paintCityDecorAI(layer, tile, i, j) });
    if (tile === "L") lamps.push([i + 0.5, j + 1]);
  }
  MAPS.city = { grid: g, w: CW, h: CH, canvas: c, scenery, lamps, trees };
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
const npcsOn = (m) => NPCS.filter((n) => n.map === m && (!juniorMode() || JUNIOR_NPCS.includes(n.id)) && !(n.hidden && n.hidden(S)) && !(n.dogSprite && (S.dogFollow || S.dogBack)));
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
const keyboardDirections = new Set();
let stickPointer = null, stickInput = null;
function movementDirection() {
  if (stickInput) return stickInput.dir;
  let direction;
  for (const code of keyboardDirections) direction = KEYMAP[code];
  return direction;
}
let busy = null; // "dialog" | "lesson" | "panel" | "fade" | "intro" | "popup"
const KEYMAP = { ArrowUp: "up", KeyW: "up", ArrowDown: "down", KeyS: "down", ArrowLeft: "left", KeyA: "left", ArrowRight: "right", KeyD: "right" };
addEventListener("keydown", (e) => {
  if (e.defaultPrevented || e.ctrlKey || e.altKey || e.metaKey || e.target.isContentEditable || e.target.matches?.("input, textarea, select")) return;
  if (["Enter", "Space"].includes(e.code) && e.target.closest?.("button, a")) return;
  if (KEYMAP[e.code] && !busy) { keyboardDirections.add(e.code); e.preventDefault(); }
  if (e.repeat) return;
  if (busy === "intro") { if (e.code === "Enter" || e.code === "Space") { e.preventDefault(); $("play").click(); } return; }
  if (busy === "dialog") return dialogKey(e);
  if (busy === "lesson") return lessonKey(e);
  if (busy === "popup") { if (["Space", "Enter", "Escape"].includes(e.code)) { e.preventDefault(); closePopup(); } return; }
  if (busy === "panel") { if (e.code === "Escape" || ["KeyQ", "KeyF", "KeyL"].includes(e.code)) closePanel(); return; }
  if (busy) return;
  if (e.code === "Space" || e.code === "KeyE" || e.code === "Enter") { e.preventDefault(); interact(); }
  if (juniorMode()) return;
  if (e.code === "KeyQ") openPanel("quests");
  if (e.code === "KeyF") openPanel("dict");
  if (e.code === "KeyL") openPanel("medals");
  if (e.code === "KeyT") toggleSubs();
});
addEventListener("keyup", (e) => keyboardDirections.delete(e.code));
const clearMovement = () => { keyboardDirections.clear(); resetStick(); };
addEventListener("blur", clearMovement);
document.addEventListener("visibilitychange", () => { if (document.hidden) clearMovement(); });
addEventListener("pagehide", () => { if (S.started) save(); });

const controls = $("touch-controls");
const joystick = $("joystick"), touchAction = $("touch-action");
const touchLabels = { npc: "Hablar", shelf: "Mirar estante", keys: "Recoger llaves", car: "Subir al auto", exitcar: "Bajar del auto" };
const interactFromButton = () => { if (!busy) interact(); };
$("prompt").onclick = interactFromButton;
touchAction.onclick = interactFromButton;
function resetStick() {
  if (stickPointer === null) return;
  const pointer = stickPointer;
  stickPointer = null; stickInput = null;
  joystick.style.removeProperty("--stick-x");
  joystick.style.removeProperty("--stick-y");
  if (joystick.hasPointerCapture(pointer)) joystick.releasePointerCapture(pointer);
}
function dragStick(e) {
  if (e.pointerId !== stickPointer) return;
  const rect = joystick.getBoundingClientRect();
  const dx = e.clientX - (rect.left + rect.width / 2), dy = e.clientY - (rect.top + rect.height / 2);
  const distance = Math.hypot(dx, dy), range = rect.width * 0.28, dead = range * 0.2;
  const visual = distance > range ? range / distance : 1;
  joystick.style.setProperty("--stick-x", dx * visual + "px");
  joystick.style.setProperty("--stick-y", dy * visual + "px");
  if (distance <= dead) { stickInput = null; return; }
  const dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? "left" : "right") : (dy < 0 ? "up" : "down");
  const strength = Math.min(1, (distance - dead) / (range - dead));
  stickInput = { dir, x: dx / distance * strength, y: dy / distance * strength, strength };
}
joystick.addEventListener("pointerdown", (e) => {
  if (busy || stickPointer !== null || e.button !== 0) return;
  e.preventDefault();
  joystick.setPointerCapture(e.pointerId);
  stickPointer = e.pointerId;
  dragStick(e);
});
joystick.addEventListener("pointermove", dragStick);
for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
  joystick.addEventListener(type, (e) => { if (e.pointerId === stickPointer) resetStick(); });
}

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
  if (busy) { moving = false; resetStick(); return; }
  const d = movementDirection();
  moving = false;
  if (!d) return;
  const [vx, vy] = DIRV[d];
  if (S.inCar) {
    if (S.fuel <= 0) { moving = false; return gateToastMsg("⛽ ¡Sin nafta! Bajate (ESPACIO) y hablá con Rosa en la GAS STATION."); }
    const sp = (7.5 * dt * (stickInput?.strength ?? 1)) / 1000;
    S.carDir = d;
    const nx = S.carX + vx * sp, ny = S.carY + vy * sp;
    if (!solid("city", nx + vx * 0.6, ny + vy * 0.4, true)) { S.carX = nx; S.carY = ny; S.fuel = Math.max(0, S.fuel - sp * 0.12); S.x = S.carX; S.y = S.carY; moving = true; }
    else if (tileAt("city", nx + vx * 0.7, ny + vy * 0.5) === "Y") gateToast(nx + vx * 0.7, ny + vy * 0.5);
    return;
  }
  const sp = (4.2 * dt) / 1000;
  S.dir = d;
  const box = (x, y) => [[x - 0.3, y - 0.15], [x + 0.3, y - 0.15], [x - 0.3, y + 0.15], [x + 0.3, y + 0.15]].some(([a, b]) => solid(S.map, a, b));
  const x = S.x, y = S.y, nx = x + (stickInput?.x ?? vx) * sp, ny = y + (stickInput?.y ?? vy) * sp;
  if (nx !== x && !box(nx, y)) S.x = nx;
  if (ny !== y && !box(S.x, ny)) S.y = ny;
  moving = S.x !== x || S.y !== y;
  if (moving) walkT += dt;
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
    if (b && ROOMS[b.id]) return useDoor(b);
  }
  if (S.map !== "city" && t === "E") {
    return useDoor();
  }
}
function useDoor(building) {
  if (building) {
    if (juniorMode() && building.id !== "school") return;
    const grid = MAPS[building.id].grid, y = grid.length - 1, x = grid[y].indexOf("E");
    if (x >= 0) goTo(building.id, x + 0.5, y - 0.4, "up");
  } else {
    const door = BUILDINGS.find((b) => b.id === S.map)?.door;
    if (door) goTo("city", door[0] + 0.5, door[1] + 1.5, "down");
  }
}
function goTo(map, x, y, dir) {
  busy = "fade"; sfx.door(); $("fade").classList.add("on");
  setTimeout(() => {
    S.map = map; S.x = x; S.y = y; S.dir = dir;
    resizeView();
    save(); $("fade").classList.remove("on"); busy = null;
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
function nearbyDoor() {
  const tileX = Math.floor(S.x), tileY = Math.floor(S.y);
  const [dx, dy] = DIRV[S.dir];
  if (S.map === "city") {
    const b = BUILDINGS.find((b) => b.door && ROOMS[b.id] && b.door[0] === tileX + dx && b.door[1] === tileY + dy);
    if (b && (!juniorMode() || b.id === "school")) return { kind: "door", b, text: `ESPACIO: entrar a ${b.label || "la casa"}` };
  } else if (tileAt(S.map, tileX + dx, tileY + dy) === "E") {
    return { kind: "door", text: "ESPACIO: salir a la ciudad" };
  }
  return null;
}
function nearThing() {
  if (S.inCar) return { kind: "exitcar", text: "ESPACIO: bajar del auto" };
  const door = nearbyDoor(); if (door) return door;
  const n = nearNpc();
  if (n && (!juniorMode() || juniorStop()?.npc === n.id)) return { kind: "npc", npc: n, text: `ESPACIO: hablar con ${n.name}` };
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
    if (juniorMode()) return openJuniorActivity(n);
    if (!n.dogSprite) { const dx = S.x - (n.x + 0.5), dy = S.y - (n.y + 0.7); n.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : dy > 0 ? "down" : "up"; }
    openDialog(n, n.start(S));
  }
  if (t.kind === "car") { S.inCar = true; S.x = S.carX; S.y = S.carY; sfx.honk(); toast(`🚗 ¡A manejar! Solo por la calle. Nafta: ${Math.round((S.fuel / FUEL_MAX) * 100)}%`); hud(); }
  if (t.kind === "exitcar") { S.inCar = false; S.y = S.carY + 0.1; toast("Te bajaste del auto."); hud(); }
  if (t.kind === "keys") { S.keysFound = true; sfx.coin(); toast("🔑 ¡Encontraste las llaves! (the keys) Llevalas al alcalde."); save(); }
  if (t.kind === "shelf") openShelf(t.item);
  if (t.kind === "door") useDoor(t.b);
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
function closeDialog() {
  if (!DLG || DLG.locked) return;
  stopListening();
  $("dialog").classList.add("hidden");
  DLG = null; busy = null; save();
}
function showNode(id) {
  stopListening();
  const npc = DLG.npc, node = npc.nodes[id];
  DLG.node = node; DLG.opts = [...node.options].sort(() => Math.random() - 0.5); DLG.locked = false;
  say(node.say, npc.voice, true);
  const pics = node.pics ? `<div class="pics">${Array.from({ length: node.pics[1] }, () => `<img src="${portrait(ITEM_SPR[node.pics[0]], 5, "#c9d2dc")}">`).join("")}</div>` : "";
  $("dialog").innerHTML = `
    <div class="d-content">
    <div class="d-top"><img class="face" src="${portraitOf(npc)}" alt=""><div class="d-text">
      <div class="d-name" id="d-speaker">${npc.name} <button class="mini" id="d-replay" aria-label="Volver a escuchar al personaje">🔊</button></div>
      <div class="d-say">${node.say}</div>
      <div class="es ${S.subs ? "" : "blur"}" title="Click para ver la traducción">${node.es}</div>${pics}
    </div></div>
    <div class="d-react hidden" id="d-react"></div>
    <div class="d-me"><img class="face me" src="${myFace()}" alt=""><div class="d-opts">${DLG.opts.map((o, i) => `
      <div class="d-option">
        <button class="opt" data-i="${i}"><b>${i + 1}</b> ${o.en}<span class="es ${S.subs ? "" : "blur"}">${o.es}</span></button>
        <button class="mini opt-say" type="button" data-i="${i}" aria-label="Escuchar respuesta ${i + 1}">🔊</button>
      </div>`).join("")}</div></div>
    </div>
    <div class="d-foot"><button class="mini" id="d-mic">🎤 Responder hablando</button><span class="dialog-keys">${DLG.opts.length > 1 ? `1–${DLG.opts.length}` : "1"} para elegir</span><button class="mini" id="d-close">Cerrar</button></div>`;
  $("dialog").classList.remove("hidden");
  $("dialog").scrollTop = 0;
  $("dialog").focus({ preventScroll: true });
  $("dialog").querySelectorAll(".opt").forEach((b) => (b.onclick = () => choose(+b.dataset.i)));
  $("dialog").querySelectorAll(".opt-say").forEach((b) => (b.onclick = () => {
    stopListening();
    say(DLG.opts[+b.dataset.i].en, { rate: S.eng === "cero" ? 0.8 : 0.95 });
  }));
  $("dialog").querySelectorAll(".es.blur").forEach((e) => (e.onclick = (ev) => { ev.stopPropagation(); e.classList.remove("blur"); }));
  $("d-replay").onclick = () => { stopListening(); say(node.say, npc.voice); };
  $("d-mic").onclick = listen;
  $("d-close").onclick = closeDialog;
}
function dialogKey(e) {
  if (e.code === "Escape") return closeDialog();
  const n = parseInt(e.key); if (n >= 1 && n <= DLG.opts.length) choose(n - 1);
}
function choose(i) {
  if (!DLG?.opts[i] || DLG.locked) return;
  stopListening();
  const o = DLG.opts[i], npc = DLG.npc, btn = $("dialog").querySelectorAll(".opt")[i];
  say(o.en, { pitch: 1.05, rate: 1 });
  if (o.ok) {
    DLG.locked = true; btn.classList.add("good"); sfx.ok();
    ["d-mic", "d-close"].forEach((id) => ($(id).disabled = true));
    $("dialog").querySelectorAll(".opt, .opt-say").forEach((button) => (button.disabled = true));
    S.phrases[o.en] = o.es; S.combo++; S.best = Math.max(S.best, S.combo);
    gainXP(Math.round((5 + Math.min(S.combo, 10)) * (S.subs ? 1 : 1.5)), btn);
    const d = DLG;
    setTimeout(() => {
      if (DLG !== d) return;
      d.locked = false;
      if (o.next) showNode(o.next); else closeDialog();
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
let activeRecognition = null;
function stopListening() {
  if (!activeRecognition) return;
  const recognition = activeRecognition;
  activeRecognition = null;
  recognition.abort();
  $("d-mic").textContent = "🎤 Responder hablando";
}
function listen() {
  if (!DLG || DLG.locked) return;
  if (activeRecognition) { stopListening(); return; }
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return toast("🎤 Tu navegador no tiene reconocimiento de voz. Probá con Chrome o Edge.");
  const r = new SR(); r.lang = "en-US"; r.maxAlternatives = 3;
  const dialog = DLG, node = dialog.node, mic = $("d-mic");
  const current = () => activeRecognition === r && DLG === dialog && DLG.node === node;
  const finish = () => {
    if (!current()) return;
    activeRecognition = null;
    mic.textContent = "🎤 Responder hablando";
  };
  r.onresult = (e) => {
    if (!current()) return;
    const heard = Array.from(e.results[0], (a) => a.transcript);
    let best = -1, bs = 0;
    dialog.opts.forEach((o, i) => heard.forEach((h) => { const s = similarity(o.en, h); if (s > bs) { bs = s; best = i; } }));
    finish();
    toast(""); $("toast").textContent = `🎤 Escuché: “${heard[0]}”`;
    if (best >= 0 && bs >= 0.5) choose(best); else toast("🎤 No te entendí bien. ¡Probá de nuevo o elegí con el número!");
  };
  r.onerror = ({ error }) => {
    if (!current()) return;
    finish();
    toast(error === "not-allowed" ? "🎤 Habilitá el micrófono en el navegador o elegí una opción." : "🎤 No pude escucharte. Podés volver a intentar o elegir una opción.");
  };
  r.onend = finish;
  window.speechSynthesis?.cancel();
  activeRecognition = r;
  mic.textContent = "🎤 Escuchando… Tocá para cancelar";
  try { r.start(); } catch { finish(); toast("🎤 No pude iniciar el micrófono. Podés elegir una opción."); }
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
  queuePopup(`<h2>⬆ ¡NIVEL ${S.level}!</h2><p>+$5 de premio 💵</p>${skin && false ? `<p>Nueva ropa desbloqueada: <b>${skin.name}</b></p><img class="big" src="${skinFace(skin)}"><p class="small">Cambiala en LOGROS (L)</p>` : ""}`);
}
function queuePopup(html) { pendingPopups.push(html); }
function questDone(msg) { sfx.quest(); toast("🏆 " + msg, 4500); gainXP(25); celebrate(true); hud(); save(); }
function floatText(t, el) {
  const f = document.createElement("div"); f.className = "float"; f.textContent = t;
  const screen = $("screen"), bounds = screen.getBoundingClientRect();
  const r = (el || $("canvas")).getBoundingClientRect();
  f.style.left = r.left - bounds.left + r.width / 2 + "px";
  f.style.top = Math.max(10, r.top - bounds.top) + "px";
  screen.appendChild(f); setTimeout(() => f.remove(), 1200);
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
  el.scrollTop = 0;
  const exit = '<button id="l-exit" class="link">Salir de la lección</button>';
  if (!LES.quiz) {
    const p = l.pages[LES.page];
    const explanation = (juniorMode() && JUNIOR_LESSONS[l.id]?.[LES.page]) || p.text;
    el.innerHTML = `<div class="l-head"><span>${l.medal} LECCIÓN ${l.id.slice(1)} · ${l.title}</span><span>${LES.page + 1}/${l.pages.length + 1}</span></div>
      <h2>${p.title}</h2><p${juniorMode() ? ' class="junior-tip"' : ""}>${explanation}</p>
      <div class="ex">${p.ex.map(([en, es], i) => `<div class="ex-row"><button class="mini" data-i="${i}">🔊</button><b>${en}</b><span>${es}</span></div>`).join("")}</div>
      <div class="l-nav"><button id="l-prev" ${LES.page ? "" : "disabled"}>◀ Anterior</button><button id="l-next">${LES.page === l.pages.length - 1 ? "¡Al quiz! ▶" : "Siguiente ▶"}</button></div>${exit}`;
    el.querySelectorAll(".ex-row .mini").forEach((b) => (b.onclick = () => say(p.ex[+b.dataset.i][0], { rate: 0.9 })));
    $("l-prev").onclick = () => { LES.page--; renderLesson(); };
    $("l-next").onclick = lessonNext;
    $("l-exit").onclick = closeLesson;
    return;
  }
  const Q = LES.quiz, q = Q.queue[0];
  if (!q) return passLesson();
  Q.opts = [...q.options].sort(() => Math.random() - 0.5);
  el.innerHTML = `<div class="l-head"><span>${l.medal} QUIZ · ${l.title}</span><span>✔ ${Q.done}/${l.quiz.length}</span></div>
    <h2>${q.q}</h2><div class="d-opts">${Q.opts.map((o, i) => `<button class="opt" data-i="${i}"><b>${i + 1}</b> ${o}</button>`).join("")}</div>
    <div id="l-why" class="d-react hidden"></div>${exit}`;
  el.querySelectorAll(".opt").forEach((b) => (b.onclick = () => quizPick(+b.dataset.i)));
  $("l-exit").onclick = closeLesson;
  Q.locked = false;
}
function lessonNext() { if (LES.page < LES.l.pages.length - 1) { LES.page++; renderLesson(); } else { LES.quiz = { queue: [...LES.l.quiz], done: 0, miss: 0 }; renderLesson(); } }
function quizPick(i) {
  const Q = LES.quiz; if (Q.locked) return;
  const q = Q.queue[0], pick = Q.opts[i], btn = $("lesson").querySelectorAll(".opt")[i];
  if (/[a-z]{2}/i.test(pick) && !/[áéíóúñ]/.test(pick)) say(pick);
  if (pick === q.options[0]) {
    Q.locked = true; btn.classList.add("good"); sfx.ok(); Q.queue.shift(); Q.done++; S.combo++; S.best = Math.max(S.best, S.combo); gainXP(5, btn);
    setTimeout(() => { if (LES?.quiz === Q) renderLesson(); }, 700);
  } else {
    Q.locked = true; btn.classList.add("bad"); sfx.bad(); S.combo = 0; Q.miss++;
    const w = $("l-why"); w.classList.remove("hidden");
    const feedback = juniorMode()
      ? `<div class="why">💡 ${q.why}</div><div class="small">Probá con <b>${q.options[0]}</b> cuando vuelva la pregunta.</div>`
      : `<div class="why">Esa no era la opción correcta, pero no te preocupes 🙂 Elegiste “${pick}”. ${q.why}</div><div class="small">La correcta es <b>${q.options[0]}</b> · Esta pregunta vuelve más adelante para que la practiques.</div>`;
    w.innerHTML = feedback + '<button id="l-cont">Continuar</button>';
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
    `;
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
  const goal = q ? "Ahora · " + q.text : "¡Completaste todo!";
  if ($("goal").textContent !== goal) $("goal").textContent = goal;
  $("cart").textContent = S.inCar ? `⛽ ${Math.round((S.fuel / FUEL_MAX) * 100)}%` : S.lessons.l3 && !S.paid ? "🛒 " + S.list.map((i) => (S.cart.includes(i) ? "✅" : "⬜") + ITEMS[i].word).join(" ") : "";
}

// ---------- Dibujo ----------
function cameraPosition() {
  const m = MAPS[S.map], x = S.inCar ? S.carX : S.x, y = S.inCar ? S.carY : S.y;
  const origin = (center, size, view) => Math.round(TS * (size <= view ? (size - view) / 2 : Math.max(0, Math.min(center - view / 2, size - view))));
  return { cx: origin(x, m.w, VW), cy: origin(y, m.h, VH), x, y };
}
function visibleScenery(left, top, width, height) {
  // Margen para techos, copas y marquesinas que salen de su baldosa.
  return MAPS.city.scenery.filter((s) => s.right > left - 4 && s.x < left + width + 4 && s.y > top - 2 && s.y < top + height + 12);
}
function draw() {
  const m = MAPS[S.map];
  const { cx, cy } = cameraPosition();
  ctx.setTransform(2, 0, 0, 2, 0, 0); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = "high";
  ctx.fillStyle = "#232a33"; ctx.fillRect(0, 0, VW * TS, VH * TS);
  ctx.drawImage(m.canvas, -cx, -cy, m.canvas.width / 2, m.canvas.height / 2);
  const ents = [], tnow = performance.now();
  if (S.map === "city") visibleScenery(cx / TS, cy / TS, VW, VH).forEach((s) => {
    ents.push({ y: s.y, f: () => {
      ctx.setTransform(2, 0, 0, 2, -cx * 2, -cy * 2);
      s.paint(ctx);
      ctx.setTransform(2, 0, 0, 2, 0, 0);
    } });
  });
  if (S.map === "city") for (let j = 26; j <= 28; j++) for (let i = 20; i <= 24; i++) for (let k = 0; k < 2; k++) {
    const ph = (tnow / 900 + rnd(i, j, k + 20) * 6) % 6; if (ph > 2) continue;
    px(ctx, `rgba(220,240,255,${0.7 - ph * 0.3})`, i * TS + Math.floor(rnd(i, j, k) * 11) - cx, j * TS + 2 + Math.floor(rnd(i, j, k + 5) * 10) - cy, 3 + Math.floor(ph * 2), 1);
  }
  npcsOn(S.map).forEach((n) => ents.push({ y: n.y + 1, f: () => {
    const x = (n.x + 0.5) * TS - cx, feet = (n.y + 1) * TS - cy;
    if (n.dogSprite) dogDraw(0, x, feet);
    else drawChar(charSpr(n.look), n.dir || "down", 0, x, feet, reducedMotion.matches ? 0 : Math.sin(tnow / 460 + n.x) * 0.45);
  } }));
  if (S.map === "city") {
    if (S.dogBack) ents.push({ y: 24, f: () => dogDraw(0, 4.25 * TS - cx, 23.8 * TS - cy) });
    if (S.dogFollow && S.dogX != null) ents.push({ y: S.dogY, f: () => dogDraw(moving ? 1 + Math.floor(tnow / 150) % 2 : 0, S.dogX * TS - cx, S.dogY * TS - cy) });
    if (keysVisible()) ents.push({ y: 5.6, f: () => { const b = Math.round(Math.sin(tnow / 250) * 1.5); aiAt(ctx, AB.keys, 19 * TS + 8 - cx, 6 * TS + b - cy, 0.4); } });
    if (S.mike) ents.push({ y: S.carY, f: () => drawCar(ctx, Math.round(S.carX * TS - cx), Math.round(S.carY * TS - 4 - cy), S.carDir, "#38b764") });
    TRAFFIC.forEach((c) => { const p = carPos(c, c.t); ents.push({ y: p.y, f: () => drawCar(ctx, Math.round(p.x * TS - cx), Math.round(p.y * TS - 4 - cy), p.dir, c.color) }); });
  }
  if (!S.inCar) ents.push({ y: S.y, f: () => drawPlayer(cx, cy) });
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
  if (!vignette) {
    const x = canvas.width / 2, y = canvas.height / 2;
    vignette = ctx.createRadialGradient(x, y, y * 0.75, x, y, Math.hypot(x, y));
    vignette.addColorStop(0, "rgba(18,26,36,0)");
    vignette.addColorStop(1, "rgba(18,26,36,.24)");
  }
  ctx.fillStyle = vignette; ctx.fillRect(0, 0, canvas.width, canvas.height);
  const t = !busy && nearThing();
  $("prompt").classList.toggle("hidden", !t);
  controls.hidden = !!busy;
  touchAction.disabled = !t;
  const action = t?.kind === "door" ? (t.b ? "Entrar" : "Salir") : (touchLabels[t?.kind] || "Interactuar");
  if (touchAction.textContent !== action) touchAction.textContent = action;
  if (t) {
    const label = t.text.replace(/^ESPACIO: /, "");
    if ($("prompt").textContent !== label) $("prompt").textContent = label;
    if (touchAction.getAttribute("aria-label") !== label) touchAction.setAttribute("aria-label", label);
  } else {
    touchAction.removeAttribute("aria-label");
  }
  if (!busy) showPending();
}
let dogFallback;
function dogDraw(frame, x, feet) {
  const sheet = WALK_IMG.buddy;
  actorShadow(x, feet, 3);
  if (sheet?.naturalWidth) {
    const width = 64 * 0.225, height = 84 * 0.225;
    ctx.drawImage(sheet, frame * 64, 0, 64, 84, x - width / 2, feet - height, width, height);
  } else {
    dogFallback ||= aiDog(0);
    const width = dogFallback.width * 0.33, height = dogFallback.height * 0.33;
    ctx.drawImage(dogFallback, x - width / 2, feet - height - (frame ? 0.6 : 0), width, height);
  }
}
function actorShadow(x, feet, radius) {
  ctx.fillStyle = "rgba(0,0,0,.26)";
  ctx.beginPath(); ctx.ellipse(x, feet - 0.5, radius, 1.5, 0, 0, Math.PI * 2); ctx.fill();
}
function drawChar(spr, dir, frame, x, feet, bob = 0) {
  const poses = spr.ai && dir !== "up" ? spr.down : spr[dir] || spr.side;
  const img = poses[Math.min(frame, poses.length - 1)];
  const scale = spr.walk ? 0.275 : spr.ai ? 0.4 : 0.875;
  const width = img.width * scale, height = img.height * scale;
  const top = feet - height + bob - (spr.ai && frame ? 0.7 : 0);
  const mirror = dir === "left" && !spr.walk;
  actorShadow(x, feet, Math.min(4.3, width * 0.33));
  if (mirror) {
    ctx.save(); ctx.translate(x, 0); ctx.scale(-1, 1);
    ctx.drawImage(img, -width / 2, top, width, height);
    ctx.restore();
  } else {
    ctx.drawImage(img, x - width / 2, top, width, height);
  }
}
function drawPlayer(cx, cy) {
  const frame = moving ? 1 + Math.floor(walkT / 140) % 2 : 0;
  drawChar(charSpr(playerLook()), S.dir, frame, Math.round(S.x * TS - cx), Math.round(S.y * TS - cy));
}
function loop(now) { update(now - last); last = now; draw(); requestAnimationFrame(loop); }

// ---------- Inicio ----------
function startGame() {
  showTitle(false); busy = null;
  try { AC = AC || new AudioContext(); } catch {}
  if (!S.started) {
    S.started = true; save();
    const t = NPCS.find((n) => n.id === "teacher");
    openDialog(t, t.start(S));
  }
}
$("btn-quests").onclick = () => !busy && openPanel("quests");
$("btn-dict").onclick = () => !busy && openPanel("dict");
$("btn-medals").onclick = () => !busy && openPanel("medals");
$("btn-subs").onclick = toggleSubs;
$("btn-reset").onclick = () => {
  if (!confirm("¿Empezar de cero? Se borra tu progreso.")) return;
  try { localStorage.removeItem(activeSaveKey); } catch { alert("El navegador no permitió borrar la partida."); return; }
  S.started = false;
  location.reload();
};
function showTitle(visible) {
  $("intro").classList.toggle("hidden", !visible);
  $("game").classList.toggle("is-intro", visible);
  $("hud").inert = visible;
  resizeView();
  if (visible) busy = "intro";
}
function drawTitleMap() {
  const cover = $("intro-map"), view = cover.getContext("2d");
  const school = BUILDINGS.find((b) => b.id === "school"), left = school.x - 3, top = school.y - 3;
  const sx = cover.width / (14 * TS), sy = cover.height / (15 * TS);
  view.setTransform(sx, 0, 0, sy, -left * TS * sx, -top * TS * sy);
  view.imageSmoothingQuality = "high";
  const ground = MAPS.city.canvas;
  view.drawImage(ground, 0, 0, ground.width / 2, ground.height / 2);
  visibleScenery(left, top, 14, 15).sort((a, b) => a.y - b.y).forEach((s) => s.paint(view));
}
showTitle(true);
busy = "intro";
hud();
const boot = () => {
  useHcItems();
  buildMaps();
  resizeView();
  drawTitleMap();
  if (S.started) $("adult-play-label").textContent = "🌆 Continuar como adulto";
  if (loadSave(JUNIOR_SAVE_KEY).started) $("junior-status").textContent = "Seguí juntando estrellas.";
  $("play-junior").disabled = false;
  $("play").disabled = false;
  requestAnimationFrame(loop);
};
const imgReady = (im) => new Promise((r) => { if (im.complete) return r(); im.addEventListener("load", r, { once: true }); im.addEventListener("error", r, { once: true }); });
Promise.race([Promise.all([...Object.values(HC), KEN, KIN, AI, AI3, ...Object.values(WALK_IMG), ...Object.values(PROP)].map(imgReady)), new Promise((r) => setTimeout(r, 8000))]).then(boot);
