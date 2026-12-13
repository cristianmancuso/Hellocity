// =============== Temporada C1: después del examen B2 ===============
// Matices, modismos, inglés nativo rápido y escritura. Sin español en las charlas.
// Extra opcional: conversación libre con IA (cada jugador pone su propia clave de API).
LESSONS.push(
  { id: "l21", title: "Inversión y énfasis", medal: "🎯", medalName: "Medalla del Énfasis", opens: null, b1: true,
    pages: [
      { title: "Dar vuelta para enfatizar", text: "En inglés formal o dramático, después de <b>never, rarely, not only, hardly, no sooner</b> el verbo va <b>antes</b> del sujeto, como en una pregunta.",
        ex: [["Never have I seen such a beautiful city.", "Nunca vi una ciudad tan linda."], ["Not only is it cheap, but it's also delicious.", "No solo es barato, sino que además es delicioso."], ["Hardly had we arrived when it started to rain.", "Apenas llegamos, empezó a llover."]] },
      { title: "Frases hendidas (cleft)", text: "Para resaltar una parte: <b>What I need is…</b> · <b>It was Tom who…</b> · <b>The thing is…</b>",
        ex: [["What I really need is a vacation.", "Lo que realmente necesito es unas vacaciones."], ["It was the mayor who signed the law.", "Fue el intendente quien firmó la ley."], ["The thing is, we don't have enough time.", "El tema es que no tenemos suficiente tiempo."]] },
    ],
    quiz: [
      { q: "¿Cuál es correcta?", options: ["Never have I been so tired.", "Never I have been so tired.", "Never I was so tired have."], why: "Después de never va have + sujeto." },
      { q: "“Not only ___ late, but he also forgot the tickets.”", options: ["was he", "he was", "he is"], why: "Not only + verbo + sujeto." },
      { q: "Para resaltar: “___ I love about this city is the food.”", options: ["What", "That", "Which"], why: "What I love… = Lo que me encanta…" },
    ] },
  { id: "l22", title: "Modismos que usan los nativos", medal: "🦜", medalName: "Medalla del Nativo", opens: null, b1: true,
    pages: [
      { title: "Idioms de todos los días", text: "No se traducen palabra por palabra:",
        ex: [["It's a piece of cake.", "Es pan comido."], ["I'm on the fence.", "Estoy indeciso."], ["Let's call it a day.", "Dejémoslo por hoy."], ["She hit the nail on the head.", "Dio en el clavo."], ["It costs an arm and a leg.", "Cuesta un ojo de la cara."]] },
      { title: "Más modismos", text: "Muy comunes en el trabajo y entre amigos:",
        ex: [["I'll play it by ear.", "Voy viendo sobre la marcha."], ["Don't beat around the bush.", "No te vayas por las ramas."], ["We're in the same boat.", "Estamos en la misma."], ["Break a leg!", "¡Mucha suerte! (antes de actuar)"]] },
    ],
    quiz: [
      { q: "“It costs an arm and a leg” significa…", options: ["Es carísimo.", "Te lastimás.", "Es gratis."], why: "an arm and a leg = muy caro." },
      { q: "Alguien que no se decide está…", options: ["on the fence", "on the boat", "on the cake"], why: "on the fence = indeciso." },
      { q: "“Let's call it a day” significa…", options: ["Terminemos por hoy.", "Llamemos mañana.", "Es un gran día."], why: "call it a day = dejarlo por hoy." },
    ] },
  { id: "l23", title: "Suavizar y matizar (hedging)", medal: "🪶", medalName: "Medalla de la Diplomacia", opens: null, b1: true,
    pages: [
      { title: "No sonar demasiado directo", text: "En inglés nativo se suaviza mucho: <b>It seems that…</b> · <b>I'd say…</b> · <b>It might be worth…</b> · <b>somewhat / slightly / a bit</b> · <b>to some extent</b>",
        ex: [["It seems that there's been a misunderstanding.", "Parece que hubo un malentendido."], ["I'd say it's slightly overpriced.", "Yo diría que es un poco caro."], ["It might be worth checking again.", "Quizás valga la pena revisar de nuevo."]] },
      { title: "Criticar con elegancia", text: "En lugar de <i>“It's bad”</i>: <b>It wasn't quite what I expected.</b> · <b>There's room for improvement.</b>",
        ex: [["It wasn't quite what I expected.", "No fue exactamente lo que esperaba."], ["There's definitely room for improvement.", "Sin duda se puede mejorar."], ["I see where you're coming from, but…", "Entiendo tu punto de vista, pero…"]] },
    ],
    quiz: [
      { q: "La forma más diplomática de decir que la sopa está fría:", options: ["I'm afraid the soup is a bit cold.", "This soup is terrible.", "Cold soup. Bad."], why: "I'm afraid + a bit suaviza la queja." },
      { q: "“There's room for improvement” significa…", options: ["Se puede mejorar.", "Hay una habitación libre.", "Está perfecto."], why: "room = espacio/margen." },
      { q: "Para sugerir con suavidad:", options: ["It might be worth asking her.", "Ask her now.", "You must ask her."], why: "It might be worth + -ing." },
    ] },
  { id: "l24", title: "Inglés rápido: cómo hablan de verdad", medal: "⚡", medalName: "Medalla del Oído", opens: null, b1: true,
    pages: [
      { title: "Lo que se escucha", text: "Los nativos unen y acortan palabras: <b>gonna</b> (going to) · <b>wanna</b> (want to) · <b>gotta</b> (got to) · <b>kinda</b> (kind of) · <b>dunno</b> (don't know) · <b>y'all</b> (you all, en el sur)",
        ex: [["I'm gonna grab a coffee.", "Voy a buscar un café."], ["You wanna come?", "¿Querés venir?"], ["I gotta go.", "Me tengo que ir."], ["I dunno, it's kinda weird.", "No sé, es medio raro."]] },
      { title: "Muletillas", text: "<b>like</b>, <b>you know</b>, <b>I mean</b>, <b>basically</b> no agregan información: sirven para pensar.",
        ex: [["It was, like, totally crazy.", "Fue, tipo, una locura total."], ["I mean, it's not a big deal.", "O sea, no es para tanto."]] },
    ],
    quiz: [
      { q: "“I gotta go” significa…", options: ["Me tengo que ir.", "Tengo un objetivo.", "Voy a ir."], why: "gotta = have got to." },
      { q: "“dunno” es…", options: ["don't know", "done now", "do not"], why: "dunno = I don't know." },
      { q: "“You wanna grab lunch?” significa…", options: ["¿Querés ir a almorzar?", "¿Agarraste el almuerzo?", "¿Comiste?"], why: "wanna = want to; grab lunch = ir a comer algo." },
    ] },
  { id: "l25", title: "Escribir bien: mails y textos", medal: "✒️", medalName: "Medalla de la Pluma", opens: null, b1: true,
    pages: [
      { title: "Estructura de un mail formal", text: "<b>Saludo</b> (Dear Ms. Smith,) → <b>motivo</b> (I'm writing regarding…) → <b>detalle</b> → <b>pedido</b> (I would appreciate it if…) → <b>cierre</b> (I look forward to hearing from you. Kind regards,)",
        ex: [["I'm writing regarding my order from last week.", "Le escribo por mi pedido de la semana pasada."], ["I would appreciate it if you could reply by Friday.", "Le agradecería que me respondiera antes del viernes."], ["I look forward to hearing from you.", "Quedo a la espera de su respuesta."]] },
      { title: "Conectores de nivel alto", text: "<b>Furthermore</b> (además) · <b>Nevertheless</b> (sin embargo) · <b>As a result</b> (como resultado) · <b>In light of</b> (teniendo en cuenta) · <b>Provided that</b> (siempre que)",
        ex: [["Furthermore, the delivery was late.", "Además, la entrega llegó tarde."], ["Nevertheless, we appreciate your help.", "Sin embargo, agradecemos su ayuda."], ["In light of this, we propose a new date.", "Teniendo esto en cuenta, proponemos una fecha nueva."]] },
    ],
    quiz: [
      { q: "El mejor cierre para un mail formal:", options: ["I look forward to hearing from you.", "Bye bye!", "Answer me soon."], why: "Es el cierre formal estándar." },
      { q: "“Nevertheless” significa…", options: ["sin embargo", "nunca más", "además"], why: "nevertheless = sin embargo." },
      { q: "Para empezar diciendo el motivo:", options: ["I'm writing regarding…", "Hey, so…", "I write because I want…"], why: "I'm writing regarding… es formal y claro." },
    ] },
);
const C1_LESSONS = ["l21", "l22", "l23", "l24", "l25"];
C1_LESSONS.forEach((id, i) => (LESSON_REQ[id] = (s) => !!s.cert?.B2 && (i === 0 || lessonDone(s, C1_LESSONS[i - 1]))));

