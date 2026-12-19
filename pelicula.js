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
    if (f) { audio = new Audio("assets/voces/" + f); audio.onended = done; audio.onerror = done; audio.play().catch(done); return; }
    if (!("speechSynthesis" in window)) return done();
    const u = new SpeechSynthesisUtterance(vozNorm(text)); u.lang = "en-US"; u.rate = 0.95; u.onend = done; u.onerror = done;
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
const EPS = { 1: [EP1, "Episodio 1 · Llegada"], 2: [EP2, "Episodio 2 · Buddy"] };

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
      c.innerHTML = `<p>${st.text}</p><h2>Continuará…</h2><h1>⭐ ${ST.stars}</h1><p style="font-style:normal;font-size:16px">Próximo: <b>${st.next}</b>${st.ep ? "" : " (todavía en producción)"}</p>
        <div class="row"><button class="btn ghost" id="again">↺ Ver de nuevo</button>${st.ep ? `<a class="btn" href="pelicula.html?ep=${st.ep}">▶ ${st.next}</a>` : `<a class="btn" href="index.html">Volver al inicio</a>`}</div>`;
      $("again").onclick = () => location.reload();
    }
  }
}
$("es-toggle").onclick = () => { ST.es = !ST.es; localStorage.setItem("hc-peli-es", ST.es ? "1" : "0"); applyEs(); };
function applyEs() { document.body.classList.toggle("no-es", !ST.es); $("es-toggle").classList.toggle("off", !ST.es); }
applyEs();
new ResizeObserver(() => { const s = $("sub"); document.documentElement.style.setProperty("--subh", (s.classList.contains("hidden") ? 0 : s.offsetHeight) + "px"); }).observe($("sub"));
new MutationObserver(() => { const s = $("sub"); document.documentElement.style.setProperty("--subh", (s.classList.contains("hidden") ? 0 : s.offsetHeight) + "px"); }).observe($("sub"), { attributes: true, attributeFilter: ["class"] });
const EPN = EPS[+new URLSearchParams(location.search).get("ep")] ? +new URLSearchParams(location.search).get("ep") : 1;
play(...EPS[EPN]);
