// =============== Historia por capítulos: tu nueva vida en la ciudad ===============
// Prólogo: lección 1 con Ms. Johnson. Después, cada capítulo te lleva a un lugar:
// 1) aprendés las palabras del lugar con la persona que te recibe, 2) vivís la escena, 3) desafío → capítulo siguiente.
S.hist = S.hist || {};
const hst = () => (S.hist = S.hist || {});

const CAPS = [
  { id: "casa", icon: "🏠", place: "Casa", where: "tu casa nueva en el barrio West (la casa verde)", host: "landlady", hostName: "Mrs. Brown", zone: "West",
    tip: "Primero necesitás un lugar para vivir. Mrs. Brown, la dueña, te espera en tu casa nueva del barrio West.",
    vocab: [["bedroom", "dormitorio"], ["kitchen", "cocina"], ["bathroom", "baño"], ["living room", "living"], ["key", "llave"], ["rent", "alquiler"], ["wake up", "despertarse"], ["have breakfast", "desayunar"]] },
  { id: "compras", icon: "🛒", place: "Compras", where: "la zona de compras (East), al lado del MARKET", host: "grocer", hostName: "Gus", zone: "East",
    tip: "Tu heladera está vacía. Andá a la zona de compras: Gus, el verdulero, te enseña a comprar.",
    vocab: [["How much is it?", "¿Cuánto cuesta?"], ["a bottle of water", "una botella de agua"], ["a dozen eggs", "una docena de huevos"], ["cheap", "barato"], ["expensive", "caro"], ["cash", "efectivo"], ["receipt", "ticket / recibo"], ["bag", "bolsa"]],
    extra: [{ text: "Pedí un café en el COFFEE shop", done: (s) => s.coffee }, { text: "Comprá leche, huevos y manzanas en el MARKET", done: (s) => s.paid }] },
  { id: "banco", icon: "🏦", place: "Banco", where: "el BANK, en el centro", host: "teller", hostName: "Tom", zone: "Downtown",
    tip: "Para cobrar un sueldo necesitás una cuenta. Tom te espera en la puerta del BANK.",
    vocab: [["account", "cuenta"], ["deposit", "depositar"], ["withdraw", "sacar (plata)"], ["ID", "documento"], ["sign", "firmar"], ["savings", "ahorros"], ["ATM", "cajero automático"], ["address", "dirección"]] },
  { id: "trabajo", icon: "💼", place: "Trabajo", where: "adentro del COFFEE shop", host: "manager", hostName: "Grace", zone: "East",
    tip: "¡Hay un puesto en el COFFEE shop! Grace, la encargada, te toma la entrevista adentro del café.",
    vocab: [["job interview", "entrevista de trabajo"], ["experience", "experiencia"], ["part-time", "medio tiempo"], ["full-time", "tiempo completo"], ["shift", "turno"], ["schedule", "horario"], ["salary", "sueldo"], ["hard-working", "trabajador/a"]] },
  { id: "hospital", icon: "🏥", place: "Hospital", where: "la CLINIC, en la zona East (al lado de la farmacia)", host: "doctor", hostName: "Dr. Patel", zone: "East",
    tip: "Uy… parece que te enfermaste. Andá a la clínica: el Dr. Patel te va a atender.",
    vocab: [["I feel sick", "me siento mal"], ["fever", "fiebre"], ["cough", "tos"], ["sore throat", "dolor de garganta"], ["stomachache", "dolor de panza"], ["appointment", "turno (médico)"], ["prescription", "receta"], ["pill", "pastilla"]] },
  { id: "bar", icon: "🍹", place: "Bar", where: "el bar del DINER, en la zona East", host: "bartender", hostName: "Joe", zone: "East",
    tip: "¡Ya tenés amigos! Esta noche salen al bar del DINER. Joe, el barman, te enseña a pedir.",
    vocab: [["What would you like?", "¿Qué te gustaría?"], ["a soda", "una gaseosa"], ["a table for four", "una mesa para cuatro"], ["the check", "la cuenta"], ["Cheers!", "¡Salud!"], ["tip", "propina"], ["It's on me", "invito yo"], ["menu", "menú / carta"]] },
  { id: "taller", icon: "🔧", place: "Taller", where: "el sur de la ciudad (GARAGE y GAS STATION)", host: "tow", hostName: "Ted", zone: "South",
    tip: "Con el sueldo te compraste un auto viejito… ¡y anda mal! Ted, el del remolque, te espera en el sur.",
    vocab: [["tire", "rueda / goma"], ["engine", "motor"], ["brakes", "frenos"], ["oil", "aceite"], ["broken", "roto"], ["Fill it up, please", "lleno, por favor"], ["turn left", "doblá a la izquierda"], ["go straight", "seguí derecho"]],
    extra: [{ text: "Ayudá a Mike en el GARAGE", done: (s) => s.mike }, { text: "Cargá nafta en la GAS STATION", done: (s) => s.gas }] },
  { id: "muni", icon: "🏛️", place: "Municipalidad", where: "el norte, en CITY HALL", host: "secretary", hostName: "Sue", zone: "North",
    tip: "¡El alcalde quiere conocerte! Sue, la secretaria, te espera en el norte, frente a CITY HALL.",
    vocab: [["mayor", "alcalde"], ["certificate", "certificado"], ["ceremony", "ceremonia"], ["proud", "orgulloso/a"], ["Congratulations!", "¡Felicitaciones!"], ["lost", "perdido/a"], ["behind", "detrás de"], ["tourist", "turista"]],
    extra: [{ text: "Encontrá las llaves del alcalde", done: (s) => s.keysBack }, { text: "Ayudá a la turista perdida", done: (s) => s.tourist }, { text: "Recibí tu diploma del alcalde en CITY HALL", done: (s) => s.diploma }] },
];


