// =============== Ajustes después de jugar como principiante ===============

// ---------- 1. Modo cero: primero leés el inglés, la traducción de tus respuestas aparece al elegir ----------
// opciones incorrectas "que confunden" (no solo chistes), para que haya que leer el inglés
const CERO_WRONG = {
  "Hi! You must be the new tenant. I'm Mrs. Brown, the landlady.": ["Hi! See you later!", "¡Hola! ¡Nos vemos!", "See you later? 😄 You just arrived!"],
  "This is the living room. And where do you cook?": ["In the living room.", "En el living.", "Hmm, there's no stove in the living room! 🛋️"],
  "The rent is five hundred dollars a month. Is that okay?": ["Yes, it's five o'clock.", "Sí, son las cinco.", "I asked about the RENT, not the time! 🕔"],
  "Here are your keys! What time do you usually wake up?": ["In seven.", "En siete.", "Almost! We say AT seven. ⏰"],
  "Sure! Can I see your ID, please?": ["See you!", "¡Nos vemos!", "Wait, don't go! I need your ID. 🪪"],
  "Thank you. What's your address?": ["I'm fine, thanks.", "Estoy bien, gracias.", "Good! But I asked where you LIVE. 🏠"],
  "Hi! You're here for the job interview, right?": ["Yes, I'm a coffee.", "Sí, soy un café.", "Ha ha! You're not a coffee! ☕"],
  "Do you have any experience?": ["Yes, I have a dog.", "Sí, tengo un perro.", "Nice, but I asked about EXPERIENCE! 🐶"],
  "Hello, I'm Dr. Patel. What's the problem?": ["I have a key.", "Tengo una llave.", "A key? 🔑 I asked what's WRONG with you!"],
  "Since when do you feel like this?": ["Since tomorrow.", "Desde mañana.", "Tomorrow is in the future! 🔮"],
  "Welcome! What would you like to drink?": ["A table, please.", "Una mesa, por favor.", "We'll find a table, but what do you want to DRINK? 🥤"],
  "Here's the check. Anything else?": ["Yes, the check, please.", "Sí, la cuenta, por favor.", "You already have it! 🧾 Ha ha!"],
  "How's your car now?": ["It's my car.", "Es mi auto.", "Yes, I know! But HOW is it? 🚗"],
  "Now, how do you get to City Hall from here?": ["Go to bed.", "Andá a dormir.", "Ha ha! Not BED, I asked for directions! 🛏️"],
};
const _adaptNodeB = adaptNode;
adaptNode = function (node) {
  _adaptNodeB(node);
  if (!node?.options || !node._orig) return;
  const w = CERO_WRONG[node._orig.say], has = node.options.find((o) => o._cero);
  if (modeNow() === "cero" && w && !has) node.options.push({ ...silly(w[0], w[1], w[2]), _cero: true });
  if (modeNow() !== "cero" && has) node.options.splice(node.options.indexOf(has), 1);
};
const _showNodeB = showNode;
showNode = function (id) {
  const r = _showNodeB(id), box = $("dialog");
  box.classList.toggle("hide-opt-es", modeNow() === "cero");
  if (modeNow() === "cero" && !box.querySelector("#d-help")) {
    const b = document.createElement("button"); b.className = "mini"; b.id = "d-help"; b.textContent = "💡 Ver traducción";
    b.onclick = () => box.classList.remove("hide-opt-es");
    box.querySelector(".d-foot")?.prepend(b);
  }
  return r;
};
const _chooseB = choose;
choose = function (i) { $("dialog").classList.remove("hide-opt-es"); return _chooseB(i); };

// ---------- 2. Lo que errás en una práctica vuelve al final (una vez) ----------
const _runQuizB = runQuiz;
runQuiz = function (title, items, onEnd) { _runQuizB(title, items, onEnd); QZ.orig = items.length; QZ.solved = new Set(); };
const _answerB = answer;
answer = function (good, given) {
  const it = QZ.items[QZ.i], base = it?._src || it;
  if (it && !QZ.done && QZ.solved) {
    if (good) QZ.solved.add(base);
    else if (!it._src) QZ.items.push({ ...it, _src: it });
  }
  const r = _answerB(good, given);
  if (it && !good && !it._src && QZ.solved) $("qz-res")?.insertAdjacentHTML("afterbegin", `<div class="small">🔁 Esta vuelve al final para que la practiques.</div>`);
  return r;
};
const _finishQB = finishQ;
finishQ = function () { if (QZ.solved) { QZ.ok = QZ.solved.size; QZ.items = QZ.items.slice(0, QZ.orig); } return _finishQB(); };

// ---------- 3. Un comienzo más liviano ----------
// Primeros pasos: solo la bienvenida y las palabras mágicas (presentarte lo ves en la lección 1)
FIRST[0].html = FIRST[0].html.replace("No sabés nada de inglés?", "¿No sabés nada de inglés?");
FIRST.splice(2);
// tutorial de la primera vez: 5 pasos esenciales (el completo sigue en ❓)
const TUT_FULL = [...TUT];
const _startTutB = startTutorial;
startTutorial = function (onEnd) {
  TUT.splice(0, TUT.length, ...(onEnd ? TUT_FULL.filter((s, k) => [0, 1, 2, 4, TUT_FULL.length - 1].includes(k)) : TUT_FULL));
  return _startTutB(onEnd);
};

// ---------- 4. El teléfono suena solo con gente que ya conociste ----------
phoneTick = function () {
  if (!S.started || !lessonDone(S, "l1") || busy || chNow() < 2) return;
  S.inbox = S.inbox || [];
  if (S.inbox.length >= 2 || Date.now() - (S.lastText || 0) < 4 * MIN) return;
  const opts = TEXTS.filter((t) => NPCS.some((n) => n.id === t.from) && S.hist?.met?.[t.from] && !S.inbox.includes(TEXTS.indexOf(t)));
  if (!opts.length) return;
  const t = pick(opts); S.inbox.push(TEXTS.indexOf(t)); S.lastText = Date.now(); save(); hud();
  sfx.coin(); toast(`📱 Mensaje nuevo de <b>${NPCS.find((n) => n.id === t.from).name}</b> (tecla P)`);
};

// ---------- 5. La profesora, más corta en modo cero ----------
Object.assign(SIMPLE, {
  "Hi there! Welcome to the Language School! I'm Ms. Johnson, your English teacher.": ["Hi! I'm Ms. Johnson. I'm your English teacher.", "¡Hola! Soy la señora Johnson. Soy tu profesora de inglés."],
  "This city is a great place to start a new life. First, let's learn to say hello. Then you'll find a home, a job and new friends! Ready?": ["Welcome to the city! First, let's learn to say hello. Ready?", "¡Bienvenido/a a la ciudad! Primero, aprendamos a saludar. ¿Listo/a?"],
});
