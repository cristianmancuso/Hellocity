// =============== Wordville: juego para aprender inglés ===============
const TILE = 40, W = 24, H = 16;
const cv = document.getElementById("canvas"), ctx = cv.getContext("2d");
const $ = (id) => document.getElementById(id);

// ---------- Estado guardado ----------
const SAVE = "wordville-save";
const fresh = () => ({ coins: 2, xp: 0, inv: [], learned: {}, px: 11, py: 7 });
let S = Object.assign(fresh(), JSON.parse(localStorage.getItem(SAVE) || "{}"));
const save = () => { S.px = player.x; S.py = player.y; localStorage.setItem(SAVE, JSON.stringify(S)); };

// ---------- Mapa ----------
const BUILDINGS = [
  { x: 2, y: 2, w: 4, h: 3, wall: "#f6c48b", roof: "#c0563b", label: "BAKERY", icon: "🥖" },
  { x: 10, y: 1, w: 5, h: 3, wall: "#e8e2d4", roof: "#4a6fa5", label: "TOWN HALL", icon: "🏛️" },
  { x: 17, y: 2, w: 4, h: 3, wall: "#bfe3c0", roof: "#3f8f55", label: "SHOP", icon: "🛒" },
  { x: 2, y: 9, w: 4, h: 3, wall: "#f4d0e0", roof: "#a0457a", label: "ROSE'S HOUSE", icon: "🌷" },
];
const POND = { x: 15, y: 10, w: 5, h: 4 };
const FOUNTAIN = { x: 11, y: 9 };
const blocked = new Set();
const key = (x, y) => x + "," + y;
for (let x = 0; x < W; x++) for (let y = 0; y < H; y++) {
  if (x === 0 || y === 0 || x === W - 1 || y === H - 1) blocked.add(key(x, y));
}
BUILDINGS.forEach((b) => { for (let x = b.x; x < b.x + b.w; x++) for (let y = b.y; y < b.y + b.h; y++) blocked.add(key(x, y)); });
for (let x = POND.x; x < POND.x + POND.w; x++) for (let y = POND.y; y < POND.y + POND.h; y++) blocked.add(key(x, y));
blocked.add(key(FOUNTAIN.x, FOUNTAIN.y));
const TREES = [[8, 12], [9, 13], [22, 3], [21, 9], [7, 2], [14, 13], [3, 14]];
TREES.forEach(([x, y]) => blocked.add(key(x, y)));
const FLOWERS = Array.from({ length: 40 }, (_, i) => [(i * 7919) % W, (i * 104729) % H]);
const isPath = (x, y) =>
  y === 6 || x === 12 || (x === 4 && y === 5) || (x === 12 && y < 6) || (x === 19 && y === 5) || (x === 4 && y >= 6 && y <= 12) && x === 4 ||
  (y === 12 && x >= 4 && x <= 6);

// ---------- Personajes ----------
const player = { x: S.px, y: S.py, rx: S.px, ry: S.py, dir: "down", moving: 0, step: 0 };
NPCS.forEach((n) => { n.rx = n.x; n.ry = n.y; });
const dog = NPCS.find((n) => n.id === "dog");
if (S.dogBack) { dog.x = dog.rx = 7; dog.y = dog.ry = 12; }
if (S.dogFollow) { dog.x = dog.rx = player.x; dog.y = dog.ry = player.y + 1; }
const npcAt = (x, y) => NPCS.find((n) => n.x === x && n.y === y);
const free = (x, y) => !blocked.has(key(x, y)) && !npcAt(x, y);

// ---------- Entrada ----------
const held = new Set();
const DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
const KEYMAP = { ArrowUp: "up", KeyW: "up", ArrowDown: "down", KeyS: "down", ArrowLeft: "left", KeyA: "left", ArrowRight: "right", KeyD: "right" };
let started = false, talking = null;

