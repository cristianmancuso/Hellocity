// =============== Motor del juego: Aldea de Vhaldor ===============
const VW = 1280, VH = 800;
const cv = document.getElementById("canvas"), ctx = cv.getContext("2d");
cv.width = VW; cv.height = VH;
const $ = (id) => document.getElementById(id);
const A = "../../assets/vhaldor/";

// ---------- Carga de imágenes ----------
const IMG = {};
function load(key, path) { return new Promise((ok) => { const i = new Image(); i.onload = () => ok(); i.onerror = () => { console.warn("falta", path); ok(); }; i.src = path; IMG[key] = i; }); }
const FRAMES = ["down", "up", "side", ...[0, 1, 2, 3].flatMap((n) => [`walk_down_${n}`, `walk_up_${n}`, `walk_side_${n}`]), "portrait"];
async function loadAll() {
  const jobs = [];
  const pieces = new Set(["carreta", "suelo_pasto", "suelo_pasto_flores", "suelo_pasto_flores2", "suelo_pasto_flores3", "suelo_tierra", "suelo_piedra", "suelo_piedra2", "suelo_agua", "suelo_agua_nenufar"]);
  PROPS.forEach((p) => pieces.add(p.src || p.img));
  pieces.forEach((p) => jobs.push(load(p, `${A}piezas/${p}.png`)));
  ["tobias", ...NPCS.map((n) => n.sprite)].forEach((c) => FRAMES.forEach((f) => jobs.push(load(`${c}/${f}`, `${A}personajes/${c}/${f}.png`))));
  Object.values(ITEMS).forEach((it) => jobs.push(load("obj_" + it.img, `${A}objetos/${it.img}.png`)));
  jobs.push(load("obj_moneda", `${A}objetos/moneda_antigua.png`));
  await Promise.all(jobs);
}

// ---------- Guardado ----------
const SAVE = "aldea-save-v1";
const fresh = () => ({ coins: 20, list: ["fish", "ham", "mushroom"], cart: [], learned: {}, xp: 0, x: 5, y: 9, dir: "down", inCart: false, cart_: { x: 7, y: 12, dir: "right" } });
let S = Object.assign(fresh(), JSON.parse(localStorage.getItem(SAVE) || "{}"));
const save = () => { Object.assign(S, { x: player.x, y: player.y, dir: player.dir, cart_: { x: cart.x, y: cart.y, dir: cart.dir } }); localStorage.setItem(SAVE, JSON.stringify(S)); };

// ---------- Mundo ----------
const ground = buildGround();
const blocked = new Set();
const K = (x, y) => x + "," + y;
PROPS.forEach((p) => p.block.forEach(([dx, dy]) => blocked.add(K(p.x + dx, p.y + dy))));
ground.forEach((row, y) => row.forEach((c, x) => c === "w" && blocked.add(K(x, y))));
const player = { x: S.x, y: S.y, rx: S.x, ry: S.y, dir: S.dir, sprite: "tobias", inCart: S.inCart };
const cart = { x: S.cart_.x, y: S.cart_.y, rx: S.cart_.x, ry: S.cart_.y, dir: S.cart_.dir };
NPCS.forEach((n) => { n.rx = n.x; n.ry = n.y; n.home = n.dir; });
const DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
const npcAt = (x, y) => NPCS.find((n) => n.x === x && n.y === y);
const stallAt = (x, y) => STALLS.find((s) => s.x === x && s.y === y);
const inMap = (x, y) => x >= 0 && y >= 0 && x < MW && y < MH;
const ROADISH = "ds";
function canWalk(x, y, who = player) {
  if (!inMap(x, y) || blocked.has(K(x, y)) || npcAt(x, y)) return false;
  if (who !== player && player.x === x && player.y === y) return false;
  if (!player.inCart && cart.x === x && cart.y === y) return false;
  return true;
}