// ---------- Conocer a la gente de cada barrio ----------
const MEET = {
  casa: ["lisa", "jake", "paula", "fire"],
  compras: ["barista", "cashier", "vinny", "wendy"],
  banco: ["rita", "lee", "dana", "taxi", "tex"],
  trabajo: ["emma", "carlos", "holly", "charlie", "coach", "coachv", "books"],
  hospital: ["pharma", "shop", "gamer"],
  bar: ["chef", "agent"],
  taller: ["mike", "rosa", "pumpjob"],
  muni: ["tourist", "bus", "grey"],
};
const metAll = (s, ids) => ids.every((id) => s.hist?.met?.[id]);
const npcName = (id) => NPCS.find((n) => n.id === id)?.name || id;
CAPS.forEach((c) => {
  const ids = MEET[c.id]; if (!ids) return;
  c.extra = [...(c.extra || []), { meet: true, get text() { const met = S.hist?.met || {}; return `Conocé a la gente: ${ids.map((id) => (met[id] ? "✓" : "") + npcName(id).replace(/ \(.*\)/, "")).join(", ")} (${ids.filter((id) => met[id]).length}/${ids.length})`; }, done: (s) => metAll(s, ids) }];
});

// ---------- Estado ----------
const chDone = (s, c) => !!s.hist?.[c.id] && (c.extra || []).every((e) => e.done(s));
const vocDone = (s, c) => !!s.hist?.["voc_" + c.id];
const sceneDone = (s, c) => !!s.hist?.[c.id];
// capítulo actual: 0 = prólogo (lección 1), 1..8 = capítulos, 9 = terminado
function chNow(s = S) { if (!lessonDone(s, "l1")) return 0; const i = CAPS.findIndex((c) => !chDone(s, c)); return i < 0 ? 9 : i + 1; }
const curCh = () => CAPS[chNow() - 1];

// ---------- Barrios: se abren con la historia ----------
const ZONE_CH = { "West (Residential)": 1, "East (Shopping)": 2, "South (Gas & Garage)": 7, "North (City Hall)": 8 };
GATES.forEach((gt) => { const need = ZONE_CH[gt.name] || 1; Object.defineProperty(gt, "lesson", { get: () => (chNow() >= need ? "l1" : "__closed"), configurable: true }); });
gateToast = function (x, y) {
  const gt = GATES.find((g) => g.tiles.some(([a, b]) => a === Math.floor(x) && b === Math.floor(y)));
  if (!gt) return;
  const c = CAPS[(ZONE_CH[gt.name] || 1) - 1];
  gateToastMsg(chNow() === 0 ? "🚧 Primero hacé la lección 1 con Ms. Johnson en la SCHOOL." : `🚧 ${gt.name} se abre en el capítulo “${c.icon} ${c.place}”. ¡Seguí la historia!`);
};
let chSeen = -1;
function refreshGates() { const n = chNow(); if (n !== chSeen) { chSeen = n; buildMaps(); } }

