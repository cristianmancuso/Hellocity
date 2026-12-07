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
  "This city is a great place to start a new life. First, let's learn to say hello. Then you'll find a home, a job and new friends! Ready?": ["Welcome to the city! First, let's learn to say hello. Ready?", "¡Bienvenido a la ciudad! Primero, aprendamos a saludar. ¿Listo?"],
});

// ---------- 6. Más frases cortas para el modo cero (todo el recorrido) ----------
Object.assign(SIMPLE, {
  "Great job out there! Are you ready for your next lesson?": ["Good job! Ready for a new lesson?", "¡Buen trabajo! ¿Listo para una lección nueva?"],
  "Go practice in the city! Check your missions, then come back for the next lesson.": ["Now go to the city and practice! Then come back.", "¡Ahora andá a la ciudad a practicar! Después volvé."],
  "You finished all the lessons! The mayor wants to give you your diploma at City Hall!": ["You finished all the lessons! Go to City Hall for your diploma!", "¡Terminaste todas las lecciones! ¡Andá a City Hall por tu diploma!"],
  "Hi! I'm Lisa, your new neighbor. Are you a student?": ["Hi! I'm Lisa. Are you a student?", "¡Hola! Soy Lisa. ¿Sos estudiante?", "Yes, I am.", "Sí, soy estudiante."],
  "Are you hungry? My brother and I are at the diner later.": ["Are you hungry?", "¿Tenés hambre?"],
  "Oh, by the way, my neighbor Jake is sad. His dog is lost! He's on the corner.": ["Oh! Jake is sad. His dog is lost!", "¡Ay! Jake está triste. ¡Se perdió su perro!"],
  "My dog Buddy is lost! He's small and brown. Are you a detective?": ["My dog is lost! Can you help me?", "¡Se perdió mi perro! ¿Me ayudás?", "Yes! I can help you!", "¡Sí! ¡Te puedo ayudar!"],
  "Thank you! I think he's in the park, in the south of the neighborhood.": ["Thank you! I think he's in the park.", "¡Gracias! Creo que está en el parque."],
  "You're the best! Here's five dollars from my piggy bank!": ["Thank you! Here are five dollars!", "¡Gracias! ¡Acá tenés cinco dólares!"],
  "Hi! I run the animal shelter. This little puppy needs a home. Would you like to adopt him? It's fifteen dollars.": ["Hi! This puppy needs a home. Do you want him? It's 15 dollars.", "¡Hola! Este cachorro necesita una casa. ¿Lo querés? Son 15 dólares."],
  "Hi! I'm a firefighter. Do you know what to do in an emergency?": ["Hi! I'm a firefighter. Let's learn about emergencies!", "¡Hola! Soy bombero. ¡Aprendamos sobre emergencias!"],
  "Excellent! You're ready for emergencies. Take these 4 dollars!": ["Excellent! Here are 4 dollars!", "¡Excelente! ¡Acá tenés 4 dólares!"],
  "There's a fire! What number do you call in the USA?": ["Fire! What number do you call?", "¡Fuego! ¿A qué número llamás?"],
  "Thanks! Your coffee will be ready in a minute. Have a nice day!": ["Thanks! Your coffee is coming. Have a nice day!", "¡Gracias! Ya sale tu café. ¡Que tengas un lindo día!"],
  "Hi! Your shopping list says milk, eggs and apples. Find them on the shelves, then come back to pay!": ["Hi! Get milk, eggs and apples. Then come and pay!", "¡Hola! Agarrá leche, huevos y manzanas. ¡Después vení a pagar!"],
  "Yo! What's up? Fuhgeddaboudit, this town is so quiet!": ["Hey! What's up? This town is so quiet!", "¡Ey! ¿Qué onda? ¡Este pueblo es re tranquilo!"],
  "I'm gonna grab a slice. You wanna come or what?": ["I want pizza. Do you want to come?", "Quiero pizza. ¿Querés venir?"],
  "That pizza was awesome, no cap. Catch ya later!": ["That pizza was great! See you later!", "¡Esa pizza estaba buenísima! ¡Nos vemos!"],
  "Here's today's forecast: it's snowy ❄️! What should you take with you today?": ["Today it's snowy ❄️! What do you need?", "¡Hoy nieva ❄️! ¿Qué necesitás?"],
  "📰 Chapter 1: Breaking news! Someone stole the gold coin from the City Bank last night! Did you see anything?": ["📰 News! Someone took the gold coin from the bank! Did you see something?", "📰 ¡Noticia! ¡Alguien se llevó la moneda de oro del banco! ¿Viste algo?"],
  "That's all the news for today. Come back tomorrow for the next chapter!": ["No more news today. Come back tomorrow!", "No hay más noticias hoy. ¡Volvé mañana!"],
  "Hi! I have a package for Emma. Can you take it, please? I'm so busy!": ["Hi! Can you take this package to Emma, please?", "¡Hola! ¿Le podés llevar este paquete a Emma, por favor?"],
  "Sorry, it's 4 dollars and you don't have enough money.": ["Sorry, it's 4 dollars. You don't have money.", "Perdón, son 4 dólares. No tenés plata."],
  "Howdy, partner! How are y'all doin' today?": ["Hi, friend! How are you today?", "¡Hola, amigo! ¿Cómo estás hoy?"],
  "I'm fixin' to grab some barbecue. Wanna come?": ["I want to eat barbecue. Do you want to come?", "Quiero comer asado. ¿Querés venir?"],
  "Well, bless your heart! Y'all come back now, ya hear?": ["You're so nice! Come back soon!", "¡Qué amable! ¡Volvé pronto!"],
  "Hi! I love the holidays! It's December! What do people say on December 25th?": ["It's December! What do you say on December 25th?", "¡Es diciembre! ¿Qué se dice el 25 de diciembre?"],
  "Hey! Ready for this week's pronunciation challenge? Say 5 phrases out loud!": ["Hi! Let's practice! Say 5 phrases out loud!", "¡Hola! ¡Practiquemos! ¡Decí 5 frases en voz alta!"],
  "Welcome to the verb gym! Ten irregular verbs, as fast as you can. Ready? Go, went, gone!": ["Welcome to the verb gym! Let's practice verbs. Ready?", "¡Bienvenido al gimnasio de verbos! Practiquemos verbos. ¿Listo?"],
  "You have great taste! Here's a 4-dollar gift card. Happy reading!": ["Great! Here's a gift for you: 4 dollars!", "¡Genial! Acá tenés un regalo: ¡4 dólares!"],
  "Hello! I'm the pharmacist. Do you want to practice talking about health?": ["Hello! Let's practice words about health!", "¡Hola! ¡Practiquemos palabras de salud!"],
  "Great! Now you can explain how you feel. Stay healthy! Here are 4 dollars.": ["Great! Here are 4 dollars. Take care!", "¡Genial! Acá tenés 4 dólares. ¡Cuidate!"],
  "Hi! Welcome to the clothing store! Do you want to try some clothes?": ["Hi! Do you want to try some clothes?", "¡Hola! ¿Te querés probar ropa?"],
  "You look great! Thanks for shopping with us. Here's a 4-dollar coupon!": ["You look great! Here's a gift: 4 dollars!", "¡Te queda genial! Acá tenés un regalo: ¡4 dólares!"],
  "Hey! The diner is very busy today. Can you help me take orders?": ["Hi! I need help. Can you work with me?", "¡Hola! Necesito ayuda. ¿Podés trabajar conmigo?"],
  "I sell trips to New York City! But first you need your English diploma from the mayor.": ["I sell trips to New York! But first, you need your diploma.", "¡Vendo viajes a Nueva York! Pero primero necesitás tu diploma."],
  "Congratulations on your diploma! Are you ready for a trip to New York City? The ticket is thirty dollars.": ["Congratulations! Do you want to go to New York? It's 30 dollars.", "¡Felicitaciones! ¿Querés ir a Nueva York? Son 30 dólares."],
  "Hey there! I'm fixing your car. Can you help me count? How many tires are there?": ["Hi! I'm fixing your car. How many tires are there?", "¡Hola! Estoy arreglando tu auto. ¿Cuántas ruedas hay?"],
  "Perfect! Your car is ready. Here are the keys! And here's ten dollars for your help.": ["Your car is ready! Here are the keys and 10 dollars.", "¡Tu auto está listo! Acá tenés las llaves y 10 dólares."],
  "Hi! Do you have a car? Mike is fixing one at the garage.": ["Hi! You need a car first. Go to Mike at the garage.", "¡Hola! Primero necesitás un auto. Andá con Mike al taller."],
  "How many gallons? There are ten gallons in the tank.": ["The tank has 10 gallons. How many gallons?", "El tanque tiene 10 galones. ¿Cuántos galones?"],
  "Hi! I need help at the pumps. Can you work for a few minutes?": ["Hi! Can you help me at the gas station?", "¡Hola! ¿Me ayudás en la estación de servicio?"],
  "Excuse me! I'm lost. Where is the coffee shop?": ["Excuse me! Where is the coffee shop?", "¡Disculpá! ¿Dónde está la cafetería?", "It's next to the market.", "Está al lado del mercado."],
  "Great! Is the park in front of the school?": ["Is the park in front of the school?", "¿El parque está enfrente de la escuela?", "Yes, it is.", "Sí."],
  "Psst! I'm Detective Grey. The city's golden trophy is gone! Can you help me find who took it?": ["Psst! I'm Detective Grey. Someone took the gold trophy! Can you help me?", "¡Psst! Soy el detective Grey. ¡Alguien se llevó el trofeo de oro! ¿Me ayudás?"],
  "Ask Emma, Mr. Lee and Carlos. Ask them: Did you see anything strange?": ["Talk to Emma, Mr. Lee and Carlos. Ask: Did you see something?", "Hablá con Emma, Mr. Lee y Carlos. Preguntá: ¿Viste algo?"],
  "That's Tyler! He wanted to take a photo with it. He's bringing it back now. Great detective work!": ["It's Tyler! He wanted a photo. Good job, detective!", "¡Es Tyler! Quería una foto. ¡Buen trabajo, detective!"],
  "Oh, hello! I'm Mayor Brown. I have a problem: I lost my keys!": ["Hello! I'm the mayor. I can't find my keys!", "¡Hola! Soy el alcalde. ¡No encuentro mis llaves!"],
  "I think they're at the bus stop, behind the bench. The bus stop is west of here.": ["I think they're at the bus stop, behind the bench.", "Creo que están en la parada del colectivo, atrás del banco.", "Okay! I'll go and look.", "¡Bueno! Voy a buscar."],
  "Did you find my keys? They're behind the bench at the bus stop.": ["Do you have my keys? Look at the bus stop.", "¿Tenés mis llaves? Buscá en la parada del colectivo."],
  "Thank you! Hey, can you help that tourist over there too? She looks lost.": ["Thank you! Can you help the tourist too? She's lost.", "¡Gracias! ¿Podés ayudar a la turista también? Está perdida."],
  "You helped everyone in our city, and your English is great! This is your diploma. Congratulations!": ["You helped everyone! Here is your diploma. Congratulations!", "¡Ayudaste a todos! Acá está tu diploma. ¡Felicitaciones!"],
  "Thank you for helping our city! Your diploma is almost ready. First, finish all ten lessons with Ms. Johnson.": ["Thank you! But first, finish the ten lessons with Ms. Johnson.", "¡Gracias! Pero primero terminá las diez lecciones con Ms. Johnson."],
  "Hello! I'm Mayor Brown. I'm very busy today. Talk to my secretary, Sue, first.": ["Hello! I'm the mayor. Please talk to Sue first.", "¡Hola! Soy el alcalde. Por favor, hablá primero con Sue."],
});