// ---------- Suelo pre-dibujado ----------
let groundCanvas;
function paintGround() {
  groundCanvas = document.createElement("canvas"); groundCanvas.width = MW * TS; groundCanvas.height = MH * TS;
  const g = groundCanvas.getContext("2d"); g.imageSmoothingEnabled = false;
  const rnd = (x, y, k) => { let n = Math.imul(x * 374761393 + y * 668265263 + k * 1442695041, 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
  // se usa solo el centro de cada baldosa (los bordes tienen sombra) para que el suelo quede continuo
  const draw = (name, x, y) => { const im = IMG[name], m = 14; g.drawImage(im, m, m, im.width - 2 * m, im.height - 2 * m, x * TS, y * TS, TS, TS); };
  ground.forEach((row, y) => row.forEach((c, x) => {
    if (c === "g") { const r = rnd(x, y, 1); draw(r < 0.75 ? "suelo_pasto" : ["suelo_pasto_flores", "suelo_pasto_flores2", "suelo_pasto_flores3"][Math.floor(r * 12) % 3], x, y); }
    if (c === "d") draw("suelo_tierra", x, y);
    if (c === "s") draw(rnd(x, y, 2) < 0.5 ? "suelo_piedra" : "suelo_piedra2", x, y);
    if (c === "w") draw(rnd(x, y, 3) < 0.25 ? "suelo_agua_nenufar" : "suelo_agua", x, y);
  }));
}

// ---------- Entrada ----------
const held = new Set();
const KEYMAP = { ArrowUp: "up", KeyW: "up", ArrowDown: "down", KeyS: "down", ArrowLeft: "left", KeyA: "left", ArrowRight: "right", KeyD: "right" };
let started = false, talking = null, dialogKeys = null;
addEventListener("keydown", (e) => {
  if (talking && dialogKeys) { dialogKeys(e); return; }
  if (KEYMAP[e.code]) { held.add(KEYMAP[e.code]); e.preventDefault(); }
  if (["Space", "Enter", "KeyE"].includes(e.code) && started && !talking) { e.preventDefault(); action(); }
  if (e.code === "Escape") closePanel();
});
addEventListener("keyup", (e) => KEYMAP[e.code] && held.delete(KEYMAP[e.code]));
addEventListener("blur", () => held.clear()); // si cambiás de ventana, el personaje deja de caminar

// ---------- Sonido y música ----------
const SND = {}; ["comprar", "moneda", "mision", "menu", "aprender", "dano"].forEach((s) => (SND[s] = new Audio(`${A}sonidos/${s}.wav`)));
const play = (s, v = 0.5) => { try { const a = SND[s].cloneNode(); a.volume = v; a.play(); } catch {} };
const music = new Audio(`${A}musica/market_town_lullaby.mp3`); music.loop = true; music.volume = 0.25;
$("btn-music").onclick = () => { if (music.paused) { music.play(); $("btn-music").textContent = "♪ ON"; } else { music.pause(); $("btn-music").textContent = "♪ OFF"; } };
$("play").onclick = () => { $("intro").classList.add("hidden"); started = true; play("menu"); music.play().catch(() => {}); $("btn-music").textContent = "♪ ON"; };

// ---------- Voz ----------
let enVoices = [];
const loadVoices = () => (enVoices = speechSynthesis.getVoices().filter((v) => v.lang.startsWith("en")));
if ("speechSynthesis" in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
function say(text, v = {}) {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/\(.*?\)/g, "").replace(/[^\x00-\x7F]/g, ""));
  u.lang = "en-US";
  u.voice = enVoices.find((x) => x.lang === "en-US" && /natural|google|aria|jenny|guy/i.test(x.name)) || enVoices[0] || null;
  u.pitch = v.pitch ?? 1; u.rate = (v.rate ?? 0.9) * (v.slow ? 0.6 : 1);
  music.volume = 0.08; u.onend = () => (music.volume = 0.25);
  speechSynthesis.speak(u);
}
const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9' ]/g, "").replace(/\s+/g, " ").trim();
const similarity = (a, b) => { const X = norm(a).split(" "), Y = new Set(norm(b).split(" ")); return X.filter((w) => Y.has(w)).length / X.length; };

// ---------- Acción (ESPACIO) ----------
function findTarget() {
  const [dx, dy] = DIRS[player.dir], fx = player.x + dx, fy = player.y + dy;
  const n = npcAt(fx, fy); if (n) return { npc: n };
  const st = stallAt(fx, fy); if (st) return { stall: st };
  const around = [...Object.values(DIRS), [1, 1], [1, -1], [-1, 1], [-1, -1]];
  for (const [ax, ay] of around) if (cart.x === player.x + ax && cart.y === player.y + ay) return { cart: true };
  for (const [ax, ay] of around) { const m = npcAt(player.x + ax, player.y + ay); if (m) return { npc: m }; }
  for (const [ax, ay] of around) { const s = stallAt(player.x + ax, player.y + ay); if (s) return { stall: s }; }
  return null;
}
function action() {
  if (player.inCart) return exitCart();
  const t = findTarget();
  if (!t) return;
  if (t.npc) openDialog(t.npc);
  else if (t.stall) openStall(t.stall);
  else if (t.cart) enterCart();
}
function enterCart() {
  if (!S.started) return toast("Primero hablá con mamá (está frente a tu casa).");
  if (!S.fixed) { play("dano"); return toast("🛞 <b>The wheel is broken!</b> = ¡La rueda está rota! Llevala a la herrería (BLACKSMITH)."); }
  player.inCart = S.inCart = true;
  player.x = player.rx = cart.x; player.y = player.ry = cart.y; player.dir = cart.dir;
  play("menu"); toast("🛒 <b>Get on the cart!</b> = ¡Subí a la carreta! · Va por los caminos. ESPACIO para bajar.");
  learn("Get on the cart!", "¡Subí a la carreta!");
}
function exitCart() {
  const spots = [...Object.values(DIRS), [1, 1], [-1, 1], [1, -1], [-1, -1]].map(([dx, dy]) => [cart.x + dx, cart.y + dy]);
  player.inCart = false;
  const spot = spots.find(([x, y]) => canWalk(x, y));
  if (!spot) { player.inCart = true; return toast("No hay lugar para bajar acá."); }
  S.inCart = false; [player.x, player.y] = spot; player.rx = player.x; player.ry = player.y;
  toast("🚶 <b>Get off the cart</b> = Bajate de la carreta"); learn("Get off the cart.", "Bajate de la carreta."); save();
}

// ---------- Diálogos ----------
const facing = (a, b) => (Math.abs(b.x - a.x) > Math.abs(b.y - a.y) ? (b.x > a.x ? "right" : "left") : (b.y > a.y ? "down" : "up"));
function openDialog(npc) { talking = npc; held.clear(); npc.dir = facing(npc, player); showNode(npc, npc.nodes[npc.start(S)]); }
function learn(en, es) { S.learned[en] = es; }

function openStall(st) {
  const it = ITEMS[st.item];
  const others = Object.keys(ITEMS).filter((k) => k !== st.item).sort(() => Math.random() - 0.5).slice(0, 2);
  const s = SILLY[Math.floor(Math.random() * SILLY.length)];
  const needed = S.list.includes(st.item) && !S.cart.includes(st.item);
  const options = [
    { en: it.say, es: it.es, ok: true, next: needed ? "want" : "not" },
    ...others.map((k) => ({ en: ITEMS[k].say, es: ITEMS[k].es, reaction: "Hmm... no! Look again! 👀" })), s,
  ].sort(() => Math.random() - 0.5);
  const fake = {
    name: "Puesto del mercado", img: IMG["obj_" + it.img].src, pixelImg: true, voice: { pitch: 1.2 },
    nodes: {
      q: { say: "What is this?", es: "¿Qué es esto?", options },
      want: { say: `Yes! You need ${it.word}. Do you want to take it?`, es: `¡Sí! Necesitás ${it.wes}. ¿Lo querés llevar?`,
        options: [{ en: `Yes, I need ${it.word}.`, es: `Sí, necesito ${it.wes}.`, ok: true, do: (st2) => { st2.cart.push(st.item); play("comprar"); toast(`🧺 Agarraste: <b>${it.word}</b> (${it.wes})`); } },
          { en: "No, I need a dragon.", es: "No, necesito un dragón.", reaction: "A dragon?! 🐉 This is a food stall!" }] },
      not: { say: "It's not on your list.", es: "No está en tu lista.", options: [{ en: "Okay, thanks.", es: "Bueno, gracias.", ok: true }] },
    },
  };
  talking = fake; held.clear(); showNode(fake, fake.nodes.q);
}

function showNode(npc, node) {
  const opts = node.options.filter((o) => !o.show || o.show(S));
  const img = npc.img || IMG[`${npc.sprite}/portrait`].src;
  const d = $("dialog");
  d.className = "";
  d.innerHTML = `
    <div class="who"><img class="portrait ${npc.pixelImg ? "item" : ""}" src="${img}"><div class="name">${npc.name}</div></div>
    <div class="talk">
      <div class="line">${node.say}</div>
      <div class="tools">
        <button class="tool" data-act="again">🔊 Escuchar</button>
        <button class="tool" data-act="slow">🐢 Lento</button>
        <button class="tool" data-act="es">🇪🇸 ¿Qué dijo?</button>
      </div>
      <div class="es hidden">${node.es}</div>
      <div class="feedback"></div>
      <div class="opts"></div>
      ${Recognition ? `<button class="mic">🎤 Respondé hablando</button><div class="heard"></div>` : ""}
    </div>`;
  d.querySelector('[data-act="again"]').onclick = () => say(node.say, npc.voice);
  d.querySelector('[data-act="slow"]').onclick = () => say(node.say, { ...npc.voice, slow: true });
  d.querySelector('[data-act="es"]').onclick = (e) => { d.querySelector(".es").classList.remove("hidden"); e.currentTarget.remove(); };
  const box = d.querySelector(".opts"), fb = d.querySelector(".feedback"), pic = d.querySelector(".portrait");
  const buttons = opts.map((o, i) => {
    const b = document.createElement("button");
    b.className = "opt";
    b.innerHTML = `<span class="num">${i + 1}</span> ${o.en} <span class="hear" title="Escuchar">🔊</span>`;
    b.querySelector(".hear").onclick = (e) => { e.stopPropagation(); say(o.en, { pitch: 1.05 }); };
    b.onclick = () => choose(o, b);
    box.append(b);
    return b;
  });
  dialogKeys = (e) => { const n = parseInt(e.key); if (n >= 1 && n <= buttons.length) buttons[n - 1].click(); };
  setTimeout(() => say(node.say, npc.voice), 120);

  let locked = false;
  function choose(o, b) {
    if (locked || b.disabled) return;
    if (o.ok) {
      locked = true;
      S.xp += 10; learn(o.en, o.es);
      b.classList.add("right"); play("aprender", 0.4);
      fb.className = "feedback good";
      fb.innerHTML = `✔ <b>“${o.en}”</b> = ${o.es}`;
      say(o.en, { pitch: 1.05 });
      const before = S.coins;
      if (o.do) o.do(S);
      if (S.coins !== before) setTimeout(() => play("moneda"), 400);
      save(); updateHud();
      setTimeout(() => (o.next ? showNode(npc, npc.nodes[o.next]) : closeDialog()), 1700);
    } else {
      b.disabled = true; b.classList.add("wrong"); play("dano", 0.4);
      pic.classList.remove("boing"); void pic.offsetWidth; pic.classList.add("boing");
      shake = 14;
      fb.className = "feedback bad";
      fb.innerHTML = `<div class="reaction">“${o.reaction}”</div>
        ✘ Elegiste <b>“${o.en}”</b>, que significa <b>“${o.es}”</b>. ¡No tiene sentido acá! Probá otra.`;
      setTimeout(() => say(o.reaction, npc.voice), 300);
      learn(o.en, o.es); save();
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
      alts.forEach((a) => opts.forEach((o, i) => { const sc = similarity(o.en, a); if (sc > best.score && !buttons[i].disabled) best = { score: sc, o, i, a }; }));
      if (best.score >= 0.6) { heard.innerHTML = `Dijiste: “${best.a}” · ${Math.round(best.score * 100)}% 🎉`; S.xp += 5; choose(best.o, buttons[best.i]); }
      else heard.innerHTML = `Entendí: “${alts[0]}”. No coincide con ninguna opción, probá de nuevo.`;
    };
    rec.onerror = (e) => (heard.textContent = e.error === "not-allowed" ? "Permití el micrófono en el navegador 🙏" : "No te escuché, probá de nuevo");
    rec.onend = () => mic.classList.remove("listening");
    rec.start();
  };
}
function closeDialog() { $("dialog").className = "hidden"; talking = null; dialogKeys = null; NPCS.forEach((n) => (n.dir = n.home)); updateHud(); }

// ---------- Interfaz ----------
let toastTimer;
function toast(html) { const t = $("toast"); t.innerHTML = html; t.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 3800); }
function openPanel(html) { $("panel").innerHTML = html + `<button class="close-panel">Cerrar</button>`; $("panel").className = ""; $("panel").querySelector(".close-panel").onclick = closePanel; }
function closePanel() { $("panel").className = "hidden"; }
$("btn-quests").onclick = () => {
  openPanel(`<h2>📜 Misiones</h2><ul class="quests">${QUESTS.map((q) => `<li class="${q.done(S) ? "done" : ""}">${q.done(S) ? "☑" : "☐"} ${q.text}</li>`).join("")}</ul>
    <h3>🧺 Lista de mamá</h3><ul class="quests">${[...S.list, "bread"].map((i) => { const ok = i === "bread" ? S.bread : S.cart.includes(i);
      return `<li class="${ok ? "done" : ""}">${ok ? "☑" : "☐"} <img class="ico" src="${IMG["obj_" + ITEMS[i].img].src}"> ${ITEMS[i].word} <small>(${ITEMS[i].wes})</small></li>`; }).join("")}</ul>
    <button class="reset">↺ Empezar de nuevo</button>`);
  $("panel").querySelector(".reset").onclick = () => { if (confirm("¿Borrar el progreso y empezar de nuevo?")) { localStorage.removeItem(SAVE); location.reload(); } };
};
$("btn-dict").onclick = () => {
  const e = Object.entries(S.learned);
  openPanel(`<h2>📕 Frases (${e.length})</h2>${e.length ? `<ul class="dict">${e.map(([en, es]) => `<li><button class="tool" data-en="${en.replace(/"/g, "")}">🔊</button> <b>${en}</b> — ${es}</li>`).join("")}</ul>` : "<p>Todavía nada. ¡Hablá con alguien!</p>"}`);
  $("panel").querySelectorAll("[data-en]").forEach((b) => (b.onclick = () => say(b.dataset.en)));
};
function updateHud() {
  $("coins").textContent = S.coins;
  const got = [...S.cart, ...(S.bread ? ["bread"] : [])];
  $("cart").innerHTML = got.map((i) => `<img src="${IMG["obj_" + ITEMS[i].img].src}">`).join("");
  const q = QUESTS.find((q) => !q.done(S));
  $("goal").textContent = q ? "▶ " + q.text : "★ ¡Completaste todo!";
}

