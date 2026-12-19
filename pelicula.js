// =============== Hello City — La serie (piloto) ===============
// Un reproductor de escenas: fondo con movimiento de cámara, personajes que entran y hablan con su voz,
// respuestas del jugador, pausas de la profe y desafíos de escucha. Independiente del juego de la ciudad.
const $ = (id) => document.getElementById(id);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const esc = (t) => String(t).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));

// ---------- Recursos ----------
const SHEET = "assets/propio/interiores.webp";
// recortes de cada ambiente dentro de la hoja de interiores [x, y, ancho, alto]
const ROOMS = {
  bank: [10, 8, 372, 212], library: [790, 8, 360, 212], cityhall: [10, 236, 372, 208], garage: [790, 236, 360, 208],
  clothes: [10, 458, 372, 176], lobby: [790, 458, 360, 176], home: [10, 647, 372, 180], grandma: [790, 647, 360, 180],
  coffee: [10, 838, 372, 182], market: [790, 838, 360, 182],
};
const CAST = {
  landlady: { name: "Mrs. Brown", img: "assets/personajes/nuevos/o0_4.png" },
  sam: { name: "Sam", img: "assets/personajes/sam.png" },
  lisa: { name: "Lisa", img: "assets/personajes/lisa.png" },
  jake: { name: "Jake", img: "assets/personajes/jake.png" },
  kim: { name: "Kim", img: "assets/personajes/kim.png" },
  carlos: { name: "Carlos", img: "assets/personajes/carlos.png" },
  buddy: { name: "Buddy", img: "assets/personajes/buddy.png", pet: true },
  teacher: { name: "Ms. Johnson", img: "assets/personajes/johnson.png" },
  chico: { name: "Vos", img: "assets/jugador/cut/chico-hd.png" },
  chica: { name: "Vos", img: "assets/jugador/cut/chica-hd.png" },
};
const IMG = {};
const load = (src) => IMG[src] || (IMG[src] = new Promise((res) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; }));

