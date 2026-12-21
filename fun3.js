// =============== Aprender más: repaso, escritura, escucha, lecciones 6-10, teléfono, nivel y racha ===============
const MIN = 60e3, HOUR = 60 * MIN, DAY = 24 * HOUR;
const isEnglish = (t) => /[a-z]{2}/i.test(t) && !/[áéíóúñ¿¡]/i.test(t);
const clean = (t) => t.toLowerCase().replace(/[^a-z0-9' ]/g, " ").replace(/\s+/g, " ").trim();
const yesterday = () => new Date(Date.now() - DAY).toDateString();

// ---------- Cuaderno de errores: categorías ----------
const ERR_CATS = [
  { id: "tobe", re: /\b(i is|i are|he are|she are|it are|we is|they is|you is|he am|she am)\b/i, name: "Verbo TO BE", tip: "I → <b>am</b> · he / she / it → <b>is</b> · you / we / they → <b>are</b>." },
  { id: "much", re: /\bhow (many is|much are)\b/i, name: "How much / How many", tip: "Precios y cosas que no se cuentan: <b>How much…?</b> Cosas que se cuentan: <b>How many…?</b>" },
  { id: "night", re: /good night/i, name: "Good night", tip: "<b>Good night</b> es solo para despedirse a la noche. Para saludar: <b>Good evening</b> o <b>Hi</b>." },
  { id: "an", re: /\ba [aeiou]\w/i, name: "a / an", tip: "Antes de sonido de vocal se usa <b>an</b>: an apple, an hour." },
  { id: "past", re: /\b(goed|eated|buyed|I go yesterday|I eat yesterday)\b/i, name: "Pasado", tip: "Verbos irregulares: go → <b>went</b>, eat → <b>ate</b>, buy → <b>bought</b>." },
  { id: "time", re: /\b(o'clock|past|quarter|tuesday)\b/i, name: "La hora", tip: "<b>It's 3 o'clock</b> · <b>half past 3</b> (3:30) · <b>a quarter to 4</b> (3:45)." },
  { id: "sense", re: /./, name: "Vocabulario y sentido", tip: "Leé bien qué te preguntan y buscá la respuesta que tenga sentido en esa situación." },
];
const catOf = (wrong) => ERR_CATS.find((c) => c.re.test(wrong)).id;

// ---------- Repaso con repetición espaciada ----------
const STEPS = [30 * MIN, DAY, 3 * DAY, 7 * DAY, 21 * DAY];
function remember(q, qes, a, aes, wrong, why) {
  if (!a) return;
  const key = q + "|" + a, R = (S.review = S.review || {});
  const it = R[key] || { q, qes, a, aes, wrong: [], box: 0, miss: 0, why };
  if (wrong && !it.wrong.includes(wrong)) it.wrong.push(wrong);
  it.miss++; it.box = 0; it.due = Date.now() + 10 * MIN; R[key] = it;
  const c = catOf(wrong || ""); S.errs = { ...(S.errs || {}), [c]: (S.errs?.[c] || 0) + 1 };
}
const dueItems = () => Object.values(S.review || {}).filter((it) => it.due <= Date.now());
const _choose3 = choose;
choose = function (i) {
  const o = DLG?.opts?.[i], node = DLG?.node;
  if (o && node && !DLG.locked && !DLG.npc.item) {
    if (o.ok) { dailyTick(); if (S.listenMode) { gainXP(3); $("dialog").querySelector(".d-say")?.classList.remove("hide-say"); } }
    else { const good = DLG.opts.find((x) => x.ok); if (good && node.say) remember(node.say, node.es, good.en, good.es, o.en); }
  }
  return _choose3(i);
};
const _quizPick = quizPick;
quizPick = function (i) {
  const Q = LES?.quiz, q = Q?.queue?.[0];
  if (q && !Q.locked) { const pick = Q.opts[i]; if (pick !== q.options[0]) remember(q.q, "", q.options[0], "", pick, q.why); else dailyTick(); }
  return _quizPick(i);
};

// ---------- Ventana de ejercicios (elegir, ordenar, escribir) ----------
let QZ = null;
function quizBox(html) {
  let el = $("quizbox");
  if (!el) { el = document.createElement("div"); el.id = "quizbox"; $("screen").appendChild(el); }
  el.innerHTML = html; el.classList.remove("hidden"); el.scrollTop = 0; busy = "quiz";
}
function closeQuiz() { microphone.stop(); $("quizbox")?.classList.add("hidden"); busy = null; QZ = null; save(); hud(); showPending(); }
function runQuiz(title, items, onEnd) { QZ = { title, items, i: 0, ok: 0, onEnd }; showQ(); }
function modeFor(it) {
  if (it.mode) return it.mode;
  const words = it.a.split(" ").length;
  if (!isEnglish(it.a) || words < 2) return "pick";
  return ["pick", "order", "type"][(QZ.i + (it.box || 0)) % 3];
}
function showQ() {
  const it = QZ.items[QZ.i]; if (!it) return finishQ();
  const mode = modeFor(it), head = `<div class="l-head"><span>${QZ.title}</span><span>${QZ.i + 1}/${QZ.items.length} · ✔ ${QZ.ok}</span></div>`;
  const qline = `<h2>${it.q}</h2>${it.qes && S.subs ? `<p class="es">${it.qes}</p>` : ""}${isEnglish(it.q) ? `<button class="mini" id="qz-hear">🔊</button>` : ""}`;
  let body = "";
  if (mode === "pick") {
    QZ.opts = shuffle([it.a, ...shuffle(it.wrong.length ? it.wrong : fakeWrongs(it.a)).slice(0, 2)]);
    body = `<p class="small">Elegí la respuesta correcta:</p><div class="d-opts">${QZ.opts.map((o, k) => `<button class="opt" data-k="${k}"><b>${k + 1}</b> ${o}</button>`).join("")}</div>`;
  } else if (mode === "order") {
    QZ.chips = shuffle(it.a.split(" ").map((w, k) => ({ w, k }))); QZ.built = [];
    body = `<p class="small">✋ Armá la respuesta tocando las palabras en orden:</p><div id="qz-built" class="chips built"></div><div id="qz-chips" class="chips"></div><button id="qz-check">Comprobar</button> <button id="qz-undo" class="mini">↩ Borrar</button>`;
  } else {
    body = `<p class="small">✍️ Escribí la respuesta en inglés${it.aes ? ` (<i>${it.aes}</i>)` : ""}:</p><input id="qz-in" autocomplete="off" spellcheck="false" placeholder="Escribí acá y apretá Enter"><button id="qz-check">Comprobar</button>`;
  }
  quizBox(head + qline + body + `<div id="qz-res" class="d-react hidden"></div><button id="qz-exit" class="link">Salir</button>`);
  QZ.mode = mode; QZ.done = false;
  if (isEnglish(it.q)) { $("qz-hear").onclick = () => say(it.q); if (S.listenMode) say(it.q); }
  $("qz-exit").onclick = closeQuiz;
  if (mode === "pick") $("quizbox").querySelectorAll(".opt").forEach((b) => (b.onclick = () => answer(QZ.opts[+b.dataset.k] === it.a, QZ.opts[+b.dataset.k])));
  if (mode === "order") {
    const draw = () => {
      $("qz-built").innerHTML = QZ.built.map((c) => `<span>${c.w}</span>`).join("") || "<i class='small'>…</i>";
      $("qz-chips").innerHTML = QZ.chips.map((c, k) => (QZ.built.includes(c) ? "" : `<button class="chip" data-k="${k}">${c.w}</button>`)).join("");
      $("qz-chips").querySelectorAll(".chip").forEach((b) => (b.onclick = () => { QZ.built.push(QZ.chips[+b.dataset.k]); draw(); }));
    };
    draw(); $("qz-undo").onclick = () => { QZ.built.pop(); draw(); };
    $("qz-check").onclick = () => { const t = QZ.built.map((c) => c.w).join(" "); answer(clean(t) === clean(it.a), t); };
  }
  if (mode === "type") { const inp = $("qz-in"); inp.focus(); $("qz-check").onclick = () => answer(similarity(inp.value, it.a) >= 0.85 && clean(inp.value).length >= clean(it.a).length * 0.7, inp.value); }
}
function fakeWrongs(a) {
  const pool = Object.keys(S.phrases || {}).filter((p) => p !== a);
  return pool.length >= 2 ? shuffle(pool).slice(0, 2) : ["I'm a banana.", "Good night!"];
}
function answer(good, given) {
  if (QZ.done) return; QZ.done = true;
  const it = QZ.items[QZ.i], r = $("qz-res"); r.classList.remove("hidden");
  if (good) { QZ.ok++; sfx.ok(); gainXP(8); dailyTick(); say(it.a); r.innerHTML = `<div>✅ ¡Muy bien! <b>${it.a}</b></div>`; }
  else { sfx.bad(); r.innerHTML = `<div class="why">Casi, no te preocupes 🙂 ${given ? `Pusiste “${given}”.` : ""} La correcta es: <b>${it.a}</b>${it.aes ? ` (${it.aes})` : ""}</div>${it.why ? `<div class="small">${it.why}</div>` : ""}`; say(it.a); }
  if (it.key && S.review[it.key]) { const R = S.review[it.key]; if (good) { R.box = Math.min(R.box + 1, STEPS.length - 1); R.due = Date.now() + STEPS[R.box]; } else { R.box = 0; R.due = Date.now() + 10 * MIN; } }
  QZ.onAnswer?.(good);
  r.innerHTML += `<button id="qz-next">Siguiente ▶ (Enter)</button>`; $("qz-next").onclick = () => { QZ.i++; showQ(); }; $("qz-next").focus();
}
function finishQ() {
  const { ok, items, onEnd, title } = QZ, extra = onEnd ? onEnd(ok, items.length) : "";
  quizBox(`<div class="center"><h2>${title}</h2><p class="medal">${ok === items.length ? "🌟" : ok >= items.length / 2 ? "👍" : "💪"}</p><p>Respondiste bien <b>${ok} de ${items.length}</b>.</p>${extra || ""}<button id="qz-close">Listo</button></div>`);
  $("qz-close").onclick = closeQuiz; $("qz-close").focus();
}
// capturar el teclado mientras hay un ejercicio abierto (para poder escribir)
addEventListener("keydown", (e) => {
  if (busy !== "quiz") return;
  e.stopImmediatePropagation();
  if (e.code === "Escape") return closeQuiz();
  if (e.code === "Enter" && !e.repeat) {
    const focused = e.target.closest?.("#quizbox button");
    const next = focused || $("qz-next") || $("qz-close") || $("qz-check");
    if (next) { e.preventDefault(); next.click(); }
    return;
  }
  if (e.target.tagName !== "INPUT" && QZ?.mode === "pick" && !QZ.done) {
    const n = parseInt(e.key); if (n >= 1 && n <= 3) $("quizbox").querySelectorAll(".opt")[n - 1]?.click();
  }
}, true);

function openReview() {
  if (busy) return;
  let items = dueItems().sort((a, b) => a.due - b.due).slice(0, 8).map((it) => ({ ...it, key: it.q + "|" + it.a }));
  let title = "🔁 REPASO DE TUS ERRORES";
  if (!items.length) {
    const ph = Object.entries(S.phrases || {}).filter(([en]) => isEnglish(en) && en.split(" ").length >= 2);
    if (ph.length < 3) return toast("Todavía no hay nada para repasar. ¡Hablá con la gente de la ciudad!");
    title = "✍️ PRÁCTICA LIBRE"; items = shuffle(ph).slice(0, 6).map(([en, es]) => ({ q: `¿Cómo se dice “${es}”?`, a: en, aes: "", wrong: [], mode: pick(["order", "type"]) }));
  }
  runQuiz(title, items, (ok, n) => { S.reviews = (S.reviews || 0) + 1; if (ok >= Math.ceil(n * 0.7)) { S.money += 3; return "<p class='big-note'>+$3 por repasar 🧠</p>"; } return ""; });
}

// ---------- Modo escucha ----------
const _showNode = showNode;
showNode = function (id) {
  _showNode(id);
  if (!S.listenMode) return;
  const d = $("dialog"), sayEl = d.querySelector(".d-say"), es = d.querySelector(".d-top .es");
  sayEl.classList.add("hide-say"); es?.classList.add("hidden");
  sayEl.insertAdjacentHTML("afterend", `<div class="small listen-note">👂 Modo escucha: escuchá y respondé (🔊 para repetir). +3 XP extra por respuesta.</div>`);
};
function toggleListen() { S.listenMode = !S.listenMode; save(); toast(S.listenMode ? "👂 Modo escucha ON: los personajes hablan y el texto aparece después de responder." : "👂 Modo escucha OFF"); hud(); }

// ---------- Lecciones 6 a 10 ----------
LESSONS.push(
  { id: "l6", title: "El pasado (lo que hiciste)", medal: "⏪", medalName: "Medalla del Pasado", opens: null,
    pages: [
      { title: "Verbos regulares: + ED", text: "Para hablar del pasado, a la mayoría de los verbos se les agrega <b>-ed</b>: work → <b>worked</b>, play → <b>played</b>, watch → <b>watched</b>. ¡Es igual para todas las personas!",
        ex: [["I worked yesterday.", "Trabajé ayer."], ["She played soccer last week.", "Ella jugó al fútbol la semana pasada."], ["We watched a movie.", "Vimos una película."]] },
      { title: "Los irregulares más usados", text: "Algunos verbos cambian: go → <b>went</b> · eat → <b>ate</b> · buy → <b>bought</b> · see → <b>saw</b> · have → <b>had</b> · do → <b>did</b>.",
        ex: [["I went to the park.", "Fui al parque."], ["I ate a pizza.", "Me comí una pizza."], ["He bought a car.", "Él se compró un auto."], ["I saw Emma at the store.", "Vi a Emma en la tienda."]] },
      { title: "Preguntas y negativo con DID", text: "Para preguntar: <b>Did you…?</b> y el verbo vuelve a su forma normal. Para negar: <b>didn't</b> + verbo normal.",
        ex: [["Did you see the dog?", "¿Viste al perro?"], ["Yes, I did.", "Sí."], ["I didn't go to school.", "No fui a la escuela."]] },
    ],
    quiz: [
      { q: "¿Cómo se dice “Fui al supermercado”?", options: ["I went to the supermarket.", "I goed to the supermarket.", "I go to the supermarket yesterday."], why: "go → went (irregular)." },
      { q: "Pasado de “play”:", options: ["played", "plaid", "plays"], why: "Regular: play + ed = played." },
      { q: "“Did you eat breakfast?” → respuesta corta:", options: ["Yes, I did.", "Yes, I ate did.", "Yes, I eated."], why: "Con did se responde: Yes, I did / No, I didn't." },
      { q: "¿Cómo se dice “No compré nada”?", options: ["I didn't buy anything.", "I didn't bought anything.", "I no buy anything."], why: "Después de didn't, el verbo va normal: buy." },
      { q: "Pasado de “see”:", options: ["saw", "seed", "seen"], why: "see → saw." },
    ] },
  { id: "l7", title: "El futuro: going to y will", medal: "⏩", medalName: "Medalla del Futuro", opens: null,
    pages: [
      { title: "GOING TO: planes", text: "Para planes que ya decidiste: <b>am/is/are + going to + verbo</b>. En la calle se dice <b>gonna</b>.",
        ex: [["I'm going to visit my grandma.", "Voy a visitar a mi abuela."], ["We're going to travel in July.", "Vamos a viajar en julio."], ["She's gonna call you.", "Ella te va a llamar. (informal)"]] },
      { title: "WILL: decisiones en el momento y promesas", text: "<b>will + verbo</b> para decidir algo en el momento, ofrecer ayuda o prometer. Forma corta: <b>I'll</b>. Negativo: <b>won't</b>.",
        ex: [["I'll help you!", "¡Te ayudo!"], ["I'll have a coffee, please.", "Voy a tomar un café, por favor."], ["I won't be late.", "No voy a llegar tarde."]] },
      { title: "Palabras de futuro", text: "<b>tomorrow</b> (mañana) · <b>next week</b> (la semana que viene) · <b>tonight</b> (esta noche) · <b>later</b> (más tarde) · <b>soon</b> (pronto).",
        ex: [["See you tomorrow!", "¡Nos vemos mañana!"], ["I'm going to study tonight.", "Voy a estudiar esta noche."]] },
    ],
    quiz: [
      { q: "Un amigo tiene muchas bolsas. Le ofrecés ayuda:", options: ["I'll help you!", "I helped you!", "I'm help you!"], why: "Ofrecer ayuda en el momento: will → I'll help you." },
      { q: "¿Cómo se dice “Voy a viajar mañana” (plan)?", options: ["I'm going to travel tomorrow.", "I going to travel tomorrow.", "I travel tomorrow yesterday."], why: "am/is/are + going to + verbo." },
      { q: "¿Qué significa “next week”?", options: ["la semana que viene", "la semana pasada", "esta semana"], why: "next = próximo." },
      { q: "Negativo de “I will”:", options: ["I won't", "I willn't", "I don't will"], why: "will not = won't." },
      { q: "“gonna” es la forma informal de…", options: ["going to", "go now", "good night"], why: "gonna = going to." },
    ] },
  { id: "l8", title: "Comparar: bigger, more, the best", medal: "⚖️", medalName: "Medalla de Comparar", opens: null,
    pages: [
      { title: "Palabras cortas: + ER / + EST", text: "<b>big → bigger → the biggest</b> · <b>cheap → cheaper → the cheapest</b>. Para comparar dos cosas se usa <b>than</b>.",
        ex: [["The bus is bigger than the taxi.", "El colectivo es más grande que el taxi."], ["This shirt is cheaper.", "Esta remera es más barata."], ["It's the tallest building.", "Es el edificio más alto."]] },
      { title: "Palabras largas: MORE / THE MOST", text: "<b>expensive → more expensive → the most expensive</b> · <b>beautiful → more beautiful</b>.",
        ex: [["The TV is more expensive than the lamp.", "La tele es más cara que la lámpara."], ["This is the most beautiful park.", "Es el parque más lindo."]] },
      { title: "Irregulares", text: "<b>good → better → the best</b> · <b>bad → worse → the worst</b>.",
        ex: [["This coffee is better.", "Este café es mejor."], ["It's the best pizza in town!", "¡Es la mejor pizza de la ciudad!"], ["The weather is worse today.", "El clima está peor hoy."]] },
    ],
    quiz: [
      { q: "¿Cómo se dice “más grande que”?", options: ["bigger than", "more big than", "biggest than"], why: "Palabra corta: big → bigger + than." },
      { q: "Comparativo de “expensive”:", options: ["more expensive", "expensiver", "most expensive than"], why: "Palabra larga: more expensive." },
      { q: "“good” → “___” → “the best”", options: ["better", "gooder", "more good"], why: "Irregular: good → better → the best." },
      { q: "¿Cómo se dice “la peor película”?", options: ["the worst movie", "the baddest movie", "the more bad movie"], why: "bad → worse → the worst." },
      { q: "“The taxi is faster ___ the bus.”", options: ["than", "that", "then"], why: "Para comparar: than." },
    ] },
  { id: "l9", title: "Phrasal verbs del día a día", medal: "🧩", medalName: "Medalla de los Phrasal Verbs", opens: null,
    pages: [
      { title: "¿Qué son?", text: "Verbo + palabrita que cambia el significado. Son <b>muy</b> comunes en Estados Unidos.",
        ex: [["Wake up!", "¡Despertate!"], ["Get up, it's late!", "¡Levantate, es tarde!"], ["Turn on the TV.", "Prendé la tele."], ["Turn off the lights.", "Apagá las luces."]] },
      { title: "Para salir y moverse", text: "<b>get on / get off</b> (subir / bajar del colectivo) · <b>pick up</b> (buscar a alguien / levantar) · <b>hang out</b> (pasar el rato).",
        ex: [["Get off at the next stop.", "Bajate en la próxima parada."], ["Can you pick me up at six?", "¿Me podés buscar a las seis?"], ["Let's hang out this weekend!", "¡Juntémonos este finde!"]] },
      { title: "Para buscar y probar", text: "<b>look for</b> (buscar) · <b>try on</b> (probarse ropa) · <b>find out</b> (averiguar) · <b>give up</b> (rendirse).",
        ex: [["I'm looking for my keys.", "Estoy buscando mis llaves."], ["Can I try on this jacket?", "¿Me puedo probar esta campera?"], ["Don't give up!", "¡No te rindas!"]] },
    ],
    quiz: [
      { q: "¿Cómo se dice “Apagá la luz”?", options: ["Turn off the light.", "Turn on the light.", "Turn up the light."], why: "turn off = apagar." },
      { q: "“I'm looking for my dog.” significa…", options: ["Estoy buscando a mi perro.", "Estoy mirando a mi perro.", "Estoy cuidando a mi perro."], why: "look for = buscar." },
      { q: "¿Cómo se dice “Bajate del colectivo”?", options: ["Get off the bus.", "Get up the bus.", "Get on the bus."], why: "get off = bajarse." },
      { q: "“hang out” significa…", options: ["pasar el rato", "colgar la ropa", "salir corriendo"], why: "hang out = juntarse, pasar el rato." },
      { q: "En la tienda: “¿Me lo puedo probar?”", options: ["Can I try it on?", "Can I try it off?", "Can I give it up?"], why: "try on = probarse ropa." },
    ] },
  { id: "l10", title: "De viaje: aeropuerto y hotel", medal: "✈️", medalName: "Medalla del Viajero", opens: null,
    pages: [
      { title: "En el aeropuerto", text: "<b>passport</b> (pasaporte) · <b>boarding pass</b> (tarjeta de embarque) · <b>gate</b> (puerta) · <b>flight</b> (vuelo) · <b>luggage</b> (equipaje).",
        ex: [["Can I see your passport, please?", "¿Me muestra su pasaporte, por favor?"], ["Where is gate 12?", "¿Dónde está la puerta 12?"], ["My flight is delayed.", "Mi vuelo está demorado."]] },
      { title: "En el hotel", text: "<b>I have a reservation.</b> (tengo una reserva) · <b>check in / check out</b> · <b>room key</b> (llave de la habitación).",
        ex: [["Hi, I have a reservation under Alex.", "Hola, tengo una reserva a nombre de Alex."], ["What time is check-out?", "¿A qué hora es el check-out?"], ["Is breakfast included?", "¿El desayuno está incluido?"]] },
      { title: "Problemas de viaje", text: "Pedir ayuda con amabilidad: <b>Could you help me?</b> · <b>I lost my…</b> (perdí mi…) · <b>The… doesn't work.</b> (el… no funciona).",
        ex: [["I lost my luggage.", "Perdí mi equipaje."], ["The air conditioning doesn't work.", "El aire acondicionado no funciona."], ["Could you call a taxi for me?", "¿Me podría llamar un taxi?"]] },
    ],
    quiz: [
      { q: "Llegás al hotel. ¿Qué decís?", options: ["Hi, I have a reservation.", "Hi, I have a passport gate.", "Hi, I lost my reservation yesterday."], why: "I have a reservation = tengo una reserva." },
      { q: "“flight” significa…", options: ["vuelo", "pelea", "luz"], why: "flight = vuelo." },
      { q: "¿Cómo se dice “Perdí mi equipaje”?", options: ["I lost my luggage.", "I lose my luggages yesterday.", "I losted my luggage."], why: "lose → lost; luggage no lleva s." },
      { q: "¿Cómo preguntás si el desayuno está incluido?", options: ["Is breakfast included?", "Is breakfast include?", "Are breakfast included?"], why: "Is + breakfast + included?" },
      { q: "El aire no anda en tu habitación:", options: ["The air conditioning doesn't work.", "The air conditioning don't work.", "The air conditioning isn't works."], why: "it → doesn't work." },
    ] },
);
["l6", "l7", "l8", "l9", "l10"].forEach((id, i) => (LESSON_REQ[id] = (s) => lessonDone(s, i ? "l" + (5 + i) : "l5")));
QUESTS.splice(QUESTS.length - 1, 0, ...[6, 7, 8, 9, 10].map((n) => ({ text: `Lección ${n}: ${LESSONS.find((l) => l.id === "l" + n).title}`, done: (s) => lessonDone(s, "l" + n) })));

// ---------- Teléfono ----------
const TEXTS = [
  { from: "emma", msg: "hey!! wanna grab lunch tmrw? 🍕", es: "¡ey! ¿querés ir a almorzar mañana?", ok: ["sure! what time?", "¡dale! ¿a qué hora?"], bad: [["no, I'm a lunch", "no, soy un almuerzo", "lol what?? 😂"], ["yesterday!", "¡ayer!", "ummm yesterday already happened 😅"]], note: "<b>wanna</b> = want to · <b>tmrw</b> = tomorrow" },
  { from: "carlos", msg: "Soccer game tonight at 7. U coming? ⚽", es: "Partido de fútbol esta noche a las 7. ¿Venís?", ok: ["Yes! I'll be there.", "¡Sí! Voy a estar."], bad: [["I'm a soccer.", "Soy un fútbol.", "haha what 😂"], ["Yes, I came.", "Sí, vine.", "u came?? the game is TONIGHT 🤔"]], note: "<b>U</b> = you · <b>I'll be there</b> = voy a estar" },
  { from: "lisa", msg: "omg I just saw a cute dog in the park 🐶", es: "¡ay! acabo de ver un perro re lindo en el parque", ok: ["lol was it Buddy?", "jaja ¿era Buddy?"], bad: [["I'm in the park dog.", "Yo estoy en el perro parque.", "??? 😂"], ["Good night!", "¡Buenas noches!", "it's 3pm lol"]], note: "<b>omg</b> = oh my god · <b>lol</b> = me río (laughing out loud)" },
  { from: "lee", msg: "Good morning, Alex. Would you like to have tea with me on Sunday?", es: "Buen día, Alex. ¿Te gustaría tomar té conmigo el domingo?", ok: ["I'd love to! Thank you, Mr. Lee.", "¡Me encantaría! Gracias, Mr. Lee."], bad: [["yo whats up tea", "ey qué onda té", "Hmm... that's a little informal for Mr. Lee! 😅"], ["I drank tea Sunday.", "Tomé té el domingo.", "The Sunday is NEXT Sunday! 🤔"]], note: "Con gente mayor, mejor un inglés más formal: <b>I'd love to</b>." },
  { from: "jake", msg: "BUDDY ATE MY HOMEWORK 😭😭", es: "BUDDY SE COMIÓ MI TAREA", ok: ["oh no!! tell your teacher the truth 😂", "¡¡ay no!! decile la verdad a tu maestra"], bad: [["Good, homework is tasty.", "Bien, la tarea es rica.", "it's NOT tasty!! 😭"], ["I ate your homework.", "Me comí tu tarea.", "WHAT?! 😱"]], note: "Las mayúsculas en un mensaje = gritar 📢" },
  { from: "mike", msg: "btw ur car needs an oil change soon 🔧", es: "por cierto, tu auto necesita cambio de aceite pronto", ok: ["thx Mike! I'll come by next week", "¡gracias Mike! paso la semana que viene"], bad: [["My car is a banana.", "Mi auto es una banana.", "lol no 🍌"], ["I changed it tomorrow.", "Lo cambié mañana.", "tomorrow is the future, buddy 😅"]], note: "<b>btw</b> = by the way (por cierto) · <b>ur</b> = your · <b>thx</b> = thanks" },
  { from: "rosa", msg: "Wanna go dancing Saturday?? 💃", es: "¿Querés ir a bailar el sábado??", ok: ["Sounds fun! Count me in!", "¡Suena divertido! ¡Contá conmigo!"], bad: [["I can't dance, I'm a chair.", "No puedo bailar, soy una silla.", "haha a chair can dance too 🪑💃"], ["Yes, I went.", "Sí, fui.", "Saturday is NEXT Saturday 🤔"]], note: "<b>Count me in!</b> = ¡contá conmigo!" },
];
function phoneTick() {
  if (!S.started || !lessonDone(S, "l1") || busy) return;
  S.inbox = S.inbox || [];
  if (S.inbox.length >= 2 || Date.now() - (S.lastText || 0) < 4 * MIN) return;
  const opts = TEXTS.filter((t) => NPCS.some((n) => n.id === t.from) && !S.inbox.includes(TEXTS.indexOf(t)));
  const t = pick(opts); S.inbox.push(TEXTS.indexOf(t)); S.lastText = Date.now(); save(); hud();
  sfx.coin(); toast(`📱 Mensaje nuevo de <b>${NPCS.find((n) => n.id === t.from).name}</b> (tecla P)`);
}
function openPhone() {
  if (busy) return;
  S.inbox = S.inbox || [];
  if (!S.inbox.length) return toast("📱 No tenés mensajes nuevos.");
  const t = TEXTS[S.inbox[0]], who = NPCS.find((n) => n.id === t.from);
  const opts = shuffle([{ en: t.ok[0], es: t.ok[1], ok: true }, ...t.bad.map(([en, es, re]) => ({ en, es, re }))]);
  quizBox(`<div class="phone"><div class="ph-top">📱 ${who.name}</div><div class="bubble them">${t.msg}${S.subs ? `<span class="es">${t.es}</span>` : ""}</div>
    <div id="ph-reply"></div><p class="small">Elegí tu respuesta:</p><div class="d-opts">${opts.map((o, k) => `<button class="opt" data-k="${k}"><b>${k + 1}</b> ${o.en}<span class="es ${S.subs ? "" : "blur"}">${o.es}</span></button>`).join("")}</div>
    <div id="qz-res" class="d-react hidden"></div><button id="qz-exit" class="link">Cerrar</button></div>`);
  QZ = { mode: "pick", done: false }; $("qz-exit").onclick = closeQuiz;
  $("quizbox").querySelectorAll(".opt").forEach((b) => (b.onclick = () => {
    const o = opts[+b.dataset.k], r = $("qz-res"); r.classList.remove("hidden");
    if (o.ok) {
      QZ.done = true; sfx.ok(); gainXP(10); dailyTick(); S.inbox.shift(); S.texts = (S.texts || 0) + 1; S.friends = { ...(S.friends || {}) };
      $("ph-reply").innerHTML = `<div class="bubble me">${o.en}</div>`;
      r.innerHTML = `<div>✅ ¡Bien contestado!</div><div class="small">💡 ${t.note}</div><button id="qz-next">${S.inbox.length ? "Siguiente mensaje" : "Cerrar"} (Enter)</button>`;
      $("qz-next").onclick = () => { closeQuiz(); if (S.inbox.length) setTimeout(openPhone, 100); };
      if (S.texts === 5) setTimeout(() => questDone("📱 ¡Contestaste 5 mensajes en inglés!"), 600);
      save(); hud();
    } else { sfx.bad(); b.classList.add("bad"); r.innerHTML = `<div>${who.name}: ${o.re}</div><div class="why">Esa no era la opción correcta, pero no te preocupes 🙂 “${o.en}” significa “${o.es}”. ¡Probá con otra!</div>`; remember(t.msg, t.es, t.ok[0], t.ok[1], o.en); }
  }));
}

// ---------- Personajes que recuerdan lo que hiciste ----------
const MEMORIES = [
  [(s) => s.dogBack, "By the way, Jake told me you found Buddy. That was so nice of you!", "Por cierto, Jake me contó que encontraste a Buddy. ¡Qué buena onda!"],
  [(s) => s.mystSolved, "Everybody is talking about you! You solved the trophy mystery!", "¡Todos hablan de vos! ¡Resolviste el misterio del trofeo!"],
  [(s) => Object.keys(s.home || {}).length >= 3, "I heard your house looks amazing now!", "¡Me contaron que tu casa quedó increíble!"],
  [(s) => (s.shifts || 0) >= 2, "You work so hard! I saw you at work the other day.", "¡Trabajás un montón! Te vi trabajando el otro día."],
  [(s) => lessonDone(s, "l6"), "Ms. Johnson says your English is getting really good!", "¡La señora Johnson dice que tu inglés está mejorando un montón!"],
];
Object.keys(FRIENDS).forEach((id) => {
  const n = NPCS.find((x) => x.id === id); if (!n) return;
  const start = n.start;
  n.start = (s) => {
    const st = start(s), facts = MEMORIES.filter(([c, en]) => c(s) && !(id === "jake" && en.includes("Jake")));
    if (st === "fx" || (s.chatDay?.[id] === today() && ["again", "done", "happy", "reward", "bye"].includes(st))) {
      if (facts.length && Math.random() < 0.6) {
        const [, en, es] = pick(facts);
        n.nodes = { ...n.nodes, memo: { say: `Hey ${S.gender === "chica" ? "girl" : "dude"}! ${en}`, es: `¡Ey! ${es}`, options: [ok("Thanks! It was fun.", "¡Gracias! Fue divertido."), ok("Ha ha, thank you!", "¡Jaja, gracias!"), silly("Who are you?", "¿Quién sos?", "What?! 😮 It's me! We're friends!")] } };
        return "memo";
      }
    }
    return st;
  };
});

// ---------- Situaciones con problemas ----------
function problem(id, when, key, nodes, reward, msg) {
  const n = NPCS.find((x) => x.id === id); if (!n) return;
  const start = n.start;
  n.start = (s) => {
    if (when(s) && !s.probs?.[key]) {
      n.nodes = { ...n.nodes, ...nodes, p_end: { say: nodes.p_end_say[0], es: nodes.p_end_say[1], options: [ok("Thank you so much!", "¡Muchas gracias!", null, () => { S.probs = { ...(S.probs || {}), [key]: true }; S.money += reward; questDone(msg); })] } };
      return "p0";
    }
    return start(s);
  };
  const hn = n.hasNew; n.hasNew = (s) => hn(s) || (when(s) && !s.probs?.[key]);
}
problem("shop", (s) => s.topic_shop, "return", {
  p0: { say: "Hi again! Is everything okay with your T-shirt?", es: "¡Hola de nuevo! ¿Está todo bien con tu remera?",
    options: [ok("Actually, it has a hole. I'd like to return it, please.", "En realidad, tiene un agujero. Quisiera devolverla, por favor.", "p1"), silly("Yes, I ate it.", "Sí, me la comí.", "You ATE it?! 👕😱"), silly("Give me money now!", "¡Dame plata ya!", "Whoa! 😠 Please be polite!")] },
  p1: { say: "Oh, I'm so sorry! Do you have the receipt?", es: "¡Ay, perdón! ¿Tenés el ticket?",
    options: [ok("Yes, here it is.", "Sí, acá está.", "p2"), silly("Yes, I have a recipe for pizza.", "Sí, tengo una receta de pizza.", "Ha ha! A RECEIPT, not a recipe! 🧾🍕")] },
  p2: { say: "Would you like a refund or an exchange?", es: "¿Querés que te devuelva la plata o cambiarla?",
    options: [ok("A refund, please.", "Que me devuelvan la plata, por favor.", "p_end"), ok("An exchange, please. Same size.", "Cambiarla, por favor. Mismo talle.", "p_end"), silly("A dinosaur, please.", "Un dinosaurio, por favor.", "We don't sell dinosaurs! 🦖")] },
  p_end_say: ["No problem! Here you go. Sorry about that!", "¡No hay problema! Acá tenés. ¡Perdón por eso!"],
}, 5, "😤➜😊 ¡Devolviste algo roto en inglés! +$5");
problem("chef", (s) => s.jobs?.diner && s.jobs.diner !== today(), "complaint", {
  p0: { say: "Hi! Today you're a customer. Here's your food: a hot dog! Enjoy!", es: "¡Hola! Hoy sos cliente. Acá está tu comida: ¡un pancho! ¡Que lo disfrutes!",
    options: [ok("Excuse me, I ordered a cheeseburger, not a hot dog.", "Disculpe, pedí una hamburguesa con queso, no un pancho.", "p1"), silly("This hot dog is my best friend.", "Este pancho es mi mejor amigo.", "Ha ha, okay... 🌭"), silly("WRONG! BAD!", "¡MAL! ¡MALO!", "Hey, please be polite! 😟")] },
  p1: { say: "Oh no, I'm really sorry! I'll bring you a cheeseburger right away.", es: "¡Ay no, perdón! Ya te traigo una hamburguesa con queso.",
    options: [ok("No worries, thank you!", "¡No pasa nada, gracias!", "p_end"), silly("I'll eat the plate.", "Me voy a comer el plato.", "Please don't eat the plate! 🍽️")] },
  p_end_say: ["Here's your cheeseburger. And the fries are free today!", "Acá está tu hamburguesa. ¡Y las papas hoy son gratis!"],
}, 4, "🍔 ¡Te quejaste con educación por un pedido equivocado! +$4");
problem("bus", (s) => (s.rides || 0) >= 2, "missed", {
  p0: { say: "Oh no, you just missed the express bus! It left a minute ago.", es: "¡Ay no, se te acaba de ir el colectivo rápido! Salió hace un minuto.",
    options: [ok("Oh no! When is the next bus?", "¡Ay no! ¿Cuándo pasa el próximo?", "p1"), silly("I'll run after it!", "¡Lo voy a correr!", "It's too fast! 🏃🚌 Ha ha!"), silly("I missed you too!", "¡Yo también te extrañé!", "Ha ha! 'Miss the bus' = perder el colectivo! 😂")] },
  p1: { say: "The next one comes in fifteen minutes. You can wait here or take a taxi.", es: "El próximo viene en quince minutos. Podés esperar acá o tomar un taxi.",
    options: [ok("That's okay, I'll wait here.", "Está bien, espero acá.", "p_end"), silly("I'll wait fifty years.", "Espero cincuenta años.", "FIFTEEN minutes, not fifty years! 😅")] },
  p_end_say: ["Good idea! Here, this ticket is free for the wait.", "¡Buena idea! Tomá, este boleto es gratis por la espera."],
}, 2, "🚌 ¡Te arreglaste cuando perdiste el colectivo! +$2");

// ---------- Nivel de inglés y exámenes ----------
// El nivel sale de exámenes reales, no de puntos: cada nivel pide sus lecciones y después un examen.
const LEVELS = [
  { id: "A1", name: "A1 · Principiante", lessons: ["l1", "l2", "l3", "l4", "l5"], can: "Saludar, presentarte, pedir y comprar, números y direcciones." },
  { id: "A2", name: "A2 · Básico", lessons: ["l6", "l7", "l8", "l9", "l10"], extra: [["Diploma del alcalde", (s) => !!s.diploma]], can: "Contar lo que hiciste, planes, comparar, phrasal verbs y viajar." },
  { id: "B1", name: "B1 · Intermedio", soon: true, can: "Experiencias (present perfect), opinar, condicionales, el teléfono." },
  { id: "B2", name: "B2 · Intermedio alto", soon: true, can: "Debatir, noticias, pasiva, reported speech." },
  { id: "C1", name: "C1 · Avanzado", soon: true, can: "Hablar con fluidez y matices, entender nativos, escribir textos." },
];
const CEFR = LEVELS.map((l) => [l.id, 0]); // compatibilidad
function englishPoints() {
  const mastered = Object.values(S.review || {}).filter((r) => r.box >= 2).length;
  return Object.keys(S.lessons || {}).length * 12 + Object.keys(S.album || {}).length * 2 + Object.keys(S).filter((k) => k.startsWith("topic_") && S[k]).length * 6 + mastered * 3 + (S.texts || 0) * 2 + (S.mystSolved ? 10 : 0);
}
// tu nivel = el último examen aprobado (en orden)
const cefr = () => { let lv = "Pre-A1"; for (const l of LEVELS) { if (S.cert?.[l.id]) lv = l.id; else break; } return lv; };
const levelTarget = () => LEVELS.find((l) => !S.cert?.[l.id]);
const nextCefr = () => { const t = levelTarget(); return t ? [t.id, 0] : null; };
const levelReqs = (l) => (l.lessons || []).map((id) => [`Lección: ${LESSONS.find((x) => x.id === id)?.title || id}`, (s) => lessonDone(s, id)]).concat(l.extra || []);
const levelReady = (l) => !l.soon && levelReqs(l).every(([, f]) => f(S));
function openExam() {
  const l = levelTarget();
  if (!l) return toast("¡Ya aprobaste todos los niveles disponibles! 🎉");
  if (l.soon) return toast(`El nivel ${l.id} todavía se está construyendo. ¡Muy pronto!`);
  if (!levelReady(l)) return toast(`Para rendir ${l.id} primero completá lo que falta en 📈 Mi inglés.`);
  closePanel?.();
  const ls = LESSONS.filter((x) => l.lessons.includes(x.id));
  const grammar = shuffle(ls.flatMap((x) => x.quiz.map((q) => ({ q: q.q, a: q.options[0], wrong: q.options.slice(1), why: q.why, mode: "pick" })))).slice(0, 8);
  const exs = shuffle(ls.flatMap((x) => x.pages.flatMap((p) => p.ex || []))), esAll = exs.map((e) => e[1]);
  const listen = exs.slice(0, 4).map(([en, es]) => ({ q: "🎧 Escuchá y elegí qué significa", listen: en, a: es, wrong: shuffle(esAll.filter((e) => e !== es)).slice(0, 2), mode: "pick" }));
  runQuiz(`📝 EXAMEN DE NIVEL ${l.id}`, shuffle(grammar.concat(listen)), (ok, n) => {
    const need = Math.ceil(n * 0.75);
    if (ok >= need) { S.cert = { ...(S.cert || {}), [l.id]: true }; S.money += 20; save(); setTimeout(() => { hud(); questDone(`📜 ¡Aprobaste el examen de nivel ${l.id}! +$20`); }, 300); celebrate(); return `<p class="big-note">📜 ¡Certificado de inglés <b>${l.id}</b>! +$20</p>`; }
    return `<p>Necesitás ${need} de ${n} para aprobar (gramática y escucha). ¡Repasá y volvé a intentar!</p>`;
  });
}

// ---------- Racha diaria ----------
function dayCheck() {
  if (!S.started) return;
  if (S.lastDay === today()) return;
  S.streak = S.lastDay === yesterday() ? (S.streak || 0) + 1 : 1; S.lastDay = today(); S.daily = { day: today(), n: 0, paid: false }; save();
  setTimeout(() => toast(`🔥 Racha: <b>${S.streak} día${S.streak > 1 ? "s" : ""}</b> seguidos. Tarea de hoy: respondé bien 10 veces.`, 4500), 1500);
}
function dailyTick() {
  dayCheck(); if (!S.daily || S.daily.paid) return;
  S.daily.n++;
  if (S.daily.n >= 10) { S.daily.paid = true; const p = Math.min(2 + S.streak, 10); S.money += p; setTimeout(() => questDone(`📅 ¡Tarea del día cumplida! Racha de ${S.streak} día(s): +$${p}`), 900); }
}

// ---------- Panel "Mi inglés" ----------
function levelPanel() {
  const t = levelTarget(); if (!t) return `<p class="small">¡Aprobaste todos los niveles disponibles!</p>`;
  if (t.soon) return `<p class="small">Próximo: <b>${t.name}</b> — se está construyendo. ${t.can}</p>`;
  const reqs = levelReqs(t), done = reqs.filter(([, f]) => f(S)).length;
  return `<p class="small">Camino a <b>${t.name}</b>: ${t.can}</p>
    <div class="xp"><span style="width:${(done / reqs.length) * 100}%"></span></div>
    <ul class="lvl-reqs">${reqs.map(([txt, f]) => `<li>${f(S) ? "✅" : "⬜"} ${txt}</li>`).join("")}<li>${levelReady(t) ? "👉" : "🔒"} Examen ${t.id} (gramática + escucha, 75% para aprobar)</li></ul>
    <p class="small">Camino completo: ${LEVELS.map((l) => (S.cert?.[l.id] ? `<b>${l.id} ✅</b>` : l.soon ? `${l.id} 🚧` : l.id)).join(" → ")}</p>`;
}
function openMyEnglish() {
  if (busy) return;
  dayCheck();
  const pts = englishPoints(), nx = nextCefr(), due = dueItems().length, errs = Object.entries(S.errs || {}).sort((a, b) => b[1] - a[1]);
  const book = errs.length ? errs.map(([id, n]) => { const c = ERR_CATS.find((x) => x.id === id); return `<div class="err"><b>${c.name}</b> · ${n} error${n > 1 ? "es" : ""}<div class="small">${c.tip}</div></div>`; }).join("") : "<p class='small'>Todavía no tenés errores anotados. 🎉</p>";
  quizBox(`<div class="l-head"><span>📈 MI INGLÉS</span><span>Nivel ${cefr()}</span></div>
    <div class="me-grid"><div><h2>${cefr()}</h2>${levelPanel()}
      <p>📜 Certificados: ${Object.keys(S.cert || {}).join(", ") || "ninguno todavía"}</p>
      <p>🔥 Racha: <b>${S.streak || 1}</b> día(s) · Hoy: ${Math.min(S.daily?.n || 0, 10)}/10 respuestas ${S.daily?.paid ? "✅" : ""}</p>
      <button id="me-review">🔁 Repasar (${due} pendiente${due === 1 ? "" : "s"})</button> <button id="me-exam">📝 Examen ${levelTarget()?.id || ""}</button></div>
    <div><h2>📓 Cuaderno de errores</h2>${book}</div></div><button id="qz-exit" class="link">Cerrar</button>`);
  $("qz-exit").onclick = closeQuiz;
  $("me-review").onclick = () => { closeQuiz(); openReview(); };
  const exam = $("me-exam");
  if (!levelTarget()) exam.hidden = true;
  else if (!levelReady(levelTarget())) {
    exam.disabled = true;
    exam.textContent = "🔒 Completá los requisitos para rendir " + levelTarget().id;
  } else exam.onclick = () => { closeQuiz(); openExam(); };
}

// ---------- Botones, teclas y HUD ----------
function addHudButton(id, text, title, fn) {
  const b = document.createElement("button"); b.id = id; b.title = title; b.textContent = text; b.onclick = () => { if (!busy) fn(); };
  document.querySelector(".hud-right").insertBefore(b, $("btn-subs"));
}
addHudButton("btn-eng", "📈 MI INGLÉS", "I", openMyEnglish);
addHudButton("btn-phone", "📱", "P", openPhone);
addHudButton("btn-listen", "👂", "Modo escucha", toggleListen);
addEventListener("keydown", (e) => {
  if (busy || !S.started || juniorMode()) return;
  if (e.code === "KeyI") openMyEnglish();
  if (e.code === "KeyP") openPhone();
  if (e.code === "KeyR") openReview();
});
const _hud = hud;
hud = function () {
  _hud();
  const n = (S.inbox || []).length, d = dueItems().length;
  $("btn-phone").textContent = n ? `📱 ${n}` : "📱"; $("btn-phone").classList.toggle("alert", n > 0);
  $("btn-eng").textContent = `📈 ${cefr()}${d ? ` · 🔁${d}` : ""}`;
  $("btn-listen").classList.toggle("on", !!S.listenMode);
};
setInterval(() => { if (S.started && !juniorMode()) { dayCheck(); phoneTick(); hud(); } }, 10000);