// ---------- Efectos ----------
let shake = 0;
function celebrate() {
  const c = $("confetti");
  for (let i = 0; i < 70; i++) { const p = document.createElement("span"); p.textContent = ["★", "♥", "✦", "●"][i % 4]; p.style.color = ["#ffcd75", "#b13e53", "#41a6f6", "#38b764"][i % 4];
    p.style.left = Math.random() * 100 + "vw"; p.style.animationDelay = Math.random() * 1.5 + "s"; c.append(p); }
  setTimeout(() => (c.innerHTML = ""), 5000);
  play("mision", 0.6);
  setTimeout(() => say("Congratulations! You did it!"), 900);
}

// ---------- Bucle ----------
let last = performance.now(), t = 0, walkerClock = 0;
function loop(now) { const dt = Math.min(50, now - last); last = now; t += dt; update(dt); draw(); requestAnimationFrame(loop); }
function ease(o, speed) {
  o.rx += Math.sign(o.x - o.rx) * Math.min(Math.abs(o.x - o.rx), speed);
  o.ry += Math.sign(o.y - o.ry) * Math.min(Math.abs(o.y - o.ry), speed);
}
function update(dt) {
  const arrived = player.rx === player.x && player.ry === player.y;
  if (arrived && started && !talking && held.size) {
    const d = [...held].pop(); player.dir = d;
    const [dx, dy] = DIRS[d], nx = player.x + dx, ny = player.y + dy;
    if (player.inCart) {
      cart.dir = d;
      if (inMap(nx, ny) && ROADISH.includes(ground[ny][nx]) && canWalk(nx, ny)) { player.x = cart.x = nx; player.y = cart.y = ny; }
    } else if (canWalk(nx, ny)) { player.x = nx; player.y = ny; if (Math.random() < 0.1) save(); }
  }
  ease(player, dt / (player.inCart ? 160 : 260));
  if (player.inCart) { cart.rx = player.rx; cart.ry = player.ry; }
  // la vecina que pasea
  walkerClock += dt;
  if (walkerClock > 900 && talking !== WALKER) {
    walkerClock = 0;
    const [a, b] = WALKER.route, goal = WALKER.goingBack ? a : b;
    if (WALKER.x === goal[0]) WALKER.goingBack = !WALKER.goingBack;
    else { const nx = WALKER.x + Math.sign(goal[0] - WALKER.x); WALKER.dir = nx > WALKER.x ? "right" : "left"; if (canWalk(nx, WALKER.y, WALKER) && !(cart.x === nx && cart.y === WALKER.y)) WALKER.x = nx; }
  }
  NPCS.forEach((n) => ease(n, dt / 260));
  const tg = started && !talking && (player.inCart ? { exit: 1 } : findTarget());
  $("prompt").classList.toggle("hidden", !tg);
  if (tg) $("prompt").innerHTML = tg.exit ? "ESPACIO: bajar de la carreta" : tg.cart ? "ESPACIO: subir a la carreta 🛒" : tg.npc ? `ESPACIO: hablar con ${tg.npc.name}` : "ESPACIO: mirar el puesto";
  if (shake > 0) shake -= dt / 25;
}