// ---------- Misiones = pasos de la historia ----------
{
  const extraAfter = QUESTS.slice(15);
  QUESTS.length = 0;
  QUESTS.push({ text: "Prólogo: lección 1 con Ms. Johnson en la SCHOOL", done: (s) => lessonDone(s, "l1") });
  CAPS.forEach((c, i) => {
    const tag = `Cap. ${i + 1} ${c.icon} ${c.place}`;
    QUESTS.push({ text: `${tag}: aprendé las palabras con ${c.hostName} (${c.where})`, done: (s) => vocDone(s, c) });
    if (c.extra) QUESTS.push(...c.extra.map((e) => ({ get text() { return `${tag}: ${e.text}`; }, done: (s) => vocDone(s, c) && e.done(s) })));
    QUESTS.push({ text: `${tag}: ${c.extra ? `volvé con ${c.hostName} y contale` : `ayudá a ${c.hostName}`}`, done: (s) => sceneDone(s, c) });
  });
  QUESTS.push(...extraAfter);
}

// ---------- Tarjeta de palabras + práctica ----------
function openVocab(c, onPass) {
  const list = c.vocab.map(([en, es], k) => `<div class="voc-row"><button class="mini voc-say" data-k="${k}">🔊</button><b>${en}</b><span>${es}</span></div>`).join("");
  quizBox(`<div class="voc"><div class="l-head"><span>${c.icon} Capítulo ${CAPS.indexOf(c) + 1}: ${c.place}</span><span>Palabras del lugar</span></div>
    <p class="small">Escuchá y leé estas palabras. Después hay una práctica cortita.</p><div class="voc-list">${list}</div>
    <button id="voc-go">Practicar ▶ (Enter)</button></div>`);
  $("quizbox").querySelectorAll(".voc-say").forEach((b) => (b.onclick = () => say(c.vocab[+b.dataset.k][0])));
  const go = () => {
    const ens = c.vocab.map((v) => v[0]), ess = c.vocab.map((v) => v[1]);
    const items = shuffle(c.vocab).map(([en, es], k) => k % 2
      ? { q: `¿Cómo se dice “${es}”?`, a: en, wrong: shuffle(ens.filter((e) => e !== en)).slice(0, 2), mode: "pick" }
      : { q: en, qes: "¿Qué significa?", a: es, wrong: shuffle(ess.filter((e) => e !== es)).slice(0, 2), mode: "pick" });
    runQuiz(`${c.icon} Palabras: ${c.place}`, items, (ok, n) => {
      if (ok >= Math.ceil(n * 0.6)) { hst()["voc_" + c.id] = true; c.vocab.forEach(([en, es]) => (S.phrases[en] = es)); save(); setTimeout(() => { hud(); onPass?.(); }, 0);
        return `<p>✅ ¡Aprendiste las palabras! Ahora hablá de nuevo con <b>${c.hostName}</b>.</p>`; }
      return `<p>Casi 🙂 Necesitás ${Math.ceil(n * 0.6)} bien. Hablá de nuevo con ${c.hostName} para repetir.</p>`;
    });
  };
  $("voc-go").onclick = go; $("voc-go").focus();
}

// ---------- Fin de capítulo ----------
function finishChapter(c, money) {
  hst()[c.id] = true; S.money += money; save();
  if (!chDone(S, c)) return;
  hst()["ann_" + c.id] = true;
  questDone(`${c.icon} ¡Capítulo ${CAPS.indexOf(c) + 1} completo: ${c.place}! +$${money}`);
  announceNext();
}
function announceNext() {
  refreshGates();
  const n = curCh(); if (!n) return;
  setTimeout(() => toast(`📱 Ms. Johnson: “${n.tip}”`, 7000), 2600);
}