const C1_MISSIONS = [
  { id: "m_speech", after: "l21", npc: "mayor", icon: "🎙️", place: "Discurso en la alcaldía",
    goal: "Ayudá al alcalde con su discurso usando énfasis (inversión y cleft)",
    vocab: [["speech", "discurso"], ["audience", "público"], ["Never before have we…", "Nunca antes hemos…"], ["What matters most is…", "Lo que más importa es…"]],
    rounds: [
      ["I have to give a speech tonight and it sounds so flat. How should I open it?", ["Never before has this city had such an opportunity."], [["Before never this city has had an opportunity.", "The word order is off. After 'never', invert: 'Never before HAS this city…'"]]],
      ["Wonderful! Now, how do I explain what really matters?", ["What matters most is that everyone has a voice."], [["That matters most is what everyone voice.", "Hmm, that's confusing. Try 'WHAT matters most IS…'"]]],
      ["And how do I mention that the new park is cheap and beautiful?", ["Not only is the park affordable, but it's also beautiful."], [["Not only the park is affordable, also beautiful.", "Close! After 'not only', invert: 'Not only IS the park…', and add 'but it's also'."]]],
      ["Perfect. Any last line to finish strong?", ["It is you, the people, who make this city great."], [["It is the people what make the city great.", "For people we say 'WHO', not 'what': 'It is you who…'"]]],
    ],
    won: ["Never have I felt so ready for a speech. Thank you!", "¡Nunca me sentí tan listo para un discurso!"], money: 40 },
  { id: "m_idioms", after: "l22", npc: "tex", icon: "🤠", place: "Charla con Tex",
    goal: "Charlá con Tex (from Texas) y entendé sus modismos",
    vocab: [["piece of cake", "pan comido"], ["on the fence", "indeciso"], ["an arm and a leg", "un ojo de la cara"], ["call it a day", "dejarlo por hoy"]],
    rounds: [
      ["Howdy, partner! Fixin' my truck was a piece of cake. Ya ever fixed a car?", ["No, for me it would definitely not be a piece of cake!"], [["Yes, I ate the cake of the truck.", "Ha! No cake involved, partner. 🎂 'Piece of cake' means it's easy!"]]],
      ["Ha! Now I'm on the fence about buyin' a new one. Whaddya think?", ["If you can't decide, maybe sleep on it before you buy."], [["Get down from the fence, it's dangerous!", "😂 There's no real fence! 'On the fence' means I can't decide."]]],
      ["Problem is, new trucks cost an arm and a leg.", ["Then fixing the old one sounds like the smarter move."], [["Don't give them your arm!", "Ha ha! Nobody's losin' limbs. It just means it's REAL expensive."]]],
      ["Well, it's gettin' late. Reckon we should call it a day?", ["Sure, let's call it a day. Great talking to you, Tex!"], [["Let's call the day on the phone.", "Nope! 📞 'Call it a day' means stop for today."]]],
    ],
    won: ["Y'all speak like a real Texan now! Yeehaw!", "¡Ya hablás como un texano de verdad!"], money: 30 },
  { id: "m_review", after: "l23", npc: "chef", icon: "🍝", place: "Opinión diplomática para el chef",
    goal: "Dale tu opinión sincera pero diplomática a Chef Marco",
    vocab: [["overpriced", "demasiado caro"], ["room for improvement", "margen para mejorar"], ["I'd say…", "Yo diría que…"], ["not quite", "no del todo"]],
    rounds: [
      ["So, be honest… what did you think of my new pasta?", ["It was lovely, although I'd say it was slightly too salty."], [["It was disgusting, honestly.", "Ouch! 😢 Maybe a softer way? Try 'I'd say it was slightly…'"]]],
      ["Too salty? Hmm. And the price, twenty-five dollars?", ["To be honest, it seems a bit overpriced for the portion."], [["Twenty-five dollars is a robbery!", "Strong words! 😬 Hedge it: 'It seems a bit overpriced…'"]]],
      ["I see. And the new dessert?", ["It wasn't quite what I expected, but there's definitely potential."], [["Dessert bad. Very bad.", "That's too direct for a chef! Try 'It wasn't quite what I expected…'"]]],
      ["You've given me a lot to think about. Any suggestion?", ["It might be worth adding a smaller, cheaper portion."], [["You must close the restaurant.", "Whoa! 😱 Maybe suggest something gentler: 'It might be worth…'"]]],
    ],
    won: ["That's the most useful feedback I've ever had. Grazie mille!", "¡Es la mejor opinión que me dieron!"], money: 30 },
  { id: "m_fast", after: "l24", npc: "vinny", icon: "🗽", place: "Vinny habla rápido (solo audio)", phone: true,
    goal: "Entendé a Vinny (from New York) solo escuchando: habla rápido",
    vocab: [["gonna", "going to"], ["wanna", "want to"], ["gotta", "got to / have to"], ["dunno", "don't know"]],
    rounds: [
      ["Yo! I'm gonna grab a slice, ya wanna come or what?", ["Sure, I'd love to grab a slice with you."], [["No, I don't want to slice anything.", "Ha! A 'slice' is pizza, buddy! 🍕 I asked if you wanna come eat."]]],
      ["Great. But I gotta make a quick stop at the bank first, that cool?", ["No problem, we can stop at the bank first."], [["I don't have a gun, sorry.", "Huh?! 😅 I said 'GOTTA' = I have to. Listen again!"]]],
      ["Honestly, I dunno which pizza place is better, Joe's or Tony's.", ["Let's try Joe's today and Tony's next time."], [["Yes, I know which one.", "Wait, I said 'I DUNNO' = I don't know. Can ya help me pick?"]]],
      ["It's kinda far though. Ya mind walkin', like, fifteen minutes?", ["Not at all, a fifteen-minute walk sounds great."], [["Yes, I mind fifty hours.", "FIFTEEN MINUTES, my friend! 😂"]]],
    ],
    won: ["Ya got a New York ear now, my friend! Pizza's on me.", "¡Ya tenés oído neoyorquino!"], money: 30 },
  { id: "m_email", after: "l25", npc: "agent", icon: "✒️", place: "Mail formal de reclamo",
    goal: "Escribí con Travel Agent Tina un mail formal a la aerolínea",
    vocab: [["regarding", "en relación con"], ["furthermore", "además"], ["I would appreciate it if…", "Le agradecería que…"], ["Kind regards", "Saludos cordiales"]],
    rounds: [
      ["Let's write to the airline about your lost suitcase. How do we start?", ["Dear Sir or Madam, I'm writing regarding my lost luggage on flight 208."], [["Hey airline, where is my bag??", "Way too informal for a formal complaint! ✉️ Start with 'Dear Sir or Madam…'"]]],
      ["Good. Now let's add that they didn't answer your calls.", ["Furthermore, I have called three times without receiving a reply."], [["Also nobody answer my phone never.", "The grammar is shaky there. Try 'Furthermore, I have called…'"]]],
      ["Now, what do we ask them to do?", ["I would appreciate it if you could deliver it to my hotel by Friday."], [["Give me my bag or else.", "That sounds like a threat! 😬 Try 'I would appreciate it if…'"]]],
      ["And how do we close the email?", ["I look forward to hearing from you. Kind regards, and my name."], [["Bye, answer fast.", "Not very formal! Close with 'I look forward to hearing from you.'"]]],
    ],
    won: ["That's a perfect formal email. They'll have to answer!", "¡Es un mail formal perfecto!"], money: 40 },
];
const c1Done = (s, m) => !!s.c1?.[m.id];
function c1Next(s = S) {
  if (!s.cert?.B2) return null;
  for (const id of C1_LESSONS) {
    if (!lessonDone(s, id)) return { kind: "lesson", id };
    const m = C1_MISSIONS.find((x) => x.after === id);
    if (m && !c1Done(s, m)) return { kind: "mission", m };
  }
  return s.cert?.C1 ? null : { kind: "exam" };
}
const c1MissionNow = (npcId) => { const n = c1Next(); return n?.kind === "mission" && n.m.npc === npcId ? n.m : null; };