function drawChar(c, X, Y, walking) {
  const side = c.dir === "left" || c.dir === "right";
  const base = side ? "side" : c.dir;
  const name = walking ? `walk_${base}_${Math.floor(t / 130) % 4}` : base;
  const im = IMG[`${c.sprite}/${name}`];
  if (!im || !im.width) return;
  const cx = X + TS / 2, by = Y + TS - 6;
  ctx.fillStyle = "rgba(0,0,0,.25)"; ctx.beginPath(); ctx.ellipse(cx, by - 2, 20, 7, 0, 0, 7); ctx.fill();
  ctx.save();
  if (c.dir === "right") { ctx.translate(cx * 2, 0); ctx.scale(-1, 1); }
  ctx.drawImage(im, Math.round(cx - im.width / 2), Math.round(by - im.height));
  ctx.restore();
}
function drawProp(p) {
  const im = IMG[p.src || p.img]; if (!im || !im.width) return;
  const cx = p.x * TS + TS / 2, by = p.y * TS + TS;
  ctx.drawImage(im, Math.round(cx - im.width / 2), Math.round(by - im.height + 6));
  if (p.sign) {
    ctx.font = "26px VT323, monospace"; const w = ctx.measureText(p.sign).width + 20, sx = cx - w / 2, sy = by - im.height - 30;
    ctx.fillStyle = "#3a2414"; ctx.fillRect(sx - 3, sy - 3, w + 6, 34); ctx.fillStyle = "#8b5a2b"; ctx.fillRect(sx, sy, w, 28);
    ctx.fillStyle = "#ffcd75"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(p.sign, cx, sy + 15);
  }
  if (p.stall) {
    const ic = IMG["obj_" + ITEMS[p.stall.item].img], bob = Math.sin(t / 300 + p.x) * 3;
    ctx.fillStyle = "rgba(255,255,255,.85)"; ctx.beginPath(); ctx.arc(cx, by - im.height - 6 + bob, 26, 0, 7); ctx.fill();
    ctx.drawImage(ic, cx - 24, by - im.height - 30 + bob, 48, 48);
    if (S.cart.includes(p.stall.item)) { ctx.fillStyle = "#38b764"; ctx.font = "30px VT323"; ctx.fillText("✔", cx + 22, by - im.height - 24); }
  }
}
function drawCart() {
  const im = IMG.carreta, cx = cart.rx * TS + TS / 2, by = cart.ry * TS + TS;
  ctx.save();
  if (cart.dir === "right") { ctx.translate(cx * 2, 0); ctx.scale(-1, 1); }
  ctx.drawImage(im, Math.round(cx - im.width / 2), Math.round(by - im.height + 4));
  ctx.restore();
  if (player.inCart) {
    const pim = IMG["tobias/" + (cart.dir === "up" ? "up" : cart.dir === "down" ? "down" : "side")];
    ctx.save(); if (cart.dir === "right") { ctx.translate(cx * 2, 0); ctx.scale(-1, 1); }
    ctx.drawImage(pim, Math.round(cx - pim.width / 2), Math.round(by - im.height - pim.height + 52 + Math.sin(t / 60) * 1.5)); ctx.restore();
  }
}
function bubble(x, y, text, color = "#ffcd75") {
  const b = Math.floor(t / 300) % 2 * 3;
  ctx.fillStyle = "#1a1c2c"; ctx.fillRect(x - 15, y - 34 - b, 30, 30); ctx.fillStyle = color; ctx.fillRect(x - 12, y - 31 - b, 24, 24);
  ctx.fillStyle = "#1a1c2c"; ctx.font = "28px VT323"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(text, x, y - 18 - b);
}

