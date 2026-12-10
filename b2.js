// =============== Temporada B2: después del examen B1 ===============
// Igual que B1 (lección → misión), pero sin español en las charlas y con temas más complejos.
LESSONS.push(
  { id: "l16", title: "La voz pasiva", medal: "🏗️", medalName: "Medalla de la Pasiva", opens: null, b1: true,
    pages: [
      { title: "¿Cuándo se usa?", text: "La pasiva pone el foco en <b>lo que pasó</b>, no en quién lo hizo. Se arma con <b>be</b> + participio: <b>The bank was robbed.</b> (Robaron el banco.)",
        ex: [["My bike was stolen last night.", "Me robaron la bici anoche."], ["This bridge was built in 1920.", "Este puente se construyó en 1920."], ["English is spoken all over the world.", "El inglés se habla en todo el mundo."]] },
      { title: "En distintos tiempos", text: "Solo cambia <b>be</b>: is/are (presente) · was/were (pasado) · will be (futuro) · has been (present perfect).",
        ex: [["The rooms are cleaned every day.", "Las habitaciones se limpian todos los días."], ["The results will be announced tomorrow.", "Los resultados se van a anunciar mañana."], ["The thief has been arrested.", "Ya arrestaron al ladrón."]] },
      { title: "¿Y quién lo hizo? → by", text: "Si importa quién, se agrega con <b>by</b>: <b>The book was written by a woman from Ohio.</b>",
        ex: [["The window was broken by the kids.", "Los chicos rompieron la ventana."], ["The song was written by my uncle.", "La canción la escribió mi tío."]] },
    ],
    quiz: [
      { q: "¿Cómo se dice “Me robaron el celular”?", options: ["My phone was stolen.", "My phone was steal.", "My phone stolen was."], why: "was + participio (stolen)." },
      { q: "Pasiva en futuro: “The results ___ announced tomorrow.”", options: ["will be", "will", "are being"], why: "Futuro: will be + participio." },
      { q: "“The thief has been arrested” significa…", options: ["Ya arrestaron al ladrón.", "El ladrón arrestó a alguien.", "El ladrón va a ser arrestado."], why: "has been + participio = present perfect pasivo." },
      { q: "Completá: “The cake was made ___ my grandma.”", options: ["by", "for", "of"], why: "Quién lo hizo → by." },
    ] },
  { id: "l17", title: "Reported speech: contar lo que dijeron", medal: "🗣️", medalName: "Medalla del Chisme", opens: null, b1: true,
    pages: [
      { title: "Un paso atrás en el tiempo", text: "Para contar lo que alguien dijo, el verbo suele ir <b>un tiempo más atrás</b>: <i>“I'm tired”</i> → <b>She said she was tired.</b>",
        ex: [["“I'm tired.” → She said she was tired.", "Dijo que estaba cansada."], ["“I will call you.” → He said he would call me.", "Dijo que me iba a llamar."], ["“I lost my keys.” → She said she had lost her keys.", "Dijo que había perdido las llaves."]] },
      { title: "Say vs tell", text: "<b>say</b> + lo que dijo · <b>tell</b> + <u>a quién</u> + lo que dijo. <b>He told me</b> (no “he said me”).",
        ex: [["He said that he was busy.", "Dijo que estaba ocupado."], ["He told me that he was busy.", "Me dijo que estaba ocupado."]] },
      { title: "Preguntas y pedidos", text: "Preguntas: <b>asked if…</b> / <b>asked where…</b> (sin dar vuelta). Pedidos: <b>asked me to…</b> / <b>told me to…</b>",
        ex: [["She asked if I was hungry.", "Me preguntó si tenía hambre."], ["He asked where the station was.", "Preguntó dónde estaba la estación."], ["She told me to wait.", "Me dijo que esperara."]] },
    ],
    quiz: [
      { q: "“I am hungry,” said Tom. → Tom said he ___ hungry.", options: ["was", "is", "will be"], why: "Un paso atrás: am → was." },
      { q: "¿Cuál está bien?", options: ["She told me that she was late.", "She said me that she was late.", "She told that she was late."], why: "tell + a quién: told me." },
      { q: "“Where is the bank?” → He asked where the bank ___.", options: ["was", "is it", "was it"], why: "En preguntas contadas no se da vuelta: where the bank was." },
      { q: "“Please wait.” → She asked me ___.", options: ["to wait", "wait", "that I wait"], why: "Pedidos: asked me to + verbo." },
    ] },
  { id: "l18", title: "Si fuera…: el segundo condicional", medal: "💭", medalName: "Medalla de la Imaginación", opens: null, b1: true,
    pages: [
      { title: "Situaciones imaginarias", text: "Para algo <b>imaginario o poco probable</b>: <b>If</b> + pasado, <b>would</b> + verbo. <b>If I had a million dollars, I would travel the world.</b>",
        ex: [["If I had more time, I would learn the piano.", "Si tuviera más tiempo, aprendería piano."], ["If I lived in New York, I would walk everywhere.", "Si viviera en Nueva York, caminaría a todos lados."]] },
      { title: "If I were you…", text: "Para aconsejar: <b>If I were you, I would…</b> (Yo que vos…). Con <b>I</b> se usa <b>were</b>.",
        ex: [["If I were you, I would apply for that job.", "Yo que vos, me postularía a ese trabajo."], ["If I were the mayor, I would build more parks.", "Si yo fuera el intendente, haría más parques."]] },
      { title: "¿Primero o segundo condicional?", text: "Posible → <b>If it rains, I'll…</b> · Imaginario → <b>If it snowed in Miami, I'd…</b>",
        ex: [["If I win, I'll buy you dinner.", "Si gano, te invito a cenar. (posible)"], ["If I won the lottery, I'd buy a house.", "Si ganara la lotería, me compraría una casa. (imaginario)"]] },
    ],
    quiz: [
      { q: "“If I ___ rich, I would buy a boat.”", options: ["were", "am", "will be"], why: "Imaginario: if + pasado (were)." },
      { q: "¿Cómo se dice “Yo que vos, hablaría con él”?", options: ["If I were you, I would talk to him.", "If I am you, I will talk to him.", "If I would be you, I talk to him."], why: "If I were you, I would…" },
      { q: "Completá: “If she had a car, she ___ drive to work.”", options: ["would", "will", "has"], why: "Segundo condicional: would + verbo." },
    ] },
  { id: "l19", title: "Arrepentimientos: third conditional y wish", medal: "🔙", medalName: "Medalla del Hubiera", opens: null, b1: true,
    pages: [
      { title: "Lo que no pasó", text: "Para el pasado imaginario: <b>If</b> + had + participio, <b>would have</b> + participio. <b>If I had studied, I would have passed.</b> (Si hubiera estudiado, habría aprobado.)",
        ex: [["If I had left earlier, I wouldn't have missed the bus.", "Si hubiera salido antes, no habría perdido el colectivo."], ["If you had told me, I would have helped.", "Si me hubieras dicho, te habría ayudado."]] },
      { title: "Should have = debería haber", text: "Para criticar o lamentar algo del pasado: <b>I should have…</b> / <b>You shouldn't have…</b>",
        ex: [["I should have called you.", "Te debería haber llamado."], ["You shouldn't have eaten so much.", "No deberías haber comido tanto."]] },
      { title: "I wish…", text: "<b>I wish</b> + pasado = ojalá (ahora) · <b>I wish</b> + had + participio = ojalá hubiera (antes).",
        ex: [["I wish I spoke French.", "Ojalá hablara francés."], ["I wish I had studied more.", "Ojalá hubiera estudiado más."]] },
    ],
    quiz: [
      { q: "“If I ___ the alarm, I would have woken up on time.”", options: ["had heard", "heard", "would hear"], why: "Tercer condicional: if + had + participio." },
      { q: "¿Cómo se dice “Te debería haber avisado”?", options: ["I should have told you.", "I should told you.", "I must have tell you."], why: "should have + participio." },
      { q: "“I wish I ___ more time.” (ahora)", options: ["had", "have", "will have"], why: "I wish + pasado para el presente." },
    ] },
  { id: "l20", title: "Conectores y registro formal", medal: "🎩", medalName: "Medalla de la Elegancia", opens: null, b1: true,
    pages: [
      { title: "Conectores para argumentar", text: "<b>although</b> (aunque) · <b>despite / in spite of</b> (a pesar de) · <b>whereas</b> (mientras que) · <b>therefore</b> (por lo tanto) · <b>on the other hand</b> (por otro lado).",
        ex: [["Although it was late, we kept working.", "Aunque era tarde, seguimos trabajando."], ["Despite the rain, the game continued.", "A pesar de la lluvia, el partido siguió."], ["It's cheap. Therefore, many people buy it.", "Es barato. Por lo tanto, mucha gente lo compra."]] },
      { title: "Formal vs informal", text: "Con un jefe, un cliente o en un mail formal se suaviza: <b>Could you…?</b> · <b>Would you mind…?</b> · <b>I was wondering if…</b> · <b>I'm afraid…</b>",
        ex: [["Would you mind sending me the report?", "¿Le molestaría mandarme el informe?"], ["I was wondering if we could meet on Friday.", "Quería saber si podríamos reunirnos el viernes."], ["I'm afraid that's not possible.", "Me temo que eso no es posible."]] },
    ],
    quiz: [
      { q: "“___ the traffic, we arrived on time.”", options: ["Despite", "Although", "Therefore"], why: "despite + sustantivo (the traffic)." },
      { q: "La forma más formal de pedir algo:", options: ["Would you mind helping me?", "Help me.", "You help me, OK?"], why: "Would you mind + -ing es muy cortés." },
      { q: "“therefore” significa…", options: ["por lo tanto", "sin embargo", "aunque"], why: "therefore = por lo tanto." },
    ] },
);
const B2_LESSONS = ["l16", "l17", "l18", "l19", "l20"];
B2_LESSONS.forEach((id, i) => (LESSON_REQ[id] = (s) => !!s.cert?.B1 && (i === 0 || lessonDone(s, B2_LESSONS[i - 1]))));