// ---------- 7. Correcciones suaves: te explicamos en vez de retarte ----------
const _chooseSoft = choose;
choose = function (i) {
  const o = DLG?.opts?.[i], good = DLG?.opts?.find((x) => x.ok), q = DLG?.node;
  const r = _chooseSoft(i);
  if (o && !o.ok && DLG) {
    const box = $("d-react"), m = modeNow();
    const hint = !good ? "¡Probá con otra! 🙂"
      : m === "cero" ? `💡 Probá con <b>“${good.en}”</b> <i>(${good.es})</i>.`
      : m === "poco" ? `💡 Pista: buscá la que quiere decir <i>“${good.es}”</i>.`
      : "¡Probá con otra! 🙂";
    const why = q?.es ? ` Te dijeron <i>“${q.es.replace(/\.$/, "")}”</i>, así que esa respuesta no encaja.` : "";
    box.innerHTML = `<div class="soft-who">💬 ${DLG.npc.name.replace(/ \(.*\)/, "")}: ${o.reaction || "Hmm… I don't understand. 🤔"}</div>
      <div class="why">Tranqui, es normal equivocarse 🙂 ${/\(incorrecto\)/.test(o.es) ? `<b>“${o.en}”</b> está mal armada en inglés.` : `<b>“${o.en}”</b> quiere decir <i>“${o.es.replace(/\.$/, "")}”</i>.${why}`}<br>${hint}</div>`;
  }
  return r;
};
// en las prácticas: contamos qué significaba lo que elegiste
const _answerSoft = answer;
answer = function (good, given) {
  const r = _answerSoft(good, given);
  if (!good && given) {
    const w = $("qz-res")?.querySelector(".why"), it = QZ.items[QZ.i];
    const mean = S.phrases?.[given] || Object.entries(S.phrases || {}).find(([, es]) => es === given)?.[0];
    if (w) w.innerHTML = `Tranqui, es normal equivocarse 🙂 Elegiste <b>“${given}”</b>${mean ? `, que quiere decir <i>“${mean}”</i>` : ""}. La que buscábamos es <b>“${it.a}”</b>${it.aes ? ` <i>(${it.aes})</i>` : ""}.`;
  }
  return r;
};