function draw() {
  let cx = Math.round(player.rx * TS + TS / 2 - VW / 2), cy = Math.round(player.ry * TS + TS / 2 - VH / 2);
  cx = Math.max(0, Math.min(MW * TS - VW, cx)); cy = Math.max(0, Math.min(MH * TS - VH, cy));
  if (shake > 0) { cx += Math.round((Math.random() - 0.5) * shake); cy += Math.round((Math.random() - 0.5) * shake); }
  ctx.imageSmoothingEnabled = false;
  ctx.save(); ctx.translate(-cx, -cy);
  ctx.drawImage(groundCanvas, 0, 0);
  const things = PROPS.map((p) => ({ y: p.y, draw: () => drawProp(p) }));
  NPCS.forEach((n) => things.push({ y: n.ry + 0.01, draw: () => {
    const X = Math.round(n.rx * TS), Y = Math.round(n.ry * TS), walking = n.rx !== n.x || n.ry !== n.y;
    drawChar(n, X, Y, walking);
    if (started && !talking && n.hasNew(S)) bubble(X + TS / 2, Y - 10, "!");
  } }));
  things.push({ y: cart.ry + 0.02, draw: () => {
    drawCart();
    if (started && S.started && !S.fixed && !player.inCart) bubble(cart.rx * TS + TS / 2, cart.ry * TS - 20, "🛞", "#ef7d57");
  } });
  if (!player.inCart) things.push({ y: player.ry + 0.03, draw: () => {
    const walking = player.rx !== player.x || player.ry !== player.y;
    drawChar(player, Math.round(player.rx * TS), Math.round(player.ry * TS), walking);
  } });
  things.sort((a, b) => a.y - b.y).forEach((o) => o.draw());
  ctx.restore();
}

// ---------- Inicio ----------
loadAll().then(() => {
  paintGround();
  if (player.inCart) { player.x = player.rx = cart.x; player.y = player.ry = cart.y; }
  if (S.started) $("play").textContent = "▶ CONTINUAR";
  $("play").disabled = false; $("loading").classList.add("hidden");
  updateHud();
  requestAnimationFrame(loop);
});