C1_MISSIONS.forEach((m) => {
  const npc = NPCS.find((n) => n.id === m.npc); if (!npc) return;
  m.hostName = npc.name;
  const chap = { id: "c1_" + m.id, icon: m.icon, place: m.place, hostName: npc.name, vocab: m.vocab };
  const mine = {};
  mine.c1_hi = { say: m.phone ? "Yo! Listen up, I talk real fast, alright? Ya ready?" : "Hello there! Have you got a minute? I could really use your help.", es: "",
    options: [ok("Absolutely. Let me check a few key expressions first.", "", null, () => setTimeout(() => { openVocab(chap, () => {}); const h = document.querySelector("#quizbox .l-head span"); if (h) h.textContent = `${m.icon} Misión C1: ${m.place}`; }, 700)), ok("Sorry, not right now.", "")] };
  m.rounds.forEach(([say, good, bad], i) => (mine["c1_" + i] = nodeQ(say, "", [good[0], ""], bad.map(([en, re]) => [en, "", re]), i + 1 < m.rounds.length ? "c1_" + (i + 1) : "c1_won")));
  mine.c1_won = { say: m.won[0], es: "", options: [ok("Thank you!", "", null, () => {
    S.c1 = { ...(S.c1 || {}), [m.id]: true }; S.money += m.money; m.vocab.forEach(([en, es]) => (S.phrases[en] = es)); save(); hud();
    setTimeout(() => questDone(`${m.icon} ¡Misión C1 completa: ${m.place}! +$${m.money}`), 400);
  })] };
  const d = Object.getOwnPropertyDescriptor(npc, "nodes");
  if (d && d.get) Object.defineProperty(npc, "nodes", { configurable: true, get() { return Object.assign(d.get.call(npc), mine); } });
  else Object.assign(npc.nodes, mine);
  const st = npc.start, hn = npc.hasNew;
  npc.start = (s) => (c1MissionNow(npc.id) ? (s.hist?.["voc_" + chap.id] ? "c1_0" : "c1_hi") : st(s));
  npc.hasNew = (s) => !!c1MissionNow(npc.id) || (hn ? hn(s) : false);
  if (npc.hidden) { const h = npc.hidden; npc.hidden = (s) => !c1MissionNow(npc.id) && h(s); }
});