addEventListener("keydown", (e) => {
  if (KEYMAP[e.code]) { held.add(KEYMAP[e.code]); e.preventDefault(); }
  if ((e.code === "Space" || e.code === "Enter" || e.code === "KeyE") && started && !talking) { e.preventDefault(); interact(); }
  if (e.code === "Escape") closePanel();
});
addEventListener("keyup", (e) => KEYMAP[e.code] && held.delete(KEYMAP[e.code]));
document.querySelectorAll("[data-dir]").forEach((b) => {
  const d = b.dataset.dir;
  b.addEventListener("pointerdown", (e) => { e.preventDefault(); held.add(d); });
  ["pointerup", "pointerleave", "pointercancel"].forEach((ev) => b.addEventListener(ev, () => held.delete(d)));
});
$("act").onclick = () => started && !talking && interact();
$("play").onclick = () => { $("intro").classList.add("hidden"); started = true; say("Welcome to Wordville!", { pitch: 0.9 }); };

// ---------- Voz ----------
let enVoices = [];
function loadVoices() { enVoices = speechSynthesis.getVoices().filter((v) => v.lang.startsWith("en")); }
if ("speechSynthesis" in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
function say(text, v = {}) {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/\(.*?\)/g, ""));
  u.lang = "en-US";
  u.voice = enVoices.find((x) => x.lang === "en-US" && /natural|google|aria|jenny|guy/i.test(x.name)) || enVoices[0] || null;
  u.pitch = v.pitch ?? 1; u.rate = (v.rate ?? 0.9) * (v.slow ? 0.6 : 1);
  speechSynthesis.speak(u);
}
const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9' ]/g, "").replace(/\s+/g, " ").trim();
function similarity(a, b) {
  const A = norm(a).split(" "), B = new Set(norm(b).split(" "));
  return A.filter((w) => B.has(w)).length / A.length;
}

// ---------- Interacción ----------
function facingNpc() {
  const [dx, dy] = DIRS[player.dir];
  return npcAt(player.x + dx, player.y + dy) ||
    [...Object.values(DIRS), [1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, b]) => npcAt(player.x + a, player.y + b)).find(Boolean);
}
function interact() {
  const n = facingNpc();
  if (n) openDialog(n);
}

function openDialog(npc) {
  talking = npc;
  held.clear();
  // el personaje mira al jugador
  showNode(npc, npc.start(S));
}

