// =============== Temporada B1: después del diploma y del examen A2 ===============
// Orden: lección → misión en la ciudad → lección… y al final el examen B1. Menos español: la traducción se ve tocando.
LESSONS.push(
  { id: "l11", title: "Present perfect: experiencias", medal: "🌍", medalName: "Medalla de las Experiencias", opens: null, b1: true,
    pages: [
      { title: "¿Para qué sirve?", text: "El <b>present perfect</b> habla de experiencias de tu vida, sin decir cuándo: <b>I have been to Mexico</b> (estuve en México alguna vez). Se arma con <b>have / has</b> + participio.",
        ex: [["I have been to Mexico.", "Estuve en México (alguna vez)."], ["She has worked in a hotel.", "Ella trabajó en un hotel (en su vida)."], ["We have seen this movie.", "Ya vimos esta película."]] },
      { title: "Ever y never", text: "Para preguntar por experiencias: <b>Have you ever…?</b> (¿alguna vez…?). Para decir que nunca: <b>I have never…</b>",
        ex: [["Have you ever eaten sushi?", "¿Alguna vez comiste sushi?"], ["Yes, I have.", "Sí."], ["I have never flown.", "Nunca volé en avión."]] },
      { title: "¿Pasado simple o present perfect?", text: "Si decís <b>cuándo</b> (yesterday, in 2019, last week) va <b>pasado simple</b>. Si no decís cuándo, va <b>present perfect</b>.",
        ex: [["I went to Chile in 2019.", "Fui a Chile en 2019. (cuándo → pasado)"], ["I have been to Chile.", "Estuve en Chile. (sin cuándo)"]] },
      { title: "Already, yet, just", text: "<b>already</b> = ya · <b>yet</b> = todavía (en negativas y preguntas) · <b>just</b> = recién.",
        ex: [["I have already finished.", "Ya terminé."], ["I haven't eaten yet.", "Todavía no comí."], ["She has just arrived.", "Ella recién llegó."]] },
    ],
    quiz: [
      { q: "¿Cómo se dice “Nunca estuve en Brasil”?", options: ["I have never been to Brazil.", "I never have went to Brazil.", "I didn't never go to Brazil."], why: "have never + participio (been)." },
      { q: "Completá: “___ you ever seen snow?”", options: ["Have", "Did", "Are"], why: "Experiencias: Have you ever + participio." },
      { q: "¿Cuál está bien?", options: ["I saw her yesterday.", "I have seen her yesterday.", "I have saw her yesterday."], why: "Con yesterday (cuándo) va pasado simple." },
      { q: "“I haven't finished ___.”", options: ["yet", "already", "ever"], why: "En negativas: yet = todavía." },
      { q: "Participio de “eat”:", options: ["eaten", "ate", "eated"], why: "eat → ate → eaten." },
    ] },
  { id: "l12", title: "Condicional: if + will", medal: "🔀", medalName: "Medalla del Si…", opens: null, b1: true,
    pages: [
      { title: "Si pasa esto, pasa aquello", text: "Para hablar de algo posible: <b>If</b> + presente, <b>will</b> + verbo. <b>If it rains, I will stay home.</b> Ojo: después de <b>if</b> NO va will.",
        ex: [["If it rains, I'll stay home.", "Si llueve, me quedo en casa."], ["If you study, you will pass.", "Si estudiás, vas a aprobar."], ["If I'm late, I'll call you.", "Si llego tarde, te llamo."]] },
      { title: "El orden se puede dar vuelta", text: "Podés empezar por cualquier parte. Si empezás con <b>if</b>, va coma.",
        ex: [["I'll call you if I'm late.", "Te llamo si llego tarde."], ["We'll go to the beach if it's sunny.", "Vamos a la playa si hay sol."]] },
      { title: "Unless = a menos que", text: "<b>unless</b> = si no / a menos que.",
        ex: [["I won't go unless you come.", "No voy a menos que vengas."], ["Unless we hurry, we'll miss the bus.", "Si no nos apuramos, perdemos el colectivo."]] },
    ],
    quiz: [
      { q: "Completá: “If it ___, we'll stay inside.”", options: ["rains", "will rain", "rained"], why: "Después de if va presente: rains." },
      { q: "¿Cómo se dice “Si tengo tiempo, te ayudo”?", options: ["If I have time, I'll help you.", "If I will have time, I help you.", "If I had time, I help you."], why: "If + presente, will + verbo." },
      { q: "“unless” significa…", options: ["a menos que", "porque", "aunque"], why: "unless = a menos que / si no." },
      { q: "¿Cuál está bien?", options: ["I'll be happy if you come.", "I'm happy if you will come.", "I'll be happy if you will come."], why: "Will va en la parte del resultado, no después de if." },
    ] },
  { id: "l13", title: "Dar tu opinión", medal: "💬", medalName: "Medalla de la Opinión", opens: null, b1: true,
    pages: [
      { title: "Para empezar una opinión", text: "<b>I think…</b> (creo que) · <b>In my opinion…</b> (en mi opinión) · <b>I believe…</b> (creo firmemente) · <b>I don't think…</b> (no creo que).",
        ex: [["I think it's a good idea.", "Creo que es una buena idea."], ["In my opinion, the city is too noisy.", "En mi opinión, la ciudad es muy ruidosa."], ["I don't think he's right.", "No creo que tenga razón."]] },
      { title: "Explicar por qué", text: "Unís la razón con <b>because</b> (porque) y agregás ideas con <b>also</b> (además). Para el contraste: <b>but</b>, <b>however</b>.",
        ex: [["I like it because it's quiet.", "Me gusta porque es tranquilo."], ["It's cheap. Also, it's close to work.", "Es barato. Además, está cerca del trabajo."], ["It's nice. However, it's expensive.", "Es lindo. Sin embargo, es caro."]] },
      { title: "Estar de acuerdo (o no) con buena onda", text: "<b>I agree.</b> (estoy de acuerdo) · <b>You're right.</b> (tenés razón) · <b>I see your point, but…</b> (entiendo, pero…) · <b>I'm not sure about that.</b>",
        ex: [["I agree with you.", "Estoy de acuerdo con vos."], ["I see your point, but I disagree.", "Entiendo lo que decís, pero no estoy de acuerdo."], ["I'm not sure about that.", "No estoy tan seguro de eso."]] },
    ],
    quiz: [
      { q: "¿Cómo decís “No creo que sea caro” en forma natural?", options: ["I don't think it's expensive.", "I think it's not expensive no.", "I no think is expensive."], why: "En inglés se niega el think: I don't think…" },
      { q: "Para no estar de acuerdo con buena onda:", options: ["I see your point, but…", "You are wrong, stupid.", "No."], why: "I see your point, but… es amable." },
      { q: "“however” significa…", options: ["sin embargo", "porque", "además"], why: "however = sin embargo." },
      { q: "Completá: “I like this job ___ the people are nice.”", options: ["because", "but", "however"], why: "La razón va con because." },
    ] },
  { id: "l14", title: "Used to: cómo era antes", medal: "📼", medalName: "Medalla del Antes", opens: null, b1: true,
    pages: [
      { title: "Costumbres del pasado", text: "<b>used to</b> + verbo = algo que hacías antes y ya no. <b>I used to play soccer.</b> (Antes jugaba al fútbol.)",
        ex: [["I used to live in Buenos Aires.", "Antes vivía en Buenos Aires."], ["She used to work at night.", "Ella antes trabajaba de noche."], ["We used to go to the beach every summer.", "Íbamos a la playa todos los veranos."]] },
      { title: "Negativo y pregunta", text: "Con <b>did</b>, se escribe <b>use to</b> (sin d): <b>I didn't use to…</b> · <b>Did you use to…?</b>",
        ex: [["I didn't use to like coffee.", "Antes no me gustaba el café."], ["Did you use to have long hair?", "¿Antes tenías el pelo largo?"]] },
    ],
    quiz: [
      { q: "¿Cómo se dice “Antes vivía en Córdoba”?", options: ["I used to live in Córdoba.", "I use to lived in Córdoba.", "I was use to live in Córdoba."], why: "used to + verbo normal." },
      { q: "Completá: “Did you ___ to play the guitar?”", options: ["use", "used", "using"], why: "Con did va use (sin d)." },
      { q: "“I used to smoke” quiere decir…", options: ["Antes fumaba (ya no).", "Estoy acostumbrado a fumar.", "Fumo mucho."], why: "used to = costumbre del pasado que ya no está." },
    ] },
  { id: "l15", title: "Consejos y obligaciones: should, must, have to", medal: "🧭", medalName: "Medalla del Consejo", opens: null, b1: true,
    pages: [
      { title: "Should = deberías (consejo)", text: "Para aconsejar: <b>You should…</b> · <b>You shouldn't…</b>",
        ex: [["You should drink more water.", "Deberías tomar más agua."], ["You shouldn't work so much.", "No deberías trabajar tanto."], ["What should I do?", "¿Qué debería hacer?"]] },
      { title: "Have to = tener que (obligación)", text: "<b>have to / has to</b> es lo más común para obligaciones. <b>I don't have to</b> = no hace falta (no es prohibido).",
        ex: [["I have to work tomorrow.", "Tengo que trabajar mañana."], ["She has to take this pill.", "Ella tiene que tomar esta pastilla."], ["You don't have to pay.", "No hace falta que pagues."]] },
      { title: "Must y mustn't", text: "<b>must</b> = obligación fuerte (carteles, reglas). <b>mustn't</b> = está prohibido. ¡Ojo! <b>mustn't</b> ≠ <b>don't have to</b>.",
        ex: [["You must wear a seatbelt.", "Tenés que usar el cinturón."], ["You mustn't smoke here.", "Está prohibido fumar acá."]] },
    ],
    quiz: [
      { q: "Para dar un consejo:", options: ["You should see a doctor.", "You must to see a doctor.", "You have see a doctor."], why: "should + verbo para aconsejar." },
      { q: "“You don't have to come” significa…", options: ["No hace falta que vengas.", "Está prohibido venir.", "Tenés que venir."], why: "don't have to = no es necesario." },
      { q: "“You mustn't park here” significa…", options: ["Está prohibido estacionar acá.", "No hace falta estacionar acá.", "Deberías estacionar acá."], why: "mustn't = prohibido." },
      { q: "Completá: “She ___ to work on Saturdays.”", options: ["has", "have", "must"], why: "she → has to." },
    ] },
);
const B1_LESSONS = ["l11", "l12", "l13", "l14", "l15"];
// las lecciones B1 se abren recién con el examen A2, y en orden
B1_LESSONS.forEach((id, i) => (LESSON_REQ[id] = (s) => !!s.cert?.A2 && (i === 0 || lessonDone(s, B1_LESSONS[i - 1]))));
const _nextLessonB1Guard = lessonDue; // las B1 no las ofrece el sistema viejo de "una lección por capítulo"
lessonDue = function (s = S) { const l = _nextLessonB1Guard(s); return l && l.b1 ? null : l; };