// ---------- Voces (mismos audios que el juego) ----------
const vozNorm = (t) => String(t || "").replace(/[^\p{L}\p{N}\s.,!?'’$-]/gu, "").replace(/’/g, "'").replace(/\s+/g, " ").trim();
let VOZ = {};
const vozReady = fetch("assets/voces/index.json").then((r) => (r.ok ? r.json() : {})).then((j) => (VOZ = j || {})).catch(() => {});
let audio = null;
function stopVoice() { if (audio) { audio.onended = null; audio.pause(); audio = null; } speechSynthesis?.cancel(); }
function speak(text) {
  stopVoice();
  return new Promise((done) => {
    const f = VOZ[vozNorm(text)];
    if (f) { audio = new Audio("assets/voces/" + f); audio.playbackRate = ST.rate || 1; audio.onended = done; audio.onerror = done; audio.play().catch(done); return; }
    if (!("speechSynthesis" in window)) return done();
    const u = new SpeechSynthesisUtterance(vozNorm(text)); u.lang = "en-US"; u.rate = 0.95 * (ST.rate || 1); u.onend = done; u.onerror = done;
    speechSynthesis.speak(u);
  });
}

// ---------- Escenario ----------
const ST = { stars: 0, es: localStorage.getItem("hc-peli-es") !== "0", me: localStorage.getItem("hc-peli-me") || "", actors: {} };
const bg = $("bg"), bgx = bg.getContext("2d");
async function setScene(room) {
  const serie = !ROOMS[room], im = await load(serie ? `assets/serie/${room}.webp` : SHEET), r = serie ? [0, 0, im.width, im.height] : ROOMS[room];
  bg.classList.remove("kb"); void bg.offsetWidth;
  bgx.imageSmoothingEnabled = !serie; const k = serie ? 1 : 2; bg.width = r[2] * k; bg.height = r[3] * k;
  bgx.drawImage(im, r[0], r[1], r[2], r[3], 0, 0, bg.width, bg.height);
  bg.classList.add("kb");
  Object.keys(ST.actors).forEach(leave);
}
async function frame(src, col = 1, row = 0) {
  const im = await load(src), c = document.createElement("canvas"); c.width = 64; c.height = 84;
  if (im) { const x = c.getContext("2d"); x.imageSmoothingEnabled = false; x.drawImage(im, col * 64, row * 84, 64, 84, 0, 0, 64, 84); }
  return c;
}
async function enter(id, side = "right") {
  const c = await frame(CAST[id].img); c.className = "actor" + (CAST[id].pet ? " pet" : "");
  const pos = { left: "8%", right: "62%", center: "36%" }[side];
  c.style.left = side === "left" ? "-30%" : "110%";
  $("actors").appendChild(c); ST.actors[id] = c;
  await wait(30); c.classList.add("in"); c.style.left = pos;
  await wait(500);
}
function leave(id) { const c = ST.actors[id]; if (!c) return; c.style.opacity = 0; setTimeout(() => c.remove(), 500); delete ST.actors[id]; }
function focus(id) { Object.entries(ST.actors).forEach(([k, c]) => { c.classList.toggle("dim", k !== id); c.classList.toggle("talk", k === id); }); }
function calm() { Object.values(ST.actors).forEach((c) => c.classList.remove("talk", "dim")); }
const nameOf = (id) => (id === "me" ? "Vos" : CAST[id]?.name || id);

// ---------- Pasos del guion ----------
function clickToGo(el) { return new Promise((r) => { const go = () => { el.removeEventListener("click", go); removeEventListener("keydown", key); r(); }; const key = (e) => { if (e.key === "Enter" || e.key === " ") go(); }; el.addEventListener("click", go); addEventListener("keydown", key); }); }

async function card({ title, sub, text }) {
  const c = $("card"); c.classList.remove("hidden");
  c.innerHTML = `${sub ? `<h2>${sub}</h2>` : ""}${title ? `<h1>${title}</h1>` : ""}${text ? `<p>${text}</p>` : ""}<div class="hint">Tocá para seguir</div>`;
  await clickToGo(c); c.classList.add("hidden");
}
async function line({ who, en, es }) {
  const s = $("sub"); s.classList.remove("hidden");
  focus(who === "me" ? ST.me : who);
  s.innerHTML = `<div class="who">${nameOf(who)}<button title="Escuchar de nuevo">🔊</button></div><div class="en">${esc(en)}</div><div class="es">${esc(es || "")}</div><div class="tap">Tocá para seguir ▶</div>`;
  s.querySelector("button").onclick = (e) => { e.stopPropagation(); speak(en); };
  speak(en).then(calm);
  await clickToGo(s); stopVoice(); calm();
}
// el jugador elige qué decir; si se equivoca, el personaje reacciona y vuelve a probar
async function ask({ who, en, es, opts }) {
  const s = $("sub"); s.classList.remove("hidden"); focus(who);
  const shuffled = [...opts].sort(() => Math.random() - 0.5);
  s.innerHTML = `<div class="who">${nameOf(who)}<button title="Escuchar de nuevo">🔊</button></div><div class="en">${esc(en)}</div><div class="es">${esc(es || "")}</div>
    <div class="opts">${shuffled.map((o, i) => `<button class="opt" data-i="${i}"><b>${i + 1}</b><span>${esc(o.en)}<small>${esc(o.es)}</small></span></button>`).join("")}</div>
    <div class="react"></div><div class="row">${micOk() ? `<button class="btn ghost" id="mic">🎤 Decilo en voz alta</button>` : ""}</div>`;
  s.querySelector(".who button").onclick = () => speak(en);
  speak(en).then(calm);
  let first = true;
  return new Promise((done) => {
    const pick = async (i) => {
      const o = shuffled[i], b = s.querySelectorAll(".opt")[i]; if (!o || b.disabled) return;
      stopVoice();
      if (o.ok) {
        s.querySelectorAll(".opt").forEach((x) => (x.disabled = true)); b.classList.add("good");
        if (first) { ST.stars++; $("stars").textContent = `⭐ ${ST.stars}`; }
        srsAdd(o.en, o.es, first);
        removeEventListener("keydown", key);
        focus(ST.me); await speak(o.en); calm(); await wait(250); done(o);
      } else {
        first = false; b.classList.add("bad"); b.disabled = true;
        const a = ST.actors[who]; a?.classList.add("shake"); setTimeout(() => a?.classList.remove("shake"), 450);
        focus(ST.me); await speak(o.en); focus(who);
        s.querySelector(".react").textContent = o.re || "Hmm… 🤔";
        await speak(o.re || "Hmm, that doesn't make sense!"); calm();
      }
    };
    const key = (e) => { const n = parseInt(e.key); if (n >= 1 && n <= shuffled.length) pick(n - 1); };
    addEventListener("keydown", key);
    s.querySelectorAll(".opt").forEach((b, i) => (b.onclick = () => pick(i)));
    const m = $("mic"); if (m) m.onclick = () => listen((said) => {
      const score = (t) => { const A = vozNorm(t).toLowerCase().split(" "), B = new Set(said.toLowerCase().split(/\W+/)); return A.filter((w) => B.has(w)).length / A.length; };
      const best = shuffled.map((o, i) => [score(o.en), i]).sort((a, b) => b[0] - a[0])[0];
      if (best[0] >= 0.5) pick(best[1]); else s.querySelector(".react").textContent = `Escuché “${said}”. Probá de nuevo o tocá una opción.`;
    });
  });
}
const micOk = () => !!(window.SpeechRecognition || window.webkitSpeechRecognition);
function listen(cb) { const R = window.SpeechRecognition || window.webkitSpeechRecognition; const r = new R(); r.lang = "en-US"; r.onresult = (e) => cb(e.results[0][0].transcript); r.start(); }

// desafío: solo audio, sin subtítulos, con tiempo
async function challenge({ who, en, q, opts, a, time = 12 }) {
  const s = $("sub"); s.classList.remove("hidden"); focus(who);
  s.innerHTML = `<div class="who">⚡ Desafío: solo audio<button title="Escuchar de nuevo">🔊</button></div><div class="en">${esc(q)}</div>
    <div class="opts">${opts.map((o, i) => `<button class="opt" data-i="${i}"><b>${i + 1}</b><span>${esc(o)}</span></button>`).join("")}</div>
    <div class="timer"><i></i></div><div class="react"></div>`;
  s.querySelector(".who button").onclick = () => speak(en);
  await speak(en); calm();
  const bar = s.querySelector(".timer i"); bar.style.transitionDuration = time + "s"; void bar.offsetWidth; bar.style.width = "0%";
  return new Promise((done) => {
    let over = false;
    const end = async (ok, i) => {
      if (over) return; over = true; clearTimeout(t); removeEventListener("keydown", key);
      s.querySelectorAll(".opt").forEach((x) => (x.disabled = true));
      s.querySelectorAll(".opt")[a].classList.add("good"); if (!ok && i != null) s.querySelectorAll(".opt")[i].classList.add("bad");
      if (ok) { ST.stars += 2; $("stars").textContent = `⭐ ${ST.stars}`; }
      s.querySelector(".react").innerHTML = `${ok ? "¡Bien! +2 ⭐" : i == null ? "¡Se acabó el tiempo!" : "Casi…"} Dijo: <b>“${esc(en)}”</b>`;
      await wait(2600); done();
    };
    const t = setTimeout(() => end(false), time * 1000);
    const key = (e) => { const n = parseInt(e.key); if (n >= 1 && n <= opts.length) end(n - 1 === a, n - 1); };
    addEventListener("keydown", key);
    s.querySelectorAll(".opt").forEach((b, i) => (b.onclick = () => end(i === a, i)));
  });
}
// pausa de la profe: la película se congela y aparece Ms. Johnson
async function tip({ title, text, ex = [] }) {
  $("stage").classList.add("frozen"); $("sub").classList.add("hidden");
  const t = $("tip"); t.classList.remove("hidden");
  const face = await frame(CAST.teacher.img);
  t.innerHTML = `<div class="head"></div><p>${text}</p>${ex.map(([en, es]) => `<div class="ex" data-en="${esc(en)}"><b>🔊 ${esc(en)}</b><span>${esc(es)}</span></div>`).join("")}<div class="row"><button class="btn">Seguir la película ▶</button></div>`;
  const h = t.querySelector(".head"); h.append(face); h.insertAdjacentHTML("beforeend", `<div>⏸ ${title}<small>Ms. Johnson pausa la escena</small></div>`);
  t.querySelectorAll(".ex").forEach((e) => (e.onclick = () => speak(e.dataset.en)));
  await new Promise((r) => (t.querySelector(".btn").onclick = r));
  stopVoice(); t.classList.add("hidden"); $("stage").classList.remove("frozen");
}
// elegir personaje
async function chooseMe() {
  if (ST.me) return;
  const c = $("card"); c.classList.remove("hidden");
  c.innerHTML = `<h2>Antes de empezar</h2><h1>¿Quién sos?</h1><div class="picks"></div>`;
  const picks = c.querySelector(".picks");
  for (const id of ["chico", "chica"]) { const b = document.createElement("button"); b.className = "pick"; b.append(await frame(CAST[id].img)); b.insertAdjacentHTML("beforeend", id === "chico" ? "Chico" : "Chica"); b.dataset.id = id; picks.append(b); }
  ST.me = await new Promise((r) => picks.querySelectorAll(".pick").forEach((b) => (b.onclick = (e) => { e.stopPropagation(); r(b.dataset.id); })));
  localStorage.setItem("hc-peli-me", ST.me); c.classList.add("hidden");
}

// ---------- Episodio 1: Llegada ----------
const EP1 = [
  { t: "card", sub: "Hello City · Temporada 1", title: "Episodio 1: Llegada", text: "Un avión, una valija y cero amigos. Hoy empieza tu vida en Estados Unidos." },
  { t: "scene", room: "aeropuerto" }, { t: "enter", id: "me", side: "center" },
  { t: "line", who: "me", en: "Hello, America!", es: "¡Hola, Estados Unidos!" },
  { t: "card", text: "Primera parada: el edificio donde vas a vivir. La dueña te está esperando en la entrada…" },
  { t: "scene", room: "hall" }, { t: "enter", id: "me", side: "left" }, { t: "enter", id: "landlady", side: "right" },
  { t: "ask", who: "landlady", en: "Hi! You must be the new tenant. I'm Mrs. Brown, the landlady.", es: "¡Hola! Vos debés ser el nuevo inquilino. Soy la señora Brown, la dueña.", opts: [
    { en: "Yes! Nice to meet you, Mrs. Brown.", es: "¡Sí! Encantado, señora Brown.", ok: true },
    { en: "Yes, I am the kitchen.", es: "Sí, soy la cocina.", re: "The kitchen?! Ha ha! You're the TENANT!" }] },
  { t: "tip", title: "Presentarte", text: "Cuando conocés a alguien, lo más natural es <b>Nice to meet you!</b> (¡Encantado!). Para decir tu nombre: <b>I'm</b> + tu nombre.", ex: [["Nice to meet you!", "¡Encantado/a!"], ["I'm Alex.", "Soy Alex."], ["Nice to meet you, too!", "¡Igualmente!"]] },
  { t: "scene", room: "living" }, { t: "enter", id: "me", side: "left" }, { t: "enter", id: "landlady", side: "right" },
  { t: "ask", who: "landlady", en: "This is the living room. And where do you cook?", es: "Este es el living. ¿Y dónde cocinás?", opts: [
    { en: "In the kitchen.", es: "En la cocina.", ok: true },
    { en: "In the bathroom.", es: "En el baño.", re: "In the BATHROOM?! No, no, no!" },
    { en: "In the bedroom.", es: "En el dormitorio.", re: "Cooking in bed? Ha ha, please don't!" }] },
  { t: "ask", who: "landlady", en: "The rent is five hundred dollars a month. Is that okay?", es: "El alquiler es quinientos dólares por mes. ¿Está bien?", opts: [
    { en: "Yes, that's fine. Thank you!", es: "Sí, está bien. ¡Gracias!", ok: true },
    { en: "I rent a dog.", es: "Alquilo un perro.", re: "A dog? This is about the HOUSE!" }] },
  { t: "ask", who: "landlady", en: "Here are your keys! What time do you usually wake up?", es: "¡Acá tenés tus llaves! ¿A qué hora te despertás normalmente?", opts: [
    { en: "I usually wake up at seven.", es: "Normalmente me despierto a las siete.", ok: true },
    { en: "I wake up the kitchen.", es: "Despierto a la cocina.", re: "Ha ha! The kitchen is sleeping?" },
    { en: "Yesterday at breakfast.", es: "Ayer en el desayuno.", re: "Hmm, I asked what time you USUALLY wake up!" }] },
  { t: "line", who: "landlady", en: "You did great! Thank you so much!", es: "¡Lo hiciste genial! ¡Muchas gracias!" },

  { t: "card", text: "A la mañana siguiente… El jet lag no perdona. Necesitás café. Mucho café." },
  { t: "scene", room: "cafe" }, { t: "enter", id: "me", side: "left" }, { t: "enter", id: "sam", side: "right" },
  { t: "ask", who: "sam", en: "Hi! What can I get for you?", es: "¡Hola! ¿Qué te sirvo?", opts: [
    { en: "Can I get a coffee, please?", es: "¿Me das un café, por favor?", ok: true },
    { en: "Coffee! Now!", es: "¡Café! ¡Ya!", re: "Whoa, whoa! Say please, my friend!" },
    { en: "Can I get a horse, please?", es: "¿Me das un caballo, por favor?", re: "A HORSE?! This is a coffee shop!" }] },
  { t: "tip", title: "Pedir con buena onda", text: "En un café de EE.UU. se pide con <b>Can I get…, please?</b> Sin <i>please</i> suena brusco. Y cuando pagás: <b>Here you go</b> (acá tenés).", ex: [["Can I get a coffee, please?", "¿Me das un café, por favor?"], ["Here you go.", "Acá tenés."]] },
  { t: "ask", who: "sam", en: "Sure! Small, medium or large?", es: "¡Claro! ¿Chico, mediano o grande?", opts: [
    { en: "Large, please.", es: "Grande, por favor.", ok: true },
    { en: "Purple, please.", es: "Violeta, por favor.", re: "Purple coffee? We don't have that size!" }] },
  { t: "ask", who: "sam", en: "Do you want milk in it?", es: "¿Lo querés con leche?", opts: [
    { en: "Yes, please.", es: "Sí, por favor.", ok: true },
    { en: "Yes, and some shoes.", es: "Sí, y unos zapatos.", re: "Shoes?! That's... a very strange coffee." }] },
  { t: "challenge", who: "sam", en: "Alright, that's three dollars.", q: "¿Cuánto tenés que pagar?", opts: ["3 dólares", "13 dólares", "30 dólares"], a: 0 },
  { t: "ask", who: "sam", en: "Alright, that's three dollars.", es: "Bueno, son tres dólares.", opts: [
    { en: "Here you go.", es: "Acá tenés.", ok: true },
    { en: "I'm three.", es: "Tengo tres (años).", re: "You're three years old?! You're really tall!" }] },
  { t: "ask", who: "sam", en: "Thanks! Your coffee will be ready in a minute. Have a nice day!", es: "¡Gracias! Tu café va a estar listo en un minuto. ¡Que tengas un lindo día!", opts: [
    { en: "Thanks, you too!", es: "¡Gracias, vos también!", ok: true }] },

  { t: "card", text: "Con el café en la mano volvés al edificio. En el pasillo, alguien te saluda con una sonrisa enorme…" },
  { t: "scene", room: "hall" }, { t: "enter", id: "me", side: "left" }, { t: "enter", id: "lisa", side: "right" },
  { t: "ask", who: "lisa", en: "Hi! I'm Lisa, your new neighbor. Are you a student?", es: "¡Hola! Soy Lisa, tu nueva vecina. ¿Sos estudiante?", opts: [
    { en: "Yes, I am. I'm a student at the Language School.", es: "Sí, lo soy. Soy estudiante en la Escuela de Idiomas.", ok: true },
    { en: "Yes, I is.", es: "Sí, yo es. (incorrecto)", re: "Hmm... I is? Remember I AM!" },
    { en: "No, I'm a cat.", es: "No, soy un gato.", re: "Meow? You're a very big cat!" }] },
  { t: "tip", title: "I am · She is · We are", text: "El verbo <b>to be</b> cambia según la persona: <b>I am</b>, <b>you are</b>, <b>he/she is</b>, <b>we are</b>. Nunca <i>I is</i> ni <i>we is</i>.", ex: [["Yes, I am.", "Sí, lo soy."], ["Yes, she is.", "Sí, ella es."]] },
  { t: "ask", who: "lisa", en: "Cool! Is Ms. Johnson your teacher?", es: "¡Qué bueno! ¿La señora Johnson es tu profesora?", opts: [
    { en: "Yes, she is. She's really nice!", es: "Sí, lo es. ¡Es muy buena onda!", ok: true },
    { en: "Yes, he are.", es: "Sí, él son. (incorrecto)", re: "He are? It's SHE IS. Ms. Johnson is a woman!" },
    { en: "No, she's a pizza.", es: "No, ella es una pizza.", re: "A pizza?! Ha ha, that's crazy!" }] },
  { t: "ask", who: "lisa", en: "Are you hungry? My brother and I are at the diner later.", es: "¿Tenés hambre? Mi hermano y yo vamos a estar en el diner más tarde.", opts: [
    { en: "Yes, I am! Sounds great!", es: "¡Sí! ¡Suena genial!", ok: true },
    { en: "We is hungry.", es: "Nosotros es hambre. (incorrecto)", re: "We is? Remember WE ARE!" }] },
  { t: "ask", who: "lisa", en: "Oh, by the way, my neighbor Jake is sad. His dog is lost! He's on the corner.", es: "Ah, por cierto, mi vecino Jake está triste. ¡Su perro está perdido! Está en la esquina.", opts: [
    { en: "Oh no! I'll help him.", es: "¡Ay no! Lo voy a ayudar.", ok: true }] },
  { t: "end", text: "Un perro perdido, un vecino desesperado y una ciudad que todavía no conocés…", next: "Episodio 2: Buddy", ep: 2 },
];

// ---------- Episodio 2: Buddy ----------
const EP2 = [
  { t: "card", sub: "Hello City · Temporada 1", title: "Episodio 2: Buddy", text: "En la esquina, un chico mira para todos lados. Está a punto de llorar." },
  { t: "scene", room: "calle-dia" }, { t: "enter", id: "me", side: "left" }, { t: "enter", id: "jake", side: "right" },
  { t: "ask", who: "jake", en: "My dog Buddy is lost! He's small and brown. Are you a detective?", es: "¡Mi perro Buddy está perdido! Es chiquito y marrón. ¿Sos detective?", opts: [
    { en: "No, I'm not. But I can help you!", es: "No, no soy. ¡Pero te puedo ayudar!", ok: true },
    { en: "Yes, I'm a dinosaur detective.", es: "Sí, soy un detective dinosaurio.", re: "A DINOSAUR detective?! That's so cool... but please help me!" },
    { en: "Dogs are blue.", es: "Los perros son azules.", re: "Blue?! No! Buddy is BROWN!" }] },
  { t: "tip", title: "Describir: small, big, brown…", text: "En inglés el adjetivo va <b>antes</b> del sustantivo: <b>a small dog</b>, <b>a brown dog</b>. Y no cambia en plural: <b>small dogs</b>, nunca <i>smalls dogs</i>.", ex: [["He's small and brown.", "Es chiquito y marrón."], ["A small brown dog.", "Un perro chiquito y marrón."]] },
  { t: "challenge", who: "jake", en: "My dog Buddy is lost! He's small and brown. Are you a detective?", q: "¿Cómo es Buddy?", opts: ["Grande y negro", "Chiquito y marrón", "Chiquito y blanco"], a: 1 },
  { t: "ask", who: "jake", en: "Thank you! I think he's in the park, in the south of the neighborhood.", es: "¡Gracias! Creo que está en el parque, en el sur del barrio.", opts: [
    { en: "Okay, I'll find him!", es: "¡Bueno, lo voy a encontrar!", ok: true }] },
  { t: "card", text: "Cruzás el barrio corriendo. El parque está lleno de árboles… y en un banco, algo marrón tiembla." },
  { t: "scene", room: "parque" }, { t: "enter", id: "me", side: "left" }, { t: "enter", id: "buddy", side: "right" },
  { t: "ask", who: "buddy", en: "Woof! Woof!", es: "¡Guau! ¡Guau!", opts: [
    { en: "Hey, buddy!", es: "¡Ey, amiguito!", ok: true }] },
  { t: "ask", who: "buddy", en: "Woof... Buddy looks scared", es: "Guau… Buddy parece asustado", opts: [
    { en: "Come here, Buddy! Good boy!", es: "¡Vení, Buddy! ¡Buen chico!", ok: true },
    { en: "Go away!", es: "¡Andate!", re: "Buddy runs in a circle and sits down again." },
    { en: "Sit down, please.", es: "Sentate, por favor.", re: "Buddy is already sitting! You need him to COME!" }] },
  { t: "tip", title: "Órdenes: Come here! Sit!", text: "Para dar una orden o pedir algo se usa el verbo solo, sin <i>you</i>: <b>Come here!</b>, <b>Sit down!</b>, <b>Go away!</b> Agregá <b>please</b> para que suene amable.", ex: [["Come here, Buddy! Good boy!", "¡Vení, Buddy! ¡Buen chico!"], ["Sit down, please.", "Sentate, por favor."], ["Go away!", "¡Andate!"]] },
  { t: "ask", who: "buddy", en: "Woof! Buddy wags his tail", es: "¡Guau! Buddy mueve la cola", opts: [
    { en: "Good boy!", es: "¡Buen chico!", ok: true }] },
  { t: "card", text: "Con Buddy en brazos, volvés a la esquina. Jake te ve llegar y pega un grito." },
  { t: "scene", room: "calle-dia" }, { t: "enter", id: "me", side: "left" }, { t: "enter", id: "jake", side: "right" },
  { t: "ask", who: "jake", en: "BUDDY! You found him! Is he okay?", es: "¡BUDDY! ¡Lo encontraste! ¿Está bien?", opts: [
    { en: "Yes, he is. He's happy!", es: "Sí, está bien. ¡Está contento!", ok: true },
    { en: "No, he's a cat now.", es: "No, ahora es un gato.", re: "WHAT?! ...Oh, you're joking! Ha ha!" }] },
  { t: "ask", who: "jake", en: "You're the best! Here's five dollars from my piggy bank!", es: "¡Sos lo más! ¡Acá tenés cinco dólares de mi alcancía!", opts: [
    { en: "Thanks, Jake!", es: "¡Gracias, Jake!", ok: true }] },
  { t: "line", who: "jake", en: "Buddy and I are so happy!", es: "¡Buddy y yo estamos muy contentos!" },
  { t: "end", text: "Cinco dólares, un amigo nuevo y una heladera vacía. Mañana toca ir al supermercado…", next: "Episodio 3: Compras" },
];
// ---------- Episodio 3: Compras ----------
const EP3 = [
  { t: "card", sub: "Hello City · Temporada 1", title: "Episodio 3: Compras", text: "Primer día de clases. Y después, una heladera vacía que llenar con cinco dólares… y lo que te quede." },
  { t: "scene", room: "aula" }, { t: "enter", id: "me", side: "left" }, { t: "enter", id: "teacher", side: "right" },
  { t: "ask", who: "teacher", en: "Hi there! Welcome to the Language School! I'm Ms. Johnson, your English teacher.", es: "¡Hola! ¡Bienvenido a la Escuela de Idiomas! Soy la señora Johnson, tu profesora de inglés.", opts: [
    { en: "Hi, Ms. Johnson!", es: "¡Hola, señora Johnson!", ok: true },
    { en: "Hi, Mr. Banana!", es: "¡Hola, señor Banana!", re: "Mr. BANANA?! Ha ha! It's MS. Johnson!" }] },
  { t: "tip", title: "Mr., Mrs., Ms.", text: "<b>Mr.</b> es para hombres. <b>Mrs.</b> para mujeres casadas. <b>Ms.</b> (se dice “miz”) sirve para cualquier mujer y es lo más usado hoy. Van con el <b>apellido</b>: Ms. Johnson, nunca Ms. Sarah.", ex: [["Hi, Ms. Johnson!", "¡Hola, señora Johnson!"]] },
  { t: "ask", who: "teacher", en: "This city is a great place to start a new life. First, let's learn to say hello. Then you'll find a home, a job and new friends! Ready?", es: "Esta ciudad es un gran lugar para empezar una vida nueva. Primero, aprendamos a saludar. ¡Después vas a encontrar casa, trabajo y amigos nuevos! ¿Listo?", opts: [
    { en: "Yes, I'm ready!", es: "¡Sí, estoy listo!", ok: true },
    { en: "No, I'm a potato.", es: "No, soy una papa.", re: "A potato can't learn English! ...Or can it? Ha ha!" }] },
  { t: "card", text: "Después de clase, el supermercado. Pasillos enormes, mil marcas… y una lista: leche, huevos y manzanas." },
  { t: "scene", room: "super" }, { t: "enter", id: "me", side: "left" }, { t: "enter", id: "kim", side: "right" },
  { t: "line", who: "kim", en: "Hi! Your shopping list says milk, eggs and apples. Find them on the shelves, then come back to pay!", es: "¡Hola! Tu lista dice leche, huevos y manzanas. ¡Buscalos en las góndolas y después volvé a pagar!" },
  { t: "tip", title: "Comida básica", text: "Palabras que vas a usar todos los días en el súper. Ojo: <b>eggs</b> y <b>apples</b> llevan <b>-s</b> porque son varios.", ex: [["Milk", "Leche"], ["Eggs", "Huevos"], ["Apples", "Manzanas"], ["Bread", "Pan"]] },
  { t: "ask", who: "kim", en: "Hi! Did you find everything okay?", es: "¡Hola! ¿Encontraste todo bien?", opts: [
    { en: "Yes, thanks. How much is it?", es: "Sí, gracias. ¿Cuánto es?", ok: true },
    { en: "No, I lost my head.", es: "No, perdí la cabeza.", re: "Your head is right there! On your neck!" }] },
  { t: "challenge", who: "kim", en: "That's nine dollars. Paper or plastic?", q: "¿Cuánto es?", opts: ["5 dólares", "9 dólares", "19 dólares"], a: 1 },
  { t: "ask", who: "kim", en: "That's nine dollars. Paper or plastic?", es: "Son nueve dólares. ¿Bolsa de papel o de plástico?", opts: [
    { en: "Paper, please. Here you go.", es: "Papel, por favor. Acá tenés.", ok: true },
    { en: "Chocolate, please.", es: "Chocolate, por favor.", re: "Chocolate bags?! I wish! Paper or plastic?" }] },
  { t: "line", who: "kim", en: "Here you go. Have a nice day!", es: "Acá tenés. ¡Que tengas un lindo día!" },
  { t: "end", text: "Bolsas llenas, bolsillo vacío. Esa noche, Lisa te manda un mensaje: “¿Cenamos en el diner?”", next: "Episodio 4: Cena en el diner" },
];

// ---------- Episodio 4: Cena en el diner ----------
const EP4 = [
  { t: "card", sub: "Hello City · Temporada 1", title: "Episodio 4: Cena en el diner", text: "Primera salida de noche en la ciudad. Las luces de neón, el ruido de la calle… y Lisa esperándote en la puerta." },
  { t: "scene", room: "calle-noche" }, { t: "enter", id: "me", side: "left" }, { t: "enter", id: "lisa", side: "right" },
  { t: "ask", who: "lisa", en: "Hey! You made it! How was your day?", es: "¡Ey! ¡Llegaste! ¿Cómo estuvo tu día?", opts: [
    { en: "It was great! I went to school and to the supermarket.", es: "¡Estuvo genial! Fui a la escuela y al supermercado.", ok: true },
    { en: "It is great tomorrow.", es: "Es genial mañana.", re: "Tomorrow? I asked about TODAY! It WAS great." }] },
  { t: "tip", title: "El pasado: was y went", text: "Para hablar de algo que ya pasó: <b>is</b> → <b>was</b>, <b>go</b> → <b>went</b>. <i>How was your day?</i> se contesta con <b>It was…</b>", ex: [["It was great!", "¡Estuvo genial!"], ["I went to school.", "Fui a la escuela."]] },
  { t: "ask", who: "lisa", en: "Nice! Come on, let's go inside. I'm starving!", es: "¡Bien! Dale, entremos. ¡Me muero de hambre!", opts: [
    { en: "Me too! Let's go.", es: "¡Yo también! Vamos.", ok: true },
    { en: "I'm a starving door.", es: "Soy una puerta hambrienta.", re: "Ha ha! You're so weird. Come on!" }] },
  { t: "scene", room: "diner" }, { t: "enter", id: "me", side: "left" }, { t: "enter", id: "lisa", side: "center" }, { t: "enter", id: "carlos", side: "right" },
  { t: "ask", who: "carlos", en: "Good evening! Welcome to Joe's Diner. A table for two?", es: "¡Buenas noches! Bienvenidos a Joe's Diner. ¿Una mesa para dos?", opts: [
    { en: "Yes, please. A table for two.", es: "Sí, por favor. Una mesa para dos.", ok: true },
    { en: "No, a table for twenty.", es: "No, una mesa para veinte.", re: "Twenty?! I only see two of you!" }] },
  { t: "ask", who: "carlos", en: "Here are your menus. What would you like to eat?", es: "Acá tienen la carta. ¿Qué les gustaría comer?", opts: [
    { en: "I'd like a cheeseburger and fries, please.", es: "Quisiera una hamburguesa con queso y papas fritas, por favor.", ok: true },
    { en: "I'd like the menu, please.", es: "Quisiera la carta, por favor.", re: "Ha ha, you can't eat the menu! Choose some food!" },
    { en: "I want eat burger.", es: "Yo querer comer hamburguesa. (incorrecto)", re: "Hmm, try “I'd like a burger, please.”" }] },
  { t: "tip", title: "I'd like… (pedir con educación)", text: "<b>I'd like</b> = <i>I would like</i> = quisiera. Es la forma educada de pedir en un restaurante, mucho mejor que <i>I want</i>.", ex: [["I'd like a cheeseburger and fries, please.", "Quisiera una hamburguesa con queso y papas fritas."], ["I'd like a soda, please.", "Quisiera una gaseosa, por favor."]] },
  { t: "ask", who: "carlos", en: "And to drink?", es: "¿Y para tomar?", opts: [
    { en: "A chocolate milkshake, please.", es: "Un licuado de chocolate, por favor.", ok: true },
    { en: "A chocolate shoe, please.", es: "Un zapato de chocolate, por favor.", re: "A shoe?! We have milkshakes, not shoes!" }] },
  { t: "challenge", who: "carlos", en: "Perfect. One cheeseburger, fries and a chocolate milkshake. That's twelve fifty.", q: "¿Cuánto cuesta el pedido?", opts: ["$2.50", "$12.50", "$20.50"], a: 1 },
  { t: "ask", who: "lisa", en: "So, do you like Hello City so far?", es: "Entonces, ¿te gusta Hello City hasta ahora?", opts: [
    { en: "Yes, I love it! The people are really nice.", es: "¡Sí, me encanta! La gente es muy buena onda.", ok: true },
    { en: "Yes, I loves it.", es: "Sí, yo encanta. (incorrecto)", re: "Almost! With I it's “I love it”, no -s." }] },
  { t: "line", who: "lisa", en: "I'm so glad you're here. Oh, wait… is that the mayor on TV? Something happened at the bank!", es: "Me alegra mucho que estés acá. Ah, esperá… ¿ese es el alcalde en la tele? ¡Pasó algo en el banco!" },
  { t: "end", text: "Una moneda de oro desapareció del City Bank. Y alguien te vio cerca esa tarde…", next: "Episodio 5: El misterio del banco" },
];

const EPS = {
  1: { steps: EP1, name: "Llegada", season: 1 }, 2: { steps: EP2, name: "Buddy", season: 1 },
  3: { steps: EP3, name: "Compras", season: 1 }, 4: { steps: EP4, name: "Cena en el diner", season: 1 },
};
// cada temporada habla un poco más rápido
const SEASON_RATE = { 1: 0.92, 2: 1, 3: 1.05, 4: 1.1, 5: 1.15 };

// ---------- Reproductor ----------
async function play(ep, name) {
  $("ep").textContent = name;
  await vozReady; await chooseMe();
  for (const st of ep) {
    if (st.t === "card") await card(st);
    else if (st.t === "scene") { $("sub").classList.add("hidden"); await setScene(st.room); await wait(400); }
    else if (st.t === "enter") await enter(st.id === "me" ? ST.me : st.id, st.side);
    else if (st.t === "line") await line(st);
    else if (st.t === "ask") await ask(st);
    else if (st.t === "challenge") await challenge(st);
    else if (st.t === "tip") await tip(st);
    else if (st.t === "end") {
      $("sub").classList.add("hidden");
      const best = +(localStorage.getItem("hc-peli-ep" + EPN) || 0); localStorage.setItem("hc-peli-ep" + EPN, Math.max(best, ST.stars));
      const c = $("card"); c.classList.remove("hidden");
      c.innerHTML = `<p>${st.text}</p><h2>Continuará…</h2><h1>⭐ ${ST.stars}</h1><p style="font-style:normal;font-size:16px">Próximo: <b>${st.next}</b>${EPS[EPN + 1] ? "" : " (todavía en producción)"}</p>
        <p style="font-style:normal;font-size:15px">📚 ${srsCount()} frases en tu mazo de repaso</p>
        <div class="row"><button class="btn ghost" id="again">↺ Ver de nuevo</button><a class="btn ghost" href="pelicula.html">☰ Episodios</a>${EPS[EPN + 1] ? `<a class="btn" href="pelicula.html?ep=${EPN + 1}">▶ ${st.next}</a>` : ""}</div>`;
      $("again").onclick = () => location.reload();
    }
  }
}
$("es-toggle").onclick = () => { ST.es = !ST.es; localStorage.setItem("hc-peli-es", ST.es ? "1" : "0"); applyEs(); };
function applyEs() { document.body.classList.toggle("no-es", !ST.es); $("es-toggle").classList.toggle("off", !ST.es); }
applyEs();
new ResizeObserver(() => { const s = $("sub"); document.documentElement.style.setProperty("--subh", (s.classList.contains("hidden") ? 0 : s.offsetHeight) + "px"); }).observe($("sub"));
new MutationObserver(() => { const s = $("sub"); document.documentElement.style.setProperty("--subh", (s.classList.contains("hidden") ? 0 : s.offsetHeight) + "px"); }).observe($("sub"), { attributes: true, attributeFilter: ["class"] });
const EPN = +new URLSearchParams(location.search).get("ep") || 0;
if (EPS[EPN]) { ST.rate = SEASON_RATE[EPS[EPN].season]; play(EPS[EPN].steps, `Episodio ${EPN} · ${EPS[EPN].name}`); }
else menu();

// ---------- Repaso espaciado (como Anki) ----------
// Cada frase que contestás bien entra al mazo. Si acertás en el repaso, vuelve cada vez más tarde
// (1, 3, 7, 14, 30, 60, 120 días). Si fallás, vuelve hoy mismo y empieza de nuevo.
const SRS_KEY = "hc-srs", DAY = 864e5, GAPS = [0, 1, 3, 7, 14, 30, 60, 120];
const srsLoad = () => { try { return JSON.parse(localStorage.getItem(SRS_KEY) || "{}"); } catch { return {}; } };
const srsSave = (d) => localStorage.setItem(SRS_KEY, JSON.stringify(d));
function srsAdd(en, es, firstTry) {
  if (!en || !es) return; const d = srsLoad(), now = Date.now();
  if (!d[en]) d[en] = { es, box: firstTry ? 1 : 0, due: now + (firstTry ? DAY : 0) };
  else if (!firstTry) { d[en].box = 0; d[en].due = now; }
  srsSave(d);
}
const srsDue = () => Object.entries(srsLoad()).filter(([, c]) => c.due <= Date.now());
const srsCount = () => Object.keys(srsLoad()).length;
async function review() {
  $("ep").textContent = "Repaso del día";
  const all = srsLoad(), queue = srsDue().sort(() => Math.random() - 0.5).slice(0, 20), ens = Object.keys(all), ess = ens.map((k) => all[k].es);
  let ok = 0, n = 0;
  while (queue.length) {
    const [en, c] = queue.shift(), mode = n++ % 2;
    const s = $("sub"); s.classList.remove("hidden");
    const wrong = (pool, right) => [...new Set(pool.filter((x) => x !== right))].sort(() => Math.random() - 0.5).slice(0, 2);
    const right = mode ? en : c.es, opts = [right, ...wrong(mode ? ens : ess, right)].sort(() => Math.random() - 0.5);
    s.innerHTML = `<div class="who">🔁 Repaso · quedan ${queue.length + 1}<button title="Escuchar">🔊</button></div>
      <div class="en">${mode ? `¿Cómo se dice “${esc(c.es)}”?` : "🔊 Escuchá: ¿qué significa?"}</div>
      <div class="opts">${opts.map((o, i) => `<button class="opt" data-i="${i}"><b>${i + 1}</b><span>${esc(o)}</span></button>`).join("")}</div><div class="react"></div>`;
    s.querySelector(".who button").onclick = () => speak(en);
    if (!mode) speak(en);
    const i = await new Promise((r) => { const key = (e) => { const k = parseInt(e.key); if (k >= 1 && k <= opts.length) { removeEventListener("keydown", key); r(k - 1); } }; addEventListener("keydown", key); s.querySelectorAll(".opt").forEach((b, j) => (b.onclick = () => { removeEventListener("keydown", key); r(j); })); });
    const good = opts[i] === right, d = srsLoad(), card = d[en];
    s.querySelectorAll(".opt").forEach((b, j) => { b.disabled = true; if (opts[j] === right) b.classList.add("good"); else if (j === i) b.classList.add("bad"); });
    if (good) { ok++; card.box = Math.min(card.box + 1, GAPS.length - 1); card.due = Date.now() + GAPS[card.box] * DAY; }
    else { card.box = 0; card.due = Date.now(); queue.push([en, card]); }
    srsSave(d);
    s.querySelector(".react").innerHTML = `${good ? "¡Bien!" : "Ojo:"} <b>${esc(en)}</b> = ${esc(card.es)}`;
    if (mode || !good) await speak(en); await wait(good ? 700 : 1800);
  }
  $("sub").classList.add("hidden");
  localStorage.setItem("hc-srs-day", new Date().toISOString().slice(0, 10));
  await card({ sub: "Repaso terminado", title: `✅ ${ok} de ${n}`, text: n ? "Las que acertaste vuelven en unos días; las que fallaste, mañana. Volvé todos los días: así se fijan para siempre." : "Hoy no tenés nada para repasar. ¡Mirá un episodio!" });
  location.href = "pelicula.html";
}

// ---------- Menú de episodios ----------
async function menu() {
  $("ep").textContent = "La serie";
  await setScene("calle-noche");
  const due = srsDue().length, c = $("card"); c.classList.remove("hidden"); c.style.cursor = "default";
  const eps = Object.entries(EPS).map(([k, e]) => { const st = localStorage.getItem("hc-peli-ep" + k); return `<a class="pick" href="pelicula.html?ep=${k}"><b>Episodio ${k}</b>${e.name}<small>${st ? `⭐ ${st}` : "Nuevo"}</small></a>`; }).join("");
  c.innerHTML = `<h2>Hello City · Temporada 1</h2><h1>La serie</h1>
    <div class="row" style="justify-content:center;margin:10px 0 6px">${due ? `<button class="btn" id="rev">🔁 Repaso del día (${due})</button>` : `<span style="opacity:.7">🔁 Repaso al día · ${srsCount()} frases en tu mazo</span>`}</div>
    <div class="picks eps">${eps}</div><p style="font-style:normal;font-size:14px;opacity:.6">Más episodios y temporadas en producción.</p>`;
  $("rev")?.addEventListener("click", () => { c.classList.add("hidden"); c.style.cursor = ""; vozReady.then(review); });
}