function showNode(npc, nodeId) {
  const node = npc.nodes[nodeId];
  const opts = node.options.filter((o) => !o.show || o.show(S));
  const d = $("dialog");
  d.className = "";
  d.innerHTML = `
    <div class="who"><div class="portrait">${npc.emoji}</div><div class="name">${npc.name}</div></div>
    <div class="talk">
      <div class="line">${node.say}</div>
      <div class="tools">
        <button class="tool" data-act="again">🔊</button>
        <button class="tool" data-act="slow">🐢</button>
        <button class="tool" data-act="es">🇪🇸 ¿Qué dijo?</button>
      </div>
      <div class="es hidden">${node.es}</div>
      <div class="feedback"></div>
      <div class="opts"></div>
      ${Recognition ? `<button class="mic">🎤 Respondé hablando</button><div class="heard"></div>` : ""}
    </div>`;
  d.querySelector('[data-act="again"]').onclick = () => say(node.say, npc.voice);
  d.querySelector('[data-act="slow"]').onclick = () => say(node.say, { ...npc.voice, slow: true });
  d.querySelector('[data-act="es"]').onclick = (e) => { d.querySelector(".es").classList.toggle("hidden"); e.target.remove(); };
  const box = d.querySelector(".opts"), fb = d.querySelector(".feedback"), portrait = d.querySelector(".portrait");
  const buttons = opts.map((o) => {
    const b = document.createElement("button");
    b.className = "opt";
    b.innerHTML = `<span class="hear" title="Escuchar">🔊</span> ${o.en}`;
    b.querySelector(".hear").onclick = (e) => { e.stopPropagation(); say(o.en, { pitch: 1.05 }); };
    b.onclick = () => choose(o, b);
    box.append(b);
    return b;
  });
  setTimeout(() => say(node.say, npc.voice), 150);

  let locked = false;
  function choose(o, b) {
    if (locked || b.disabled) return;
    if (o.ok) {
      locked = true;
      S.xp += 10; S.learned[o.en] = o.es;
      b.classList.add("right");
      fb.className = "feedback good";
      fb.innerHTML = `✅ <b>“${o.en}”</b> = ${o.es}`;
      say(o.en, { pitch: 1.05 });
      if (o.do) o.do(S);
      save(); updateHud();
      setTimeout(() => (o.next ? showNode(npc, o.next) : closeDialog()), 1600);
    } else {
      b.disabled = true; b.classList.add("wrong");
      portrait.classList.remove("boing"); void portrait.offsetWidth; portrait.classList.add("boing");
      shakeScreen();
      fb.className = "feedback bad";
      fb.innerHTML = `<div class="reaction">${npc.emoji} “${o.reaction}”</div>
        ❌ Dijiste <b>“${o.en}”</b>, que significa <b>“${o.es}”</b>. ¡No tiene sentido acá! Probá otra respuesta.`;
      say(o.reaction.replace(/[^\x00-\x7F]/g, ""), npc.voice);
      S.learned[o.en] = o.es; save();
    }
  }

  const mic = d.querySelector(".mic");
  if (mic) mic.onclick = () => {
    const rec = new Recognition();
    rec.lang = "en-US"; rec.maxAlternatives = 5;
    const heard = d.querySelector(".heard");
    mic.classList.add("listening"); heard.textContent = "Escuchando…";
    rec.onresult = (e) => {
      const alts = [...e.results[0]].map((a) => a.transcript);
      let best = { score: 0 };
      alts.forEach((a) => opts.forEach((o, i) => {
        const sc = similarity(o.en, a);
        if (sc > best.score && !buttons[i].disabled) best = { score: sc, o, i, a };
      }));
      if (best.score >= 0.6) {
        heard.innerHTML = `Dijiste: “${best.a}” · pronunciación ${Math.round(best.score * 100)}% 🎉`;
        S.xp += 5; choose(best.o, buttons[best.i]);
      } else heard.innerHTML = `Entendí: “${alts[0]}”. No coincide con ninguna opción, probá de nuevo 🙂`;
    };
    rec.onerror = (e) => (heard.textContent = e.error === "not-allowed" ? "Permití el micrófono en el navegador 🙏" : "No te escuché, probá de nuevo");
    rec.onend = () => mic.classList.remove("listening");
    rec.start();
  };
}

function closeDialog() {
  $("dialog").className = "hidden";
  talking = null;
  updateHud();
}

// ---------- Paneles: misiones y diccionario ----------
function openPanel(html) { $("panel").innerHTML = html + `<button class="close-panel">Cerrar</button>`; $("panel").className = ""; $("panel").querySelector(".close-panel").onclick = closePanel; }
function closePanel() { $("panel").className = "hidden"; }
$("btn-quests").onclick = () => openPanel(`<h2>📜 Misiones</h2><ul class="quests">${QUESTS.map((q) =>
  `<li class="${q.done(S) ? "done" : ""}">${q.done(S) ? "✅" : "⬜"} ${q.text}</li>`).join("")}</ul>
  <p class="small">Los personajes con ⭐ arriba tienen algo para vos.</p>
  <button class="reset">🔄 Empezar de nuevo</button>`) || ($("panel").querySelector(".reset").onclick = () => {
    if (confirm("¿Borrar el progreso y empezar de nuevo?")) { localStorage.removeItem(SAVE); location.reload(); } });