const B2_MISSIONS = [
  { id: "m_theft", after: "l16", npc: "grey", icon: "🕵️", place: "Denuncia con el detective", hostName: "Detective Grey",
    goal: "Hacé la denuncia de tu bici robada con Detective Grey (voz pasiva)",
    vocab: [["report", "denuncia / informe"], ["witness", "testigo"], ["was stolen", "fue robado/a"], ["suspect", "sospechoso"]],
    rounds: [
      ["Good evening. I hear you want to make a report. What happened?", ["My bike was stolen from outside the library last night."], [["My bike stole the library last night.", "That would be a very smart bike! 🚲 Use the passive: 'My bike WAS STOLEN'."]]],
      ["I'm sorry to hear that. Was it locked?", ["Yes, it was locked, but the lock was cut."], [["Yes, it was lock, but they cutted it.", "Careful: 'it was lockED' and the past of 'cut' is 'cut'. ✂️"]]],
      ["Were there any witnesses?", ["I'm not sure. A man was seen near the library around midnight."], [["Yes, the witnesses were stolen too.", "Ha! Let's hope not. 😅 Was anyone SEEN?"]]],
      ["Good. The cameras will be checked tomorrow. Anything else?", ["No, that's all. I hope it will be found soon."], [["No, I hope the cameras will steal it.", "Hmm, the cameras won't steal anything! 📹 Maybe: 'I hope it will be found'."]]],
    ],
    won: ["Thank you. Your report has been filed. We'll call you as soon as the bike is found.", "¡Gracias! La denuncia quedó registrada."], money: 20 },
  { id: "m_hotel", after: "l17", npc: "agent", icon: "🏨", place: "Reclamo a la agencia de viajes", hostName: "Travel Agent Tina",
    goal: "Reclamale a Travel Agent Tina por el hotel (reported speech)",
    vocab: [["complaint", "reclamo"], ["refund", "reembolso"], ["booking", "reserva"], ["the receptionist told me…", "el recepcionista me dijo…"]],
    rounds: [
      ["Welcome back! How was your trip to New York?", ["To be honest, I have a complaint about the hotel."], [["To be honest, I have a hotel about the complaint.", "Ha ha, the words got mixed up! 😄 'I have a complaint ABOUT the hotel'."]]],
      ["Oh no. What happened?", ["When I arrived, the receptionist told me that my booking didn't exist."], [["The receptionist said me my booking don't exist.", "Close! 'told me' (or 'said') and 'didn't exist' — one step back in time. 🙂"]]],
      ["That's terrible! What else did they say?", ["They said they would give me a smaller room, and they asked me to pay extra."], [["They said they will give me a room and they ask me pay.", "Reported speech moves back: 'would give', 'asked me TO pay'. 📝"]]],
      ["I'm so sorry. What would you like us to do?", ["I'd like a refund for the extra money, please."], [["I'd like a refund for the whole city, please.", "The whole city?! 🏙️ Just the extra money, I think!"]]],
    ],
    won: ["You explained that perfectly. You'll get a full refund of the extra charge.", "Lo explicaste perfecto. Te devolvemos el cargo extra."], money: 30 },
  { id: "m_debate", after: "l18", npc: "coachv", icon: "🎤", place: "Debate en el club", hostName: "Coach Rocky",
    goal: "Debatí con Coach Rocky qué harías si fueras el intendente (segundo condicional)",
    vocab: [["argue", "argumentar / discutir"], ["point of view", "punto de vista"], ["if I were…", "si yo fuera…"], ["budget", "presupuesto"]],
    rounds: [
      ["Today's debate: if you were the mayor, what would you change first?", ["If I were the mayor, I would build more bike lanes."], [["If I am the mayor, I will build more lanes yesterday.", "Imaginary situation → 'If I WERE… I WOULD…'. And no 'yesterday'! 🚲"]]],
      ["Bike lanes? But they're expensive. Where would the money come from?", ["Although they cost money, they would save a lot on traffic and health."], [["Despite they cost money, it is good.", "'Despite' needs a noun. Use 'Although they cost money…' 💰"]]],
      ["Interesting. But what if people didn't use them?", ["If people didn't use them, I would run a campaign to encourage cycling."], [["If people don't used them, I will cry.", "Ha ha! 😢 Grammar: 'If people DIDN'T USE them, I WOULD…'"]]],
      ["You argue well! On the other hand, some drivers would be angry. What would you tell them?", ["I would tell them that fewer cars would mean less traffic for everyone."], [["I would tell them to buy a horse.", "🐴 Creative! But maybe a better argument for the debate?"]]],
    ],
    won: ["Excellent debate! You defended your point of view like a real B2 speaker.", "¡Excelente debate!"], money: 20 },
  { id: "m_meeting", after: "l20", npc: "lee", icon: "💼", place: "Reunión formal de negocios", hostName: "Mr. Lee",
    goal: "Negociá con Mr. Lee en una reunión formal (conectores y registro formal)",
    vocab: [["proposal", "propuesta"], ["deadline", "fecha límite"], ["Would you mind…?", "¿Le molestaría…?"], ["I'm afraid…", "Me temo que…"]],
    rounds: [
      ["Good morning. Thank you for coming. Shall we discuss your proposal?", ["Good morning, Mr. Lee. Thank you for having me. Yes, I'd be happy to."], [["Hey Lee! What's up, dude?", "Hmm, that's a bit too informal for a business meeting. 👔"]]],
      ["Your proposal is interesting. However, the deadline is very tight.", ["I understand. I was wondering if we could extend it by one week."], [["The deadline is your problem, not mine.", "Ouch! 😬 Try a more polite way: 'I was wondering if…'"]]],
      ["I'm afraid one week is too long. Would three days be enough?", ["Although it's tight, three days would be enough. Therefore, I accept."], [["Therefore three days, although no.", "Those connectors don't make sense together. 🤔 Try again!"]]],
      ["Excellent. Would you mind sending me the final document by Friday?", ["Not at all. I'll send it to you by Friday morning."], [["Yes, I mind. Bye.", "That's not very professional! 😅 'Not at all' = no hay problema."]]],
    ],
    won: ["It's a pleasure doing business with you. Welcome to the team.", "Un placer hacer negocios con vos."], money: 40 },
];
const b2Done = (s, m) => !!s.b2?.[m.id];
function b2Next(s = S) {
  if (!s.cert?.B1) return null;
  for (const id of B2_LESSONS) {
    if (!lessonDone(s, id)) return { kind: "lesson", id };
    const m = B2_MISSIONS.find((x) => x.after === id);
    if (m && !b2Done(s, m)) return { kind: "mission", m };
  }
  return s.cert?.B2 ? null : { kind: "exam" };
}
const b2MissionNow = (npcId) => { const n = b2Next(); return n?.kind === "mission" && n.m.npc === npcId ? n.m : null; };