// ---------- Misiones B1 en la ciudad ----------
const B1_MISSIONS = [
  { id: "m_job", after: "l11", npc: "rita", icon: "📰", place: "Entrevista en el diario", hostName: "Reporter Rita",
    goal: "Entrevista de trabajo con Reporter Rita (present perfect)",
    vocab: [["résumé", "currículum"], ["skills", "habilidades"], ["I have worked as…", "Trabajé como…"], ["I'm good at…", "Soy bueno en…"]],
    rounds: [
      ["So, tell me about yourself. Have you ever worked as a writer?", "Contame de vos. ¿Alguna vez trabajaste de escritor?", ["No, I haven't, but I have written a blog for two years.", "No, pero escribo un blog hace dos años."], [["No, I didn't never write.", "No, nunca no escribí.", "Careful: 'I have never written' — only one negative! ✍️"]]],
      ["Interesting! What other jobs have you had?", "¡Interesante! ¿Qué otros trabajos tuviste?", ["I have worked in a coffee shop and in a store.", "Trabajé en un café y en una tienda."], [["I have work in a coffee shop yesterday.", "Trabajé en un café ayer.", "With 'yesterday' we use the past: 'I worked'. And 'have worked', not 'have work'. 🙂"]]],
      ["Have you ever had a problem with a customer?", "¿Alguna vez tuviste un problema con un cliente?", ["Yes, I have. I stayed calm and I listened to him.", "Sí. Me mantuve tranquilo y lo escuché."], [["Yes, I have hit him.", "Sí, le pegué.", "Oh no! 😱 That's not the answer we want in an interview!"]]],
      ["Great answer. When can you start?", "Muy buena respuesta. ¿Cuándo podés empezar?", ["I can start next Monday.", "Puedo empezar el lunes que viene."], [["I have started last Monday.", "Empecé el lunes pasado.", "That's the past! 😅 The question is about the future."]]],
    ],
    won: ["You're hired! Welcome to the newspaper. Here's a bonus to start.", "¡Estás contratado! Bienvenido al diario. Tomá un bono para empezar."], money: 25 },
  { id: "m_weather", after: "l12", npc: "wendy", icon: "🌦️", place: "Planes con el pronóstico", hostName: "Weather Wendy",
    goal: "Hacé planes con Weather Wendy según el clima (if + will)",
    vocab: [["forecast", "pronóstico"], ["umbrella", "paraguas"], ["stay in", "quedarse adentro"], ["cancel", "cancelar"]],
    rounds: [
      ["The forecast says it might rain on Saturday. What will you do if it rains?", "El pronóstico dice que puede llover el sábado. ¿Qué vas a hacer si llueve?", ["If it rains, I'll stay in and watch a movie.", "Si llueve, me quedo adentro y miro una peli."], [["If it will rain, I stay in.", "Si lloverá, me quedo.", "After 'if' we don't use 'will': 'If it rains, I'll…' ☔"]]],
      ["And if it's sunny?", "¿Y si hay sol?", ["If it's sunny, I'll go to the park with my friends.", "Si hay sol, voy al parque con mis amigos."], [["If it's sunny, I went to the park.", "Si hay sol, fui al parque.", "That's the past! Use 'I'll go'. ☀️"]]],
      ["Good plan! What will happen if you forget your umbrella?", "¡Buen plan! ¿Qué pasa si te olvidás el paraguas?", ["If I forget my umbrella, I'll get wet!", "Si me olvido el paraguas, ¡me mojo!"], [["If I forget my umbrella, I'll get dry.", "Si me olvido el paraguas, me seco.", "Dry?! In the rain? 😂 You'll get WET!"]]],
      ["Ha ha! I won't go out unless I have my umbrella. What about you?", "¡Ja! Yo no salgo a menos que tenga paraguas. ¿Y vos?", ["Me neither. I'll take it, just in case.", "Yo tampoco. Lo voy a llevar, por las dudas."], [["Unless is a kind of umbrella.", "Unless es un tipo de paraguas.", "Ha ha, no! 'unless' means 'a menos que'. ☂️"]]],
    ],
    won: ["You're a great planner! Here, a little something from the weather station.", "¡Planificás genial! Tomá, un regalito de la estación del clima."], money: 15 },
  { id: "m_neighbor", after: "l13", npc: "jake", icon: "🏘️", place: "Una charla con el vecino", hostName: "Jake",
    goal: "Resolvé con Jake el problema de la música fuerte (opinar con respeto)",
    vocab: [["noise", "ruido"], ["loud", "fuerte (sonido)"], ["I'm afraid…", "Me temo que…"], ["compromise", "acuerdo / punto medio"]],
    rounds: [
      ["Hey! Is everything OK? You look worried.", "¡Ey! ¿Todo bien? Parecés preocupado.", ["I'm afraid the music is a bit loud at night. I can't sleep.", "Me temo que la música está un poco fuerte de noche. No puedo dormir."], [["Your music is horrible and you are horrible.", "Tu música es horrible y vos también.", "Whoa! 😳 That's not very polite. Try to be kind!"]]],
      ["Oh, sorry! But I think music is important. I'm a musician.", "¡Ay, perdón! Pero creo que la música es importante. Soy músico.", ["I see your point, but I have to wake up early for work.", "Entiendo lo que decís, pero tengo que levantarme temprano para trabajar."], [["I agree, play louder!", "¡Estoy de acuerdo, tocá más fuerte!", "Ha ha! 🎸 But then you won't sleep at all!"]]],
      ["Hmm, you're right. What do you think we should do?", "Mmm, tenés razón. ¿Qué te parece que hagamos?", ["In my opinion, you could play until ten. After that, it should be quiet.", "En mi opinión, podrías tocar hasta las diez. Después, silencio."], [["In my opinion, you should move to the moon.", "En mi opinión, mudate a la luna.", "Ha ha! 🌙 That's a bit too far. Let's find a compromise!"]]],
      ["That's fair. I agree! Deal?", "Es justo. ¡Estoy de acuerdo! ¿Trato hecho?", ["Deal! Thanks for understanding.", "¡Trato hecho! Gracias por entender."], [["No deal, I don't think.", "No trato, no pienso.", "Hmm, that sounds strange. Say 'Deal!' 🤝"]]],
    ],
    won: ["Great talk, neighbor! Come to my concert next week, it's on me!", "¡Buena charla, vecino! Vení a mi recital la semana que viene, invito yo."], money: 15 },
  { id: "m_phone", after: "l15", npc: "pharma", icon: "📞", place: "Una llamada al consultorio", hostName: "Dr. Gomez", phone: true,
    goal: "Llamá al consultorio del Dr. Gomez (¡solo audio!)",
    vocab: [["appointment", "turno"], ["symptoms", "síntomas"], ["headache", "dolor de cabeza"], ["You should rest", "Deberías descansar"]],
    rounds: [
      ["Hello, Dr. Gomez's office. How can I help you?", "Hola, consultorio del Dr. Gomez. ¿En qué te puedo ayudar?", ["Hi, I'd like to make an appointment, please.", "Hola, quisiera sacar un turno, por favor."], [["Hi, I'd like to make a pizza, please.", "Hola, quisiera hacer una pizza.", "A pizza? 🍕 This is a doctor's office!"]]],
      ["Of course. What are your symptoms?", "Claro. ¿Qué síntomas tenés?", ["I've had a headache for three days.", "Tengo dolor de cabeza hace tres días."], [["I have a headache since three days.", "Tengo dolor de cabeza desde tres días.", "Almost! We say 'I've had a headache FOR three days'. 🤕"]]],
      ["I see. You should rest and drink a lot of water. Can you come tomorrow at ten?", "Ya veo. Deberías descansar y tomar mucha agua. ¿Podés venir mañana a las diez?", ["Yes, ten is perfect. Do I have to bring anything?", "Sí, a las diez es perfecto. ¿Tengo que traer algo?"], [["Yes, I must to come.", "Sí, debo a venir.", "No 'to' after must: 'I must come'. Or just 'Yes, I can.' 🙂"]]],
      ["You have to bring your ID. You don't have to pay today.", "Tenés que traer tu documento. No hace falta que pagues hoy.", ["Great, thank you so much. See you tomorrow!", "Genial, muchas gracias. ¡Hasta mañana!"], [["OK, I mustn't pay. Bye.", "OK, tengo prohibido pagar. Chau.", "Careful! 'don't have to' = no hace falta, NOT prohibido. 😉"]]],
    ],
    won: ["Perfect! You did that whole call in English. That's real B1!", "¡Perfecto! Hiciste toda la llamada en inglés. ¡Eso es B1 de verdad!"], money: 20 },
];
const b1Done = (s, m) => !!s.b1?.[m.id];
const b1On = (s = S) => !!s.cert?.A2;
// el próximo paso de la temporada: lección o misión, en orden
function b1Next(s = S) {
  if (!b1On(s)) return null;
  for (const id of B1_LESSONS) {
    if (!lessonDone(s, id)) return { kind: "lesson", id };
    const m = B1_MISSIONS.find((x) => x.after === id);
    if (m && !b1Done(s, m)) return { kind: "mission", m };
  }
  return s.cert?.B1 ? null : { kind: "exam" };
}
const b1MissionNow = (npcId) => { const n = b1Next(); return n?.kind === "mission" && n.m.npc === npcId ? n.m : null; };