// ---------- 8. El súper: la flecha te lleva a cada estante y la lista se ve siempre en el capítulo 2 ----------
function shelfOf(item) {
  const m = MAPS.super; if (!m) return null;
  for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) if (m.grid[y][x] === "H" && itemAt("super", x, y) === item) return { x, y };
  return null;
}
const _guideTargetB = guideTarget;
guideTarget = function () {
  const t = _guideTargetB();
  if (t && t.label?.startsWith("Cashier") && !S.paid && !hasAll(S)) {
    const item = S.list.find((i) => !S.cart.includes(i)), p = item && shelfOf(item);
    if (p) return { map: "super", x: p.x + 0.5, y: p.y + 0.5, label: `Estante: ${ITEMS[item].word}`, shelf: item };
  }
  return t;
};
const _hudB = hud;
hud = function () {
  _hudB();
  if (!S.inCar && !S.paid && chNow() === 2 && vocDone(S, CAPS[1])) $("cart").textContent = "🛒 " + S.list.map((i) => (S.cart.includes(i) ? "✅" : "⬜") + ITEMS[i].word).join(" ");
};

// ---------- 9. La flecha también te lleva a las lecciones y a las tareas del capítulo 8 ----------
{
  const npcAt = (id) => { const p = NPCS.find((k) => k.id === id); return p && { map: p.map, x: p.x + 0.5, y: p.y + 0.5, label: p.name.replace(/ \(.*\)/, "") }; };
  const lessonsDone = () => LESSONS.filter((l) => lessonDone(S, l.id)).length;
  const _gt = guideTarget;
  guideTarget = function () {
    const n = chNow();
    // una lección con la profesora por capítulo (así no quedan todas para el final)
    if (lessonDue()) return { ...npcAt("teacher"), label: `Ms. Johnson (lección ${lessonsDone() + 1})` };
    if (n === 8 && vocDone(S, CAPS[7])) {
      const s = S;
      if (!s.askedKeys) return npcAt("mayor");
      if (!s.keysFound) return { map: "city", x: 19.5, y: 5.6, label: "Llaves del alcalde 🔑", keys: true };
      if (!s.keysBack) return npcAt("mayor");
      if (!s.tourist) return npcAt("tourist");
      if (!s.diploma) return nextLesson(S) ? { ...npcAt("teacher"), label: `Ms. Johnson (lección ${lessonsDone() + 1})` } : npcAt("mayor");
    }
    return _gt();
  };
}