// ---------- Escenas ----------
// cada escena: rondas [say, es, [bien en, es], [[mal en, es, reacción], ...]]
const SCENES = {
  casa: [
    ["Hi! You must be the new tenant. I'm Mrs. Brown, the landlady.", "¡Hola! Vos debés ser el nuevo inquilino. Soy la señora Brown, la dueña.", ["Yes! Nice to meet you, Mrs. Brown.", "¡Sí! Encantado, señora Brown."], [["Yes, I am the kitchen.", "Sí, soy la cocina.", "The kitchen?! 🍳 Ha ha! You're the TENANT!"]]],
    ["This is the living room. And where do you cook?", "Este es el living. ¿Y dónde cocinás?", ["In the kitchen.", "En la cocina."], [["In the bathroom.", "En el baño.", "In the BATHROOM?! 🚽 No, no, no!"], ["In the bedroom.", "En el dormitorio.", "Cooking in bed? 🛏️ Ha ha, please don't!"]]],
    ["The rent is five hundred dollars a month. Is that okay?", "El alquiler es quinientos dólares por mes. ¿Está bien?", ["Yes, that's fine. Thank you!", "Sí, está bien. ¡Gracias!"], [["I rent a dog.", "Alquilo un perro.", "A dog? 🐶 This is about the HOUSE!"]]],
    ["Here are your keys! What time do you usually wake up?", "¡Acá tenés tus llaves! ¿A qué hora te despertás normalmente?", ["I usually wake up at seven.", "Normalmente me despierto a las siete."], [["I wake up the kitchen.", "Despierto a la cocina.", "Ha ha! The kitchen is sleeping? 😴"], ["Yesterday at breakfast.", "Ayer en el desayuno.", "Hmm, I asked what time you USUALLY wake up! 🤔"]]],
  ],
  banco: [
    ["Good morning! How can I help you?", "¡Buen día! ¿En qué te puedo ayudar?", ["I'd like to open an account, please.", "Quisiera abrir una cuenta, por favor."], [["I'd like to open the bank.", "Quisiera abrir el banco.", "The bank is already open! 😄"]]],
    ["Sure! Can I see your ID, please?", "¡Claro! ¿Me mostrás tu documento, por favor?", ["Sure, here's my ID.", "Claro, acá está mi documento."], [["My ID is a banana.", "Mi documento es una banana.", "A banana? 🍌 That's not an ID!"]]],
    ["Thank you. What's your address?", "Gracias. ¿Cuál es tu dirección?", ["I live at twelve Oak Street.", "Vivo en la calle Oak número doce."], [["I live in the ATM.", "Vivo en el cajero.", "In the ATM?! 🏧 That's not a home!"]]],
    ["Please sign here. How much do you want to deposit today?", "Firmá acá, por favor. ¿Cuánto querés depositar hoy?", ["I want to deposit fifty dollars.", "Quiero depositar cincuenta dólares."], [["I want to withdraw the bank.", "Quiero sacar el banco.", "You can't take the whole bank! 😂"]]],
  ],
  trabajo: [
    ["Hi! You're here for the job interview, right?", "¡Hola! Venís por la entrevista de trabajo, ¿no?", ["Yes! I'm here for the interview.", "¡Sí! Vengo por la entrevista."], [["No, I'm here for a pizza.", "No, vengo por una pizza.", "This is a coffee shop! ☕ No pizza here!"]]],
    ["Great. Tell me about yourself.", "Genial. Contame sobre vos.", ["I'm friendly and hard-working, and I love coffee.", "Soy simpático y trabajador, y me encanta el café."], [["I'm lazy and I hate people.", "Soy vago y odio a la gente.", "Hmm… 😬 that's not a good answer in an interview!"]]],
    ["Do you have any experience?", "¿Tenés experiencia?", ["Not much, but I learn fast.", "No mucha, pero aprendo rápido."], [["Yes, I have experience in sleeping.", "Sí, tengo experiencia durmiendo.", "Ha ha! 😴 Not that kind of experience!"]]],
    ["Can you work part-time, on the morning shift?", "¿Podés trabajar medio tiempo, en el turno mañana?", ["Yes, mornings are perfect for me.", "Sí, las mañanas son perfectas para mí."], [["Only at three a.m.", "Solo a las tres de la mañana.", "We're closed at 3 a.m.! 🌙"]]],
  ],
  hospital: [
    ["Hello, I'm Dr. Patel. What's the problem?", "Hola, soy el Dr. Patel. ¿Cuál es el problema?", ["I feel sick. I think I have a fever.", "Me siento mal. Creo que tengo fiebre."], [["I feel fantastic. I'm a doctor.", "Me siento genial. Soy doctor.", "Then why are you here? 🤔 Ha ha!"]]],
    ["Do you have a cough or a sore throat?", "¿Tenés tos o dolor de garganta?", ["Yes, I have a sore throat.", "Sí, me duele la garganta."], [["I have a sore elephant.", "Tengo un elefante dolorido.", "An elephant?! 🐘 Ha ha, no!"]]],
    ["Since when do you feel like this?", "¿Desde cuándo te sentís así?", ["Since yesterday.", "Desde ayer."], [["Since next week.", "Desde la semana que viene.", "Next week is in the future! 🔮"]]],
    ["Take one pill twice a day. Here's your prescription.", "Tomá una pastilla dos veces por día. Acá está tu receta.", ["Thank you, doctor! Twice a day.", "¡Gracias, doctor! Dos veces por día."], [["Can I eat the prescription?", "¿Me puedo comer la receta?", "No! 📄 You eat the PILLS, not the paper!"]]],
  ],
  bar: [
    ["Welcome! What would you like to drink?", "¡Bienvenido! ¿Qué te gustaría tomar?", ["I'd like a soda, please.", "Quisiera una gaseosa, por favor."], [["I'd like a table to drink.", "Quisiera una mesa para tomar.", "You want to drink a TABLE? 🪑 Ha ha!"]]],
    ["Are you here with friends?", "¿Venís con amigos?", ["Yes! A table for four, please.", "¡Sí! Una mesa para cuatro, por favor."], [["Yes, my friends are in my pocket.", "Sí, mis amigos están en mi bolsillo.", "Tiny friends? 🐭 Ha ha!"]]],
    ["Your friends are asking who pays tonight. What do you say?", "Tus amigos preguntan quién paga esta noche. ¿Qué decís?", ["This round is on me! Cheers!", "¡Esta ronda invito yo! ¡Salud!"], [["Nobody pays. Run!", "Nadie paga. ¡Corran!", "Hey! 😠 Please don't run!"]]],
    ["Here's the check. Anything else?", "Acá está la cuenta. ¿Algo más?", ["No, thanks. Here's a tip for you.", "No, gracias. Acá tenés una propina."], [["Can I eat the check?", "¿Me puedo comer la cuenta?", "The check is paper! 🧾 Ha ha!"]]],
  ],
};
const sceneNodes = (id, host) => {
  const R = SCENES[id], n = {};
  R.forEach(([say, es, good, bad], i) => (n["s" + i] = nodeQ(say, es, good, bad, i + 1 < R.length ? "s" + (i + 1) : "won")));
  return n;
};