B1_MISSIONS.forEach((m) => {
  const npc = NPCS.find((n) => n.id === m.npc); if (!npc) return;
  const chap = { id: "b1_" + m.id, icon: m.icon, place: m.place, hostName: m.hostName, vocab: m.vocab };
  const mine = {};
  mine.b1_hi = { say: m.phone ? "Ring, ring… 📞 (You're calling the doctor's office. Listen carefully!)" : `Hi! Do you have a minute? I need your help with something.`,
    es: m.phone ? "Ring, ring… 📞 (Estás llamando al consultorio. ¡Escuchá con atención!)" : "¡Hola! ¿Tenés un minuto? Necesito tu ayuda con algo.",
    options: [ok("Sure! First, let me learn some useful words.", "¡Claro! Primero, aprendo unas palabras útiles.", null, () => setTimeout(() => { openVocab(chap, () => {}); const h = document.querySelector("#quizbox .l-head span"); if (h) h.textContent = `${m.icon} Misión B1: ${m.place}`; }, 700)), ok("Not now, sorry.", "Ahora no, perdón.")] };
  m.rounds.forEach(([say, es, good, bad], i) => (mine["b1_" + i] = nodeQ(say, es, good, bad, i + 1 < m.rounds.length ? "b1_" + (i + 1) : "b1_won")));
  mine.b1_won = { say: m.won[0], es: m.won[1], options: [ok("Thank you!", "¡Gracias!", null, () => {
    S.b1 = { ...(S.b1 || {}), [m.id]: true }; S.money += m.money; m.vocab.forEach(([en, es]) => (S.phrases[en] = es)); save(); hud();
    setTimeout(() => questDone(`${m.icon} ¡Misión B1 completa: ${m.place}! +$${m.money}`), 400);
  })] };
  const st = npc.start, hn = npc.hasNew;
  // algunos personajes rearman sus diálogos; los de la misión se agregan justo al hablar
  const d = Object.getOwnPropertyDescriptor(npc, "nodes");
  if (d && d.get) Object.defineProperty(npc, "nodes", { configurable: true, get() { return Object.assign(d.get.call(npc), mine); } });
  else Object.assign(npc.nodes, mine);
  npc.start = (s) => (b1MissionNow(npc.id) ? (s.hist?.["voc_" + chap.id] ? "b1_0" : "b1_hi") : st(s));
  npc.hasNew = (s) => !!b1MissionNow(npc.id) || (hn ? hn(s) : false);
});