// sin español; Vinny habla rápido y solo se escucha
const _showNodeC1 = showNode;
showNode = function (id) {
  const r = _showNodeC1(id);
  if (typeof id === "string" && id.startsWith("c1_")) {
    document.querySelectorAll("#dialog .es, #dialog #d-help, #dialog .normal-say").forEach((e) => (e.style.display = "none"));
    const name = document.querySelector("#dialog .d-name");
    if (name && !name.querySelector(".b2-tag")) name.insertAdjacentHTML("beforeend", ` <span class="b2-tag">C1 · English only</span>`);
    const m = C1_MISSIONS.find((x) => x.npc === DLG?.npc?.id), sayEl = document.querySelector("#dialog .d-say");
    if (m?.phone && sayEl && id !== "c1_hi") {
      const full = sayEl.innerHTML;
      sayEl.innerHTML = `<span class="b1-phone">⚡ Solo audio · inglés rápido de Nueva York</span> <button class="mini" id="c1-show">👀 Ver el texto</button>`;
      $("c1-show").onclick = (ev) => { ev.stopPropagation(); sayEl.innerHTML = full; };
    }
  }
  return r;
};

// la profe, la guía y el objetivo
{
  const t = NPCS.find((n) => n.id === "teacher"), g = Object.getOwnPropertyDescriptor(t.nodes, "guide").get, hn = t.hasNew;
  Object.defineProperty(t.nodes, "guide", { configurable: true, get: () => {
    const nx = c1Next();
    if (nx?.kind === "lesson") { const l = LESSONS.find((x) => x.id === nx.id);
      return { say: `You've earned your B2 — impressive! Welcome to C1, the advanced level. Today: ${l.title}. Shall we?`, es: `¡Te ganaste el B2! Bienvenido a C1, el nivel avanzado. Hoy: ${l.title}. ¿Empezamos?`,
        options: [ok("By all means, let's get started.", "¡Por supuesto, empecemos!", null, () => setTimeout(() => openLesson(l.id), 700)), ok("Perhaps later.", "Quizás más tarde.")] }; }
    if (nx?.kind === "mission") return { say: `Now put it into practice. Go and find ${nx.m.hostName}.`, es: `Ahora ponelo en práctica. Buscá a ${nx.m.hostName}.`, options: [ok("Consider it done.", "¡Hecho!")] };
    if (nx?.kind === "exam") return { say: "You've completed the C1 season. Whenever you're ready, take the C1 exam.", es: "Terminaste la temporada C1. Cuando quieras, rendí el examen C1.", options: [ok("I'll take it now.", "Lo rindo ahora.", null, () => setTimeout(openMyEnglish, 600))] };
    return g();
  } });
  t.hasNew = (s) => c1Next(s)?.kind === "lesson" || hn(s);
  const st = t.start; t.start = (s) => (c1Next(s) ? "guide" : st(s));
  const _gt = guideTarget;
  guideTarget = function () {
    const nx = c1Next();
    if (!nx || (typeof juniorMode === "function" && juniorMode())) return _gt();
    const id = nx.kind === "mission" ? nx.m.npc : "teacher", n = NPCS.find((k) => k.id === id);
    const label = nx.kind === "mission" ? `${nx.m.hostName} (misión C1)` : nx.kind === "lesson" ? "Ms. Johnson (lección C1)" : "Ms. Johnson (examen C1)";
    return n ? { map: n.map, x: n.x + 0.5, y: n.y + 0.5, label } : _gt();
  };
  const _hudC1 = hud;
  hud = function () {
    const r = _hudC1.apply(this, arguments);
    const nx = c1Next(), gl = $("goal");
    if (nx && gl && !(typeof juniorMode === "function" && juniorMode())) {
      const k = C1_LESSONS.filter((id) => lessonDone(S, id)).length + C1_MISSIONS.filter((m) => c1Done(S, m)).length;
      const txt = nx.kind === "lesson" ? `🎓 C1: lección “${LESSONS.find((x) => x.id === nx.id).title}” con Ms. Johnson` : nx.kind === "mission" ? `${nx.m.icon} C1: ${nx.m.goal}` : "📝 C1: rendí el examen C1 en 📈 Mi inglés";
      if (!gl.textContent.includes(txt)) gl.textContent = `🎯 ${txt} (${k}/${C1_LESSONS.length + C1_MISSIONS.length})`;
    }
    return r;
  };
}
{
  const L = LEVELS.find((l) => l.id === "C1");
  delete L.soon; L.lessons = C1_LESSONS.slice();
  L.extra = C1_MISSIONS.map((m) => [`Misión: ${m.place} (${m.hostName || m.npc})`, (s) => c1Done(s, m)]);
  L.can = "Énfasis, modismos nativos, matizar con diplomacia, entender inglés rápido y escribir mails formales. Todo en inglés.";
}