// ---------- Personas que te reciben en cada lugar ----------
const HOSTS = {
  landlady: { map: "h1", x: 4, y: 4, look: XL("grandma"), voice: { pitch: 1.15, rate: 0.9 } },
  grocer: { map: "city", x: 54, y: 20, look: XL("farmer"), voice: { pitch: 0.9, rate: 1 } },
  teller: { map: "city", x: 34, y: 18, look: XL("boss"), voice: { pitch: 0.95, rate: 0.95 } },
  manager: { map: "coffee", x: 10, y: 5, look: XL("woman"), voice: { pitch: 1.2, rate: 1 } },
  doctor: { map: "city", x: 47, y: 30, look: XL("doctor"), voice: { pitch: 0.9, rate: 0.9 } },
  bartender: { map: "city", x: 53, y: 30, look: XL("chef"), voice: { pitch: 0.85, rate: 1 } },
  tow: { map: "city", x: 29, y: 40, look: XL("worker"), voice: { pitch: 0.8, rate: 0.95 } },
  secretary: { map: "city", x: 29, y: 6, look: XL("sunhat"), voice: { pitch: 1.25, rate: 1 } },
};
CAPS.forEach((c, i) => {
  const h = HOSTS[c.host], num = i + 1, money = [10, 8, 10, 20, 8, 8, 10, 0][i];
  const nodes = {
    later: { say: `Hi! I'm ${c.hostName}. We'll meet later in your story!`, es: `¡Hola! Soy ${c.hostName}. ¡Nos vamos a conocer más adelante en tu historia!`, options: [ok("Okay, see you later!", "¡Bueno, nos vemos!")] },
    hi: { say: `Hi! I'm ${c.hostName}. Welcome! Let me teach you some useful words first.`, es: `¡Hola! Soy ${c.hostName}. ¡Bienvenido! Primero te enseño unas palabras útiles.`,
      options: [ok("Great, let's learn!", "¡Genial, aprendamos!", null, () => setTimeout(() => openVocab(c), 700)), ok("Not now, thanks.", "Ahora no, gracias.")] },
    again: { say: `Hi again! Thank you for everything. See you around!`, es: `¡Hola de nuevo! Gracias por todo. ¡Nos vemos por ahí!`, options: [ok("See you!", "¡Nos vemos!")] },
    won: { say: "You did great! Thank you so much!", es: "¡Lo hiciste genial! ¡Muchas gracias!", options: [ok("Thank you!", "¡Gracias!", null, () => finishChapter(c, money))] },
  };
  if (SCENES[c.id]) Object.assign(nodes, sceneNodes(c.id));
  if (c.id === "compras") Object.assign(nodes, {
    go: { say: "Now go and practice! Order a coffee at the COFFEE shop and buy milk, eggs and apples at the MARKET.", es: "¡Ahora andá a practicar! Pedí un café en el COFFEE shop y comprá leche, huevos y manzanas en el MARKET.", options: [ok("Okay, I'm going!", "¡Bueno, ya voy!")] },
    s0: nodeQ("You're back! Did you buy everything?", "¡Volviste! ¿Compraste todo?", ["Yes! I bought milk, eggs and apples.", "¡Sí! Compré leche, huevos y manzanas."], [["Yes! I bought a cow.", "¡Sí! Compré una vaca.", "A COW?! 🐄 Where is it?!"]], "s1"),
    s1: nodeQ("Was it cheap or expensive?", "¿Fue barato o caro?", ["It was cheap! Only a few dollars.", "¡Fue barato! Solo unos pocos dólares."], [["It was a bag.", "Fue una bolsa.", "Ha ha, a bag isn't a price! 🛍️"]], "won"),
  });
  if (c.id === "taller") Object.assign(nodes, {
    go: { say: "Your car needs help! Talk to Mike at the GARAGE and fill it up at the GAS STATION.", es: "¡Tu auto necesita ayuda! Hablá con Mike en el GARAGE y cargá nafta en la GAS STATION.", options: [ok("Okay, thanks Ted!", "¡Bueno, gracias Ted!")] },
    s0: nodeQ("How's your car now?", "¿Cómo está tu auto ahora?", ["It's great! The brakes work and the tank is full.", "¡Está genial! Los frenos andan y el tanque está lleno."], [["My car is a tire.", "Mi auto es una goma.", "Ha ha! 🛞 A car HAS tires!"]], "s1"),
    s1: nodeQ("Now, how do you get to City Hall from here?", "Ahora, ¿cómo llegás a CITY HALL desde acá?", ["Go straight north and turn left.", "Seguí derecho al norte y doblá a la izquierda."], [["Go straight into the sea.", "Seguí derecho hasta el mar.", "Into the SEA?! 🌊 No, no!"]], "won"),
  });
  if (c.id === "muni") Object.assign(nodes, {
    go: { say: "The mayor has a problem today. He lost his keys! Go talk to Mayor Brown. He's right over there.", es: "El alcalde tiene un problema hoy. ¡Perdió sus llaves! Andá a hablar con el alcalde Brown. Está ahí nomás.", options: [ok("I'll help him!", "¡Lo voy a ayudar!")] },
    won: { say: "Congratulations! The whole city is proud of you. Welcome home!", es: "¡Felicitaciones! Toda la ciudad está orgullosa de vos. ¡Bienvenido a casa!", options: [ok("Thank you so much, Sue!", "¡Muchas gracias, Sue!", null, () => finishChapter(c, money))] },
  });
  const ready = (s) => chNow(s) >= num;
  const extraOk = (s) => (c.extra || []).every((e) => e.done(s));
  npc4({ id: "ch_" + c.host, map: h.map, x: h.x, y: h.y, name: `${c.hostName}`, look: h.look, voice: h.voice, nodes,
    hasNew: (s) => ready(s) && chNow(s) === num && (!vocDone(s, c) || extraOk(s)) && !sceneDone(s, c),
    start: (s) => !ready(s) ? "later" : sceneDone(s, c) ? (c.id === "muni" && !extraOk(s) ? "go" : "again") : !vocDone(s, c) ? "hi" : !extraOk(s) ? (nodes.go ? "go" : "s0") : c.id === "muni" ? "won" : "s0" });
});
// los capítulos sin escena propia (compras/taller/muni) se cierran con "won" cuando están los extras
// muni: la escena final es el diploma del alcalde → Sue te felicita después
NPCS.push(...FUN_NPCS4.filter((n) => n.id.startsWith("ch_") && !NPCS.includes(n)));