$("btn-dict").onclick = () => {
  const entries = Object.entries(S.learned);
  openPanel(`<h2>📕 Frases que usaste (${entries.length})</h2>
    ${entries.length ? `<ul class="dict">${entries.map(([en, es]) => `<li><button class="tool" data-en="${en}">🔊</button> <b>${en}</b> — ${es}</li>`).join("")}</ul>` : "<p>Todavía nada. ¡Andá a hablar con alguien!</p>"}`);
  $("panel").querySelectorAll("[data-en]").forEach((b) => (b.onclick = () => say(b.dataset.en)));
};

function updateHud() {
  $("coins").textContent = S.coins; $("xp").textContent = S.xp; $("inv").textContent = S.inv.join(" ");
}

// ---------- Efectos ----------
let shake = 0;
function shakeScreen() { shake = 14; }
function celebrate() {
  const c = $("confetti");
  for (let i = 0; i < 80; i++) {
    const p = document.createElement("span");
    p.textContent = ["🎉", "⭐", "🎊", "✨"][i % 4];
    p.style.left = Math.random() * 100 + "vw"; p.style.animationDelay = Math.random() * 1.5 + "s";
    c.append(p);
  }
  setTimeout(() => (c.innerHTML = ""), 5000);
  say("Congratulations! You are the star of Wordville!");
}

// ---------- Bucle del juego ----------
let last = performance.now(), t = 0;
function loop(now) {
  const dt = Math.min(50, now - last); last = now; t += dt;
  update(dt); draw();
  requestAnimationFrame(loop);
}

function update(dt) {
  const speed = dt / 150;
  const ease = (o) => { o.rx += Math.sign(o.x - o.rx) * Math.min(Math.abs(o.x - o.rx), speed); o.ry += Math.sign(o.y - o.ry) * Math.min(Math.abs(o.y - o.ry), speed); };
  const arrived = player.rx === player.x && player.ry === player.y;
  if (arrived && started && !talking && held.size) {
    const d = [...held].pop();
    player.dir = d;
    const [dx, dy] = DIRS[d], nx = player.x + dx, ny = player.y + dy;
    if (free(nx, ny)) {
      if (S.dogFollow) { dog.x = player.x; dog.y = player.y; }
      player.x = nx; player.y = ny; player.step++;
      if (player.step % 8 === 0) save();
    }
  }
  ease(player); NPCS.forEach(ease);
  const near = started && !talking && facingNpc();
  $("prompt").classList.toggle("hidden", !near);
  if (near) $("prompt").innerHTML = `Tocá <b>Espacio</b> o 💬 para hablar con <b>${near.name}</b>`;
  if (shake > 0) shake -= dt / 20;
}

function emoji(e, x, y, size, bob = 0) {
  ctx.font = `${size}px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif`;
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#000";
  ctx.fillText(e, x, y + bob);
}