B2_MISSIONS.forEach((m) => {
  const npc = NPCS.find((n) => n.id === m.npc); if (!npc) return;
  const chap = { id: "b2_" + m.id, icon: m.icon, place: m.place, hostName: m.hostName, vocab: m.vocab };
  const mine = {};
  mine.b2_hi = { say: "Hello! Do you have a moment? I could use your help.", es: "", options: [ok("Of course. Let me review some key words first.", "", null, () => setTimeout(() => { openVocab(chap, () => {}); const h = document.querySelector("#quizbox .l-head span"); if (h) h.textContent = `${m.icon} Misión B2: ${m.place}`; }, 700)), ok("Not right now, sorry.", "")] };
  m.rounds.forEach(([say, good, bad], i) => (mine["b2_" + i] = nodeQ(say, "", [good[0], ""], bad.map(([en, re]) => [en, "", re]), i + 1 < m.rounds.length ? "b2_" + (i + 1) : "b2_won")));
  mine.b2_won = { say: m.won[0], es: "", options: [ok("Thank you!", "", null, () => {
    S.b2 = { ...(S.b2 || {}), [m.id]: true }; S.money += m.money; m.vocab.forEach(([en, es]) => (S.phrases[en] = es)); save(); hud();
    setTimeout(() => questDone(`${m.icon} ¡Misión B2 completa: ${m.place}! +$${m.money}`), 400);
  })] };
  const d = Object.getOwnPropertyDescriptor(npc, "nodes");
  if (d && d.get) Object.defineProperty(npc, "nodes", { configurable: true, get() { return Object.assign(d.get.call(npc), mine); } });
  else Object.assign(npc.nodes, mine);
  const st = npc.start, hn = npc.hasNew;
  npc.start = (s) => (b2MissionNow(npc.id) ? (s.hist?.["voc_" + chap.id] ? "b2_0" : "b2_hi") : st(s));
  npc.hasNew = (s) => !!b2MissionNow(npc.id) || (hn ? hn(s) : false);
});