// ---------- Ms. Johnson: tu guía ----------
{
  const t = NPCS.find((n) => n.id === "teacher"), oStart = t.start, oNew = t.hasNew;
  t.nodes.welcome2 = { say: "This city is a great place to start a new life. First, let's learn to say hello. Then you'll find a home, a job and new friends! Ready?", es: "Esta ciudad es un gran lugar para empezar una vida nueva. Primero aprendamos a saludar. ¡Después vas a conseguir casa, trabajo y amigos nuevos! ¿Listo?",
    options: [ok("Yes, I'm ready!", "¡Sí, estoy listo!", null, () => openLesson("l1")), silly("No, I'm a potato.", "No, soy una papa.", "A potato can't learn English! 🥔 ...Or can it? Ha ha!")] };
  Object.defineProperty(t.nodes, "guide", { get: () => {
    const c = curCh();
    const opts = [ok("Okay, I'm going!", "¡Bueno, voy para allá!")];
    if (nextLesson(S)) opts.push(ok("Can we have an extra lesson?", "¿Podemos tener una lección extra?", null, () => setTimeout(() => openLesson(nextLesson(S).id), 700)));
    return c ? { say: `Your next stop is the ${c.place === "Casa" ? "house" : c.place === "Compras" ? "shopping area" : c.place === "Banco" ? "bank" : c.place === "Trabajo" ? "coffee shop" : c.place === "Hospital" ? "clinic" : c.place === "Bar" ? "bar" : c.place === "Taller" ? "garage" : "City Hall"}. ${c.hostName} is waiting for you!`,
      es: `Capítulo ${chNow()}: ${c.tip}`, options: opts }
      : { say: "You did it! You have a home, a job and lots of friends. I'm so proud of you!", es: "¡Lo lograste! Tenés casa, trabajo y muchos amigos. ¡Estoy muy orgullosa de vos!", options: opts };
  }, configurable: true });
  t.start = (s) => (!lessonDone(s, "l1") ? oStart(s) : "guide");
  t.hasNew = (s) => !lessonDone(s, "l1") || chNow(s) === 1 && !vocDone(s, CAPS[0]);
}
// ---------- El alcalde da el diploma en el capítulo 8 ----------
{
  const m = NPCS.find((n) => n.id === "mayor"), oS = m.start, oN = m.hasNew;
  const inCh = (s) => chNow(s) >= 8 && vocDone(s, CAPS[7]);
  m.start = (s) => (!inCh(s) && !s.diploma ? "notyet" : s.keysBack && s.tourist && !s.diploma ? "diploma" : oS(s) === "study" ? "diploma" : oS(s));
  m.hasNew = (s) => inCh(s) && (!s.askedKeys || (s.keysFound && !s.keysBack) || (s.keysBack && s.tourist && !s.diploma));
  m.nodes.notyet = { say: "Hello! I'm Mayor Brown. I'm very busy today. Talk to my secretary, Sue, first.", es: "¡Hola! Soy el alcalde Brown. Hoy estoy muy ocupado. Primero hablá con mi secretaria, Sue.", options: [ok("Okay, thank you!", "¡Bueno, gracias!")] };
}
// la turista y las llaves aparecen en el capítulo 8
{ const tr = NPCS.find((n) => n.id === "tourist"); if (tr) { const o = tr.hasNew; tr.hasNew = (s) => chNow(s) >= 8 && o(s); } }

// ---------- Reubicar a quien quede sobre algo sólido ----------
function placeHosts() {
  FUN_NPCS4.filter((n) => n.id.startsWith("ch_")).forEach((n) => {
    if (!MAPS[n.map]) return;
    const bad = (x, y) => { const t = tileAt(n.map, x + 0.5, y + 0.7); return t == null || t === "Y" || (n.map === "city" ? SOLID_CITY : SOLID_ROOM).includes(t) || NPCS.some((o) => o !== n && o.map === n.map && Math.abs(o.x - x) < 1 && Math.abs(o.y - y) < 1); };
    if (!bad(n.x, n.y)) return;
    for (let r = 1; r <= 4; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) if (!bad(n.x + dx, n.y + dy)) { n.x += dx; n.y += dy; return; }
  });
}
// ---------- Arranque ----------
const _bmStory = buildMaps;
buildMaps = function () { _bmStory(); placeHosts(); };
const _updStory = update;
update = function (dt) { if (S.started) refreshGates(); return _updStory(dt); };
// después de la lección 1, Ms. Johnson te cuenta el primer capítulo
const _closeLessonStory = closeLesson;
closeLesson = function () { const was = chNow(); _closeLessonStory(); if (was === 0 && chNow() === 1) announceNext(); };