// ---------- 10. Las lecciones van en orden (1, 2, 3…) y no dependen de misiones sueltas ----------
LESSONS.forEach((l) => (LESSON_REQ[l.id] = () => true));

// ---------- 11. Cuando toca lección, la profesora te la ofrece primero ----------
function lessonDue(s = S) {
  const n = chNow(s), done = LESSONS.filter((l) => lessonDone(s, l.id)).length;
  return n >= 2 && nextLesson(s) && (done < Math.min(LESSONS.length, n) || (n === 8 && s.keysBack && s.tourist)) ? nextLesson(s) : null;
}
{
  const t = NPCS.find((n) => n.id === "teacher"), g = Object.getOwnPropertyDescriptor(t.nodes, "guide").get, hn = t.hasNew;
  Object.defineProperty(t.nodes, "guide", { configurable: true, get: () => {
    const l = lessonDue(); if (!l) return g();
    const num = LESSONS.indexOf(l) + 1;
    return { say: `Hi! It's time for lesson ${num}: ${l.title}. Are you ready?`, es: `¡Hola! Es hora de la lección ${num}: ${l.title}. ¿Estás listo?`,
      options: [ok("Yes, let's go!", "¡Sí, vamos!", null, () => setTimeout(() => openLesson(l.id), 700)), ok("Later, please.", "Más tarde, por favor.")] };
  } });
  t.hasNew = (s) => !!lessonDue(s) || hn(s);
}