// en B2 no hay español en la charla: se esconden las líneas de traducción y la ayuda de traducción
const _showNodeB2 = showNode;
showNode = function (id) {
  const r = _showNodeB2(id);
  if (typeof id === "string" && id.startsWith("b2_")) {
    document.querySelectorAll("#dialog .es, #dialog #d-help, #dialog .normal-say").forEach((e) => (e.style.display = "none"));
    const name = document.querySelector("#dialog .d-name");
    if (name && !name.querySelector(".b2-tag")) name.insertAdjacentHTML("beforeend", ` <span class="b2-tag">B2 · English only</span>`);
  }
  return r;
};

// la profe, la guía y el objetivo
{
  const t = NPCS.find((n) => n.id === "teacher"), g = Object.getOwnPropertyDescriptor(t.nodes, "guide").get, hn = t.hasNew;
  Object.defineProperty(t.nodes, "guide", { configurable: true, get: () => {
    const nx = b2Next();
    if (nx?.kind === "lesson") { const l = LESSONS.find((x) => x.id === nx.id);
      return { say: `Congratulations on your B1! Welcome to level B2. Today: ${l.title}. Ready?`, es: `¡Felicitaciones por tu B1! Bienvenido al nivel B2. Hoy: ${l.title}. ¿Listo?`,
        options: [ok("Absolutely, let's begin.", "¡Por supuesto, empecemos!", null, () => setTimeout(() => openLesson(l.id), 700)), ok("Maybe later.", "Quizás más tarde.")] }; }
    if (nx?.kind === "mission") return { say: `Time to use it in real life. Go and see ${nx.m.hostName}.`, es: `Hora de usarlo de verdad. Andá a ver a ${nx.m.hostName}.`, options: [ok("I'm on it.", "¡Voy!")] };
    if (nx?.kind === "exam") return { say: "You've completed the B2 season. Take the B2 exam whenever you feel ready.", es: "Terminaste la temporada B2. Rendí el examen B2 cuando te sientas listo.", options: [ok("I'll take it now.", "Lo rindo ahora.", null, () => setTimeout(openMyEnglish, 600))] };
    return g();
  } });
  t.hasNew = (s) => b2Next(s)?.kind === "lesson" || hn(s);
  const st = t.start; t.start = (s) => (b2Next(s) ? "guide" : st(s));
  const _gt = guideTarget;
  guideTarget = function () {
    const nx = b2Next();
    if (!nx || (typeof juniorMode === "function" && juniorMode())) return _gt();
    const id = nx.kind === "mission" ? nx.m.npc : "teacher", n = NPCS.find((k) => k.id === id);
    const label = nx.kind === "mission" ? `${nx.m.hostName} (misión B2)` : nx.kind === "lesson" ? "Ms. Johnson (lección B2)" : "Ms. Johnson (examen B2)";
    return n ? { map: n.map, x: n.x + 0.5, y: n.y + 0.5, label } : _gt();
  };
  const _hudB2 = hud;
  hud = function () {
    const r = _hudB2.apply(this, arguments);
    const nx = b2Next(), gl = $("goal");
    if (nx && gl && !(typeof juniorMode === "function" && juniorMode())) {
      const k = B2_LESSONS.filter((id) => lessonDone(S, id)).length + B2_MISSIONS.filter((m) => b2Done(S, m)).length;
      const txt = nx.kind === "lesson" ? `🎓 B2: lección “${LESSONS.find((x) => x.id === nx.id).title}” con Ms. Johnson` : nx.kind === "mission" ? `${nx.m.icon} B2: ${nx.m.goal}` : "📝 B2: rendí el examen B2 en 📈 Mi inglés";
      if (!gl.textContent.includes(txt)) gl.textContent = `🎯 ${txt} (${k}/${B2_LESSONS.length + B2_MISSIONS.length})`;
    }
    return r;
  };
}
{
  const L = LEVELS.find((l) => l.id === "B2");
  delete L.soon; L.lessons = B2_LESSONS.slice();
  L.extra = B2_MISSIONS.map((m) => [`Misión: ${m.place} (${m.hostName})`, (s) => b2Done(s, m)]);
  L.can = "Voz pasiva, contar lo que dijeron otros, situaciones imaginarias, arrepentimientos, conectores y registro formal. Charlas solo en inglés.";
}