// =============== Conversación libre con IA (opcional, desde B2) ===============
// Corre en el navegador con la clave de API del propio jugador (se guarda solo en este dispositivo).
const AI_KEY = "hc-ai-key";
const AI_PARTNERS = {
  barista: "Sam, a friendly barista at the coffee shop in Hello City, a small American town",
  mayor: "Mayor Brown, the warm, slightly long-winded mayor of Hello City",
  tex: "Tex, a cheerful Texan who loves trucks and uses Southern idioms",
  interview: "Ms. Carter, an HR manager running a job interview for a marketing position",
};
let AIC = null;
function openAIChat() {
  if (!S.cert?.B2) return toast("La conversación libre con IA se abre al aprobar el examen B2. 🔒");
  closePanel?.(); busy = "aichat";
  const key = localStorage.getItem(AI_KEY) || "";
  const box = document.createElement("div"); box.id = "aichat"; box.className = "aichat";
  box.innerHTML = `<div class="ai-card">
    <div class="ai-head"><b>🗣️ Conversación libre (IA)</b><button class="mini" id="ai-x">Cerrar</button></div>
    <div id="ai-setup" ${key ? 'style="display:none"' : ""}>
      <p class="small">Para hablar libremente necesitás una <b>clave de API de Anthropic</b> propia (cada mensaje tiene un costo bajo que se cobra en tu cuenta). La clave se guarda <b>solo en este dispositivo</b>.</p>
      <input id="ai-key" type="password" placeholder="sk-ant-..." autocomplete="off"> <button id="ai-save">Guardar clave</button>
    </div>
    <div id="ai-main" ${key ? "" : 'style="display:none"'}>
      <label class="small">Hablar con: <select id="ai-who">${Object.entries(AI_PARTNERS).map(([k, v]) => `<option value="${k}">${v.split(",")[0]}</option>`).join("")}</select></label>
      <button class="mini" id="ai-forget">Borrar clave</button>
      <div id="ai-log" class="ai-log"></div>
      <div class="ai-row"><input id="ai-in" placeholder="Write in English…" autocomplete="off"><button id="ai-mic" title="Hablar">🎤</button><button id="ai-send">Enviar</button></div>
    </div></div>`;
  document.body.appendChild(box);
  AIC = { msgs: [], who: "barista" };
  const close = () => { box.remove(); busy = null; AIC = null; speechSynthesis.cancel(); };
  $("ai-x").onclick = close;
  $("ai-save").onclick = () => { const v = $("ai-key").value.trim(); if (!v) return; localStorage.setItem(AI_KEY, v); $("ai-setup").style.display = "none"; $("ai-main").style.display = ""; aiStart(); };
  $("ai-forget").onclick = () => { localStorage.removeItem(AI_KEY); close(); toast("Clave borrada de este dispositivo."); };
  $("ai-who").onchange = (e) => { AIC.who = e.target.value; AIC.msgs = []; $("ai-log").innerHTML = ""; aiStart(); };
  $("ai-send").onclick = aiSend;
  $("ai-in").onkeydown = (e) => { if (e.key === "Enter") aiSend(); e.stopPropagation(); };
  $("ai-mic").onclick = () => {
    const R = window.SpeechRecognition || window.webkitSpeechRecognition; if (!R) return toast("Tu navegador no permite dictar. Escribí la respuesta.");
    const r = new R(); r.lang = "en-US"; r.onresult = (e) => { $("ai-in").value = e.results[0][0].transcript; aiSend(); }; r.start();
  };
  if (key) aiStart();
}
function aiLine(who, html, cls = "") { const d = document.createElement("div"); d.className = "ai-msg " + who + " " + cls; d.innerHTML = html; $("ai-log").appendChild(d); $("ai-log").scrollTop = 1e9; return d; }
const aiEsc = (t) => t.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
function aiStart() { aiAsk("(The learner just walked up to you. Greet them and start a natural conversation.)", true); }
async function aiSend() { const v = $("ai-in").value.trim(); if (!v || !AIC || AIC.wait) return; $("ai-in").value = ""; aiLine("me", aiEsc(v)); aiAsk(v); }
async function aiAsk(text, hidden) {
  const key = localStorage.getItem(AI_KEY); if (!key || !AIC) return;
  AIC.wait = true; AIC.msgs.push({ role: "user", content: text });
  const wait = aiLine("bot", "…", "wait");
  const system = `You are ${AI_PARTNERS[AIC.who]}. You are chatting with a Spanish-speaking learner of American English at level ${cefr()} (CEFR) inside a language-learning game.
Stay in character and keep the conversation going with natural, idiomatic American English. Keep each reply to 1–3 short sentences and end with something the learner can answer.
Respond ONLY with JSON: {"reply": "...", "fix": "...", "fix_es": "..."}.
"fix": if the learner's last message had a real grammar or word-choice error, write the corrected sentence in English; otherwise an empty string. Don't correct punctuation or capitalization.
"fix_es": a very short explanation of that correction in Rioplatense Spanish, or an empty string.`;
  try {
    const { default: Anthropic } = await import("https://esm.sh/@anthropic-ai/sdk");
    const client = new Anthropic({ apiKey: key, dangerouslyAllowBrowser: true });
    const res = await client.beta.messages.create({
      model: "claude-opus-5-5", max_tokens: 1024, betas: ["server-side-fallback-2026-07-01"], fallbacks: "default",
      output_config: { effort: "low" }, system, messages: AIC.msgs,
    });
    wait.remove();
    if (res.stop_reason === "refusal") { AIC.msgs.pop(); aiLine("bot", "Let's talk about something else! 🙂"); return; }
    const raw = res.content.filter((b) => b.type === "text").map((b) => b.text).join("");
    let j; try { j = JSON.parse(raw.slice(raw.indexOf("{"), raw.lastIndexOf("}") + 1)); } catch { j = { reply: raw, fix: "" }; }
    AIC.msgs.push({ role: "assistant", content: res.content.filter((b) => b.type === "text") });
    if (j.fix && !hidden) aiLine("fix", `✏️ Mejor: <b>${aiEsc(j.fix)}</b>${j.fix_es ? `<br><span class="small">${aiEsc(j.fix_es)}</span>` : ""}`);
    aiLine("bot", aiEsc(j.reply || ""));
    if (typeof say === "function") say(j.reply || ""); else { const u = new SpeechSynthesisUtterance(j.reply || ""); u.lang = "en-US"; speechSynthesis.speak(u); }
    S.texts = (S.texts || 0) + (hidden ? 0 : 1); save();
  } catch (e) {
    wait.remove(); AIC.msgs.pop();
    const st = e?.status;
    aiLine("fix", st === 401 ? "La clave no es válida. Tocá “Borrar clave” y cargala de nuevo." : st === 429 ? "Demasiados mensajes seguidos o sin saldo. Probá en un rato." : "No se pudo conectar con la IA. Revisá tu conexión.");
  } finally { if (AIC) AIC.wait = false; }
}
// Chat con IA guardado para más adelante: addHudButton("btn-aichat", "🗣️", "Conversación libre con IA", openAIChat);