// ---------- 12. Chat con Charlie: frases para tocar si recién empezás ----------
const CHAT_HELP = [["My name is NAME.", "Me llamo NAME."], ["I'm fine, thanks. And you?", "Bien, gracias. ¿Y vos?"], ["I'm from Argentina.", "Soy de Argentina."],
  ["I like music.", "Me gusta la música."], ["I'm learning English.", "Estoy aprendiendo inglés."], ["What do you like?", "¿Qué te gusta?"], ["Bye!", "¡Chau!"]];
const _openChatB = openChat;
openChat = function () {
  const r = _openChatB();
  if (modeNow() === "bien") return r;
  const box = $("chat"); box.querySelector(".bubble.them")?.insertAdjacentHTML("beforeend", `<span class="es">¡Hola! Soy Charlie. ¡Chateemos en inglés! ¿Cómo te llamás?</span>`);
  const inp = $("chat-in"); inp.placeholder = `Ej: My name is ${pname()}.`;
  const d = document.createElement("div"); d.className = "chat-help";
  d.innerHTML = `<p class="small">💡 ¿No sabés qué escribir? Tocá una frase y después <b>Enviar</b>:</p>` + CHAT_HELP.map(([en, es], k) => `<button class="mini" data-k="${k}" title="${es.replace("NAME", pname())}">${en.replace("NAME", pname())}<span class="es">${es.replace("NAME", pname())}</span></button>`).join("");
  inp.closest("p").after(d);
  d.querySelectorAll("button").forEach((b) => (b.onclick = () => { inp.value = CHAT_HELP[+b.dataset.k][0].replace("NAME", pname()); inp.focus(); }));
  return r;
};
// tu nombre con acento (Lucía, José…) no es "español": lo sacamos antes de chequear el idioma
const _chatReplyB = chatReply;
chatReply = function (t) {
  const nm = pname(), safe = nm ? t.split(nm).join("Alex") : t;
  return _chatReplyB(safe).split("Alex").join(nm || "Alex");
};

// ---------- 13. Modo avanzado: al errar, la explicación es en inglés y sin traducir ----------
const _chooseBien = choose;
choose = function (i) {
  const o = DLG?.opts?.[i], r = _chooseBien(i);
  if (o && !o.ok && DLG && modeNow() === "bien") {
    $("d-react").innerHTML = `<div class="soft-who">💬 ${DLG.npc.name.replace(/ \(.*\)/, "")}: ${o.reaction || "Hmm… I don't understand. 🤔"}</div>
      <div class="why">No worries! 🙂 <b>“${o.en}”</b> doesn't really answer the question. Read it again and try another one!</div>`;
  }
  return r;
};

// ---------- 14. Nadie tapa una puerta ----------
[["lisa", 12, 20], ["pharma", 43, 30]].forEach(([id, x, y]) => { const n = NPCS.find((k) => k.id === id); if (n) { n.x = x; n.y = y; } });