// menos español en B1: la traducción aparece borrosa (tocás para verla); en la llamada no ves el texto, solo lo escuchás
const _showNodeB1 = showNode;
showNode = function (id) {
  const r = _showNodeB1(id);
  if (typeof id === "string" && id.startsWith("b1_") && DLG?.npc) {
    document.querySelectorAll("#dialog .es").forEach((e) => { e.classList.add("blur"); e.onclick = (ev) => { ev.stopPropagation(); e.classList.remove("blur"); }; });
    const m = B1_MISSIONS.find((x) => x.npc === DLG.npc.id);
    const sayEl = document.querySelector("#dialog .d-say");
    if (m?.phone && sayEl && id !== "b1_hi") {
      const full = sayEl.innerHTML;
      sayEl.innerHTML = `<span class="b1-phone">📞 Solo audio · escuchá con atención</span> <button class="mini" id="b1-show">👀 Ver el texto</button>`;
      $("b1-show").onclick = (ev) => { ev.stopPropagation(); sayEl.innerHTML = full; };
    }
  }
  return r;
};

// la profe ofrece las lecciones B1 en orden
{
  const t = NPCS.find((n) => n.id === "teacher"), g = Object.getOwnPropertyDescriptor(t.nodes, "guide").get, hn = t.hasNew;
  Object.defineProperty(t.nodes, "guide", { configurable: true, get: () => {
    const nx = b1Next();
    if (nx?.kind === "lesson") { const l = LESSONS.find((x) => x.id === nx.id);
      return { say: `Welcome to level B1! Today's lesson: ${l.title}. Shall we start?`, es: `¡Bienvenido al nivel B1! La lección de hoy: ${l.title}. ¿Empezamos?`,
        options: [ok("Yes, let's start!", "¡Sí, empecemos!", null, () => setTimeout(() => openLesson(l.id), 700)), ok("Later, please.", "Más tarde, por favor.")] }; }
    if (nx?.kind === "mission") return { say: `Now practice in the city! Go and see ${nx.m.hostName}.`, es: `¡Ahora practicá en la ciudad! Andá a ver a ${nx.m.hostName}.`, options: [ok("On my way!", "¡Voy para allá!")] };
    if (nx?.kind === "exam") return { say: "You finished the B1 season! Take the B1 exam in 'My English'. I believe in you!", es: "¡Terminaste la temporada B1! Rendí el examen B1 en 📈 Mi inglés. ¡Confío en vos!", options: [ok("I'll do it!", "¡Lo voy a hacer!", null, () => setTimeout(openMyEnglish, 600))] };
    return g();
  } });
  t.hasNew = (s) => b1Next(s)?.kind === "lesson" || hn(s);
  const st = t.start; t.start = (s) => (b1Next(s) ? "guide" : st(s));
}
// guía y objetivo
{
  const _gt = guideTarget;
  guideTarget = function () {
    const nx = b1Next();
    if (!nx || (typeof juniorMode === "function" && juniorMode())) return _gt();
    const id = nx.kind === "mission" ? nx.m.npc : "teacher", n = NPCS.find((k) => k.id === id);
    const label = nx.kind === "mission" ? `${nx.m.hostName} (misión B1)` : nx.kind === "lesson" ? `Ms. Johnson (lección B1)` : "Ms. Johnson (examen B1)";
    return n ? { map: n.map, x: n.x + 0.5, y: n.y + 0.5, label } : _gt();
  };
  const _hudB1 = hud;
  hud = function () {
    const r = _hudB1.apply(this, arguments);
    const nx = b1Next(), g = $("goal");
    if (nx && g && !(typeof juniorMode === "function" && juniorMode())) {
      const k = B1_LESSONS.filter((id) => lessonDone(S, id)).length + B1_MISSIONS.filter((m) => b1Done(S, m)).length;
      const txt = nx.kind === "lesson" ? `🎓 B1: lección “${LESSONS.find((x) => x.id === nx.id).title}” con Ms. Johnson` : nx.kind === "mission" ? `${nx.m.icon} B1: ${nx.m.goal}` : "📝 B1: rendí el examen B1 en 📈 Mi inglés";
      const t = `🎯 ${txt} (${k}/${B1_LESSONS.length + B1_MISSIONS.length})`;
      if (!g.textContent.includes(txt)) g.textContent = t;
    }
    return r;
  };
}
// el nivel B1 en "Mi inglés": lecciones + misiones + examen
{
  const L = LEVELS.find((l) => l.id === "B1");
  delete L.soon; L.lessons = B1_LESSONS.slice();
  L.extra = B1_MISSIONS.map((m) => [`Misión: ${m.place} (${m.hostName})`, (s) => b1Done(s, m)]);
  L.can = "Experiencias (present perfect), condicionales, opinar con respeto, contar cómo era antes, consejos y obligaciones, llamadas por teléfono.";
}