function draw() {
  ctx.save();
  if (shake > 0) ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
  // pasto y caminos
  for (let x = 0; x < W; x++) for (let y = 0; y < H; y++) {
    ctx.fillStyle = isPath(x, y) ? "#e3c995" : (x + y) % 2 ? "#8fd16a" : "#86c962";
    ctx.fillRect(x * TILE, y * TILE, TILE, TILE);
  }
  FLOWERS.forEach(([x, y]) => { if (!blocked.has(key(x, y)) && !isPath(x, y)) emoji(["🌼", "🌸", "🌱"][(x + y) % 3], x * TILE + 12, y * TILE + 30, 12); });
  // lago
  ctx.fillStyle = "#5bb7f0";
  roundRect(POND.x * TILE + 4, POND.y * TILE + 4, POND.w * TILE - 8, POND.h * TILE - 8, 30); ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,.35)";
  for (let i = 0; i < 4; i++) ctx.fillRect(POND.x * TILE + 30 + i * 40 + Math.sin(t / 500 + i) * 6, POND.y * TILE + 40 + i * 25, 22, 3);
  emoji("🦆", POND.x * TILE + 100 + Math.sin(t / 1500) * 50, POND.y * TILE + 80, 26);
  // fuente
  emoji("⛲", FOUNTAIN.x * TILE + 20, FOUNTAIN.y * TILE + 20, 36);
  // árboles en el borde y sueltos
  for (let x = 0; x < W; x++) for (let y = 0; y < H; y++)
    if (x === 0 || y === 0 || x === W - 1 || y === H - 1) emoji((x * 3 + y) % 4 ? "🌳" : "🌲", x * TILE + 20, y * TILE + 20, 34);
  TREES.forEach(([x, y]) => emoji("🌳", x * TILE + 20, y * TILE + 18, 38));
  // edificios
  BUILDINGS.forEach((b) => {
    const X = b.x * TILE, Y = b.y * TILE, Wp = b.w * TILE, Hp = b.h * TILE;
    ctx.fillStyle = "rgba(0,0,0,.15)"; ctx.fillRect(X + 6, Y + 8, Wp, Hp);
    ctx.fillStyle = b.wall; ctx.fillRect(X, Y + 28, Wp, Hp - 28);
    ctx.fillStyle = b.roof; ctx.beginPath(); ctx.moveTo(X - 6, Y + 32); ctx.lineTo(X + Wp / 2, Y - 6); ctx.lineTo(X + Wp + 6, Y + 32); ctx.fill();
    ctx.fillStyle = "#7a4a2a"; ctx.fillRect(X + Wp / 2 - 13, Y + Hp - 34, 26, 34);
    ctx.fillStyle = "#bde4ff"; ctx.fillRect(X + 12, Y + 46, 24, 22); ctx.fillRect(X + Wp - 36, Y + 46, 24, 22);
    ctx.fillStyle = "#fff"; ctx.strokeStyle = "#333"; ctx.lineWidth = 2;
    ctx.font = "bold 13px Segoe UI"; const tw = ctx.measureText(b.label).width + 34;
    roundRect(X + Wp / 2 - tw / 2, Y + 12, tw, 20, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#333"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(b.label, X + Wp / 2 + 8, Y + 23);
    emoji(b.icon, X + Wp / 2 - tw / 2 + 12, Y + 22, 13);
  });
  // personajes ordenados por altura
  const actors = [...NPCS.map((n) => ({ ...n, isNpc: true, ref: n })), { ...player, emoji: "🧑", isPlayer: true }].sort((a, b) => a.ry - b.ry);
  actors.forEach((a) => {
    const X = a.rx * TILE + 20, Y = a.ry * TILE + 20;
    const walking = a.isPlayer && (a.rx !== a.x || a.ry !== a.y);
    const bob = walking ? -Math.abs(Math.sin(t / 60)) * 5 : Math.sin(t / 400 + X) * 1.5;
    ctx.fillStyle = "rgba(0,0,0,.2)"; ctx.beginPath(); ctx.ellipse(X, Y + 17, 13, 5, 0, 0, 7); ctx.fill();
    if (a.isPlayer) { ctx.strokeStyle = "#fff"; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(X, Y + 17, 16, 6, 0, 0, 7); ctx.stroke(); }
    const flip = a.isPlayer && a.dir === "left";
    if (flip) { ctx.save(); ctx.translate(X * 2, 0); ctx.scale(-1, 1); }
    emoji(a.emoji, X, Y, a.id === "dog" ? 28 : 34, bob);
    if (flip) ctx.restore();
    if (a.isNpc && started && a.ref.hasNew(S)) emoji("⭐", X, Y - 30 + Math.sin(t / 200) * 4, 20);
    if (a.isNpc && a.ref === talking) emoji("💬", X + 18, Y - 24, 18);
  });
  ctx.restore();
}
function roundRect(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }

updateHud();
if (S.met) $("play").textContent = "▶ Continuar";
requestAnimationFrame(loop);
