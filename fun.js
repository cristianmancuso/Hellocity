// =============== Diversión: viajes, trabajos, eventos y amistad ===============
const today = () => new Date().toDateString();
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const shuffle = (a) => [...a].sort(() => Math.random() - 0.5);

// ---------- Personajes nuevos (assets/personajes/extra) ----------
["teen", "girl", "nerd", "woman", "grandma", "farmer", "police", "chef", "strawhat", "delivery", "doctor", "boss", "sunhat", "worker", "courier"].forEach((k) => {
  const f = "extra/" + k; WALK_FILE["x_" + k] = f; const im = new Image(); im.src = `assets/personajes/${f}.png`; WALK_IMG[f] = im;
});
const XL = (k) => ({ ai: "x_" + k });

// ---------- Lugares a los que se viaja ----------
const PLACES = [
  { id: "down", en: "Downtown, please.", es: "Al centro, por favor.", name: "Downtown", x: 22.5, y: 21, gate: null },
  { id: "west", en: "The West neighborhood, please.", es: "Al barrio Oeste, por favor.", name: "West", x: 8.5, y: 23.6, gate: "l2" },
  { id: "east", en: "The shopping area, please.", es: "A la zona de compras, por favor.", name: "East", x: 45.5, y: 23.6, gate: "l3" },
  { id: "south", en: "The gas station, please.", es: "A la estación de servicio, por favor.", name: "South", x: 26.5, y: 35.6, gate: "l4" },
  { id: "north", en: "City Hall, please.", es: "A la municipalidad, por favor.", name: "North", x: 26.5, y: 6.6, gate: "l5" },
];
const placeOpen = (p) => !p.gate || lessonDone(S, p.gate);
function travel(p, cost, how) {
  S.money -= cost; S.rides = (S.rides || 0) + 1; hud();
  setTimeout(() => { goTo("city", p.x, p.y, "down"); setTimeout(() => toast(`${how} Llegaste a <b>${p.name}</b>. -$${cost}`), 400); }, 100);
  if (S.rides === 3) setTimeout(() => questDone("¡Viajaste 3 veces por la ciudad!"), 1200);
}
function rideNodes(cost, how, ask, askEs, wrongs) {
  const open = PLACES.filter(placeOpen);
  return {
    hi: { say: ask, es: askEs,
      options: [...open.slice(0, 3).map((p) => ok(p.en, p.es, S.money >= cost ? "pay_" + p.id : "broke")), ...wrongs] },
    broke: { say: `Sorry, it's ${cost} dollars and you don't have enough money.`, es: `Perdón, son ${cost} dólares y no te alcanza la plata.`, options: [ok("Oh, okay. Bye!", "Ah, bueno. ¡Chau!")] },
    ...Object.fromEntries(open.map((p) => ["pay_" + p.id, { say: `Sure! That's ${cost} dollars.`, es: `¡Claro! Son ${cost} dólares.`,
      options: [ok("Here you go.", "Aquí tenés.", null, () => travel(p, cost, how)), silly("I'm a dollar.", "Soy un dólar.", "You're a dollar?! 💵 Ha ha, no!")] }])),
  };
}
const shuffleRide = (n, cost, how, ask, askEs, wrongs) => () => {
  // mezcla los destinos cada vez para que aparezcan distintos
  const open = shuffle(PLACES.filter(placeOpen).filter((p) => Math.hypot(p.x - S.x, p.y - S.y) > 6));
  const nodes = rideNodes(cost, how, ask, askEs, wrongs);
  nodes.hi.options = [...open.slice(0, 3).map((p) => ok(p.en, p.es, S.money >= cost ? "pay_" + p.id : "broke")), ...wrongs];
  n.nodes = nodes; return "hi";
};

const FUN_NPCS = [];
const taxi = { id: "taxi", map: "city", x: 22, y: 12, dir: "down", name: "Taxi Driver Tony", look: XL("worker"), voice: { pitch: 0.85, rate: 1 }, hasNew: () => false, nodes: {} };
taxi.start = shuffleRide(taxi, 4, "🚕", "Taxi! Where to?", "¡Taxi! ¿A dónde vamos?",
  [silly("To the moon, please.", "A la luna, por favor.", "The moon?! 🌙 I only drive in the city!"), silly("I am a taxi.", "Yo soy un taxi.", "You're a taxi? 🚕 Then I'm a banana!")]);
const bus = { id: "bus", map: "city", x: 21, y: 5, dir: "down", name: "Bus Driver Betty", look: XL("courier"), voice: { pitch: 1.2, rate: 1 }, hasNew: () => false, nodes: {} };
bus.start = shuffleRide(bus, 2, "🚌", "Hi! This is the city bus. Where are you going?", "¡Hola! Este es el colectivo de la ciudad. ¿A dónde vas?",
  [silly("I'm going to the kitchen of the bus.", "Voy a la cocina del colectivo.", "The bus has no kitchen! 🍳🚌"), silly("Yes, bus.", "Sí, colectivo.", "Yes... bus? 🤔 Tell me WHERE you're going!")]);
FUN_NPCS.push(taxi, bus);

// ---------- Trabajos cortos (una vez por día cada uno) ----------
function shift(npc, key, pay, rounds, intro, introEs) {
  const nodes = {
    hi: { say: intro, es: introEs, options: [ok("Sure, I can help!", "¡Claro, puedo ayudar!", "r0"), ok("Not today, sorry.", "Hoy no, perdón.")] },
    paid: { say: `Great job! Here's your pay: ${pay} dollars. Come back tomorrow!`, es: `¡Muy buen trabajo! Acá está tu pago: ${pay} dólares. ¡Volvé mañana!`,
      options: [ok("Thank you!", "¡Gracias!", null, () => { S.money += pay; S.jobs = { ...(S.jobs || {}), [key]: today() }; S.shifts = (S.shifts || 0) + 1;
        questDone(`¡Terminaste tu turno! +$${pay}`); if (S.shifts === 3) setTimeout(() => questDone("¡Trabajaste 3 turnos! Sos un gran trabajador."), 1500); })] },
    tired: { say: "You already worked today. Come back tomorrow!", es: "Ya trabajaste hoy. ¡Volvé mañana!", options: [ok("Okay, see you tomorrow!", "¡Bueno, hasta mañana!")] },
  };
  rounds.forEach((r, i) => (nodes["r" + i] = { say: r.say, es: r.es, options: [ok(r.ok, r.okEs, i + 1 < rounds.length ? "r" + (i + 1) : "paid"), ...r.bad.map(([en, es, re]) => silly(en, es, re))] }));
  npc.nodes = { ...npc.nodes, ...nodes };
  return S.jobs?.[key] === today() ? "tired" : "hi";
}
const DRINKS = [["coffee", "café"], ["latte", "latte"], ["tea", "té"], ["hot chocolate", "chocolate caliente"], ["iced coffee", "café helado"]];
const SIZES = [["small", "chico"], ["medium", "mediano"], ["large", "grande"]];
function cafeRounds() {
  return shuffle(DRINKS).slice(0, 3).map(([d, des]) => {
    const [z, zes] = pick(SIZES), [z2, z2es] = pick(SIZES.filter((s) => s[0] !== z)), [d2, d2es] = pick(DRINKS.filter((x) => x[0] !== d));
    return { say: `Customer: Hi! Can I get a ${z} ${d}, please?`, es: `Cliente: ¡Hola! ¿Me das un ${des} ${zes}, por favor?`,
      ok: `One ${z} ${d}, coming up!`, okEs: `¡Un ${des} ${zes}, ya sale!`,
      bad: [[`One ${z2} ${d}, coming up!`, `¡Un ${des} ${z2es}, ya sale!`, `Hmm, I said ${z.toUpperCase()}, not ${z2}! 🤔`], [`One ${z} ${d2}, coming up!`, `¡Un ${d2es} ${zes}, ya sale!`, `${d2}? 😅 I asked for ${d.toUpperCase()}!`]] };
  });
}
const FOODS = [["a cheeseburger", "una hamburguesa con queso"], ["fries", "papas fritas"], ["a hot dog", "un pancho"], ["pancakes", "panqueques"], ["a milkshake", "un licuado"], ["a salad", "una ensalada"]];
function dinerRounds() {
  return shuffle(FOODS).slice(0, 3).map(([f, fes]) => {
    const [f2, f2es] = pick(FOODS.filter((x) => x[0] !== f));
    return { say: `Customer: I'd like ${f}, please.`, es: `Cliente: Quisiera ${fes}, por favor.`,
      ok: `Sure! ${f[0].toUpperCase() + f.slice(1)}. Anything else?`, okEs: `¡Claro! ${fes}. ¿Algo más?`,
      bad: [[`Sure! ${f2[0].toUpperCase() + f2.slice(1)}. Anything else?`, `¡Claro! ${f2es}. ¿Algo más?`, `No, no! I want ${f.toUpperCase()}! 😩`], ["No. Go away.", "No. Andate.", "That's not very nice! 😠 The customer is always right!"]] };
  });
}
const FUELS = [["regular", "común"], ["premium", "premium"], ["diesel", "diésel"]];
function gasRounds() {
  return [0, 1, 2].map(() => {
    const [g, ges] = pick(FUELS), n = pick([10, 20, 30, 40]), [g2, g2es] = pick(FUELS.filter((x) => x[0] !== g));
    return { say: `Driver: Hi! ${n} dollars of ${g}, please.`, es: `Conductor: ¡Hola! ${n} dólares de nafta ${ges}, por favor.`,
      ok: `Okay, ${n} dollars of ${g}.`, okEs: `Bueno, ${n} dólares de ${ges}.`,
      bad: [[`Okay, ${n} dollars of ${g2}.`, `Bueno, ${n} dólares de ${g2es}.`, `${g2}?! ⛽ I said ${g.toUpperCase()}!`], [`Okay, ${n + 5} dollars of ${g}.`, `Bueno, ${n + 5} dólares de ${ges}.`, `${n + 5}? 💸 I said ${n}!`]] };
  });
}
const chef = { id: "chef", map: "city", x: 51, y: 30, dir: "down", name: "Chef Marco", look: XL("chef"), voice: { pitch: 0.8, rate: 0.95 },
  hasNew: (s) => lessonDone(s, "l3") && s.jobs?.diner !== today(), nodes: {} };
chef.start = () => shift(chef, "diner", 8, dinerRounds(), "Hey! The diner is very busy today. Can you help me take orders?", "¡Ey! El diner está lleno hoy. ¿Me ayudás a tomar pedidos?");
const pump = { id: "pumpjob", map: "city", x: 21, y: 40, dir: "down", name: "Manager Dave", look: XL("farmer"), voice: { pitch: 0.75, rate: 0.9 },
  hasNew: (s) => lessonDone(s, "l4") && s.jobs?.gas !== today(), nodes: {} };
pump.start = () => shift(pump, "gas", 7, gasRounds(), "Hi! I need help at the pumps. Can you work for a few minutes?", "¡Hola! Necesito ayuda en los surtidores. ¿Podés trabajar unos minutos?");
FUN_NPCS.push(chef, pump);

// el barista ofrece trabajo después del primer café
const sam = NPCS.find((n) => n.id === "barista");
if (sam) {
  const base = sam.start;
  sam.start = (s) => (s.coffee ? shift(sam, "cafe", 6, cafeRounds(), "Hey Alex! We need help behind the counter. Do you want to work for a bit?", "¡Ey Alex! Necesitamos ayuda en el mostrador. ¿Querés trabajar un rato?") : base(s));
  const baseNew = sam.hasNew; sam.hasNew = (s) => baseNew(s) || (s.coffee && s.jobs?.cafe !== today());
}

// repartos: Dana te da un paquete para alguien de la ciudad
const RECIPIENTS = ["emma", "carlos", "lee", "lisa", "mayor", "mike", "rosa", "tourist"];
const dana = { id: "dana", map: "city", x: 17, y: 19, dir: "down", name: "Delivery Dana", look: XL("delivery"), voice: { pitch: 1.3, rate: 1.05 },
  hasNew: (s) => !s.parcel && s.jobs?.parcel !== today(), nodes: {} };
dana.start = (s) => {
  if (s.jobs?.parcel === today()) return "tired";
  if (s.parcel) return "wait";
  const whoId = pick(RECIPIENTS.filter((id) => NPCS.some((x) => x.id === id && x.map === "city"))), who = NPCS.find((x) => x.id === whoId);
  dana.nodes = {
    hi: { say: `Hi! I have a package for ${who.name}. Can you take it, please? I'm so busy!`, es: `¡Hola! Tengo un paquete para ${who.name}. ¿Lo podés llevar, por favor? ¡Estoy re ocupada!`,
      options: [ok("Sure! I'll take it.", "¡Claro! Lo llevo.", null, () => { S.parcel = who.id; toast(`📦 Llevale el paquete a <b>${who.name}</b>.`); }),
        silly("Can I eat it?", "¿Me lo puedo comer?", "Eat it?! 📦😱 It's a package, not a pizza!"), ok("Sorry, not now.", "Perdón, ahora no.")] },
    wait: { say: `Did you take the package to ${NPCS.find((n) => n.id === s.parcel)?.name || "Emma"}?`, es: "¿Llevaste el paquete?", options: [ok("Not yet. I'm going!", "Todavía no. ¡Ya voy!")] },
    tired: { say: "No more packages today. Thanks for your help!", es: "No hay más paquetes hoy. ¡Gracias por tu ayuda!", options: [ok("You're welcome!", "¡De nada!")] },
  };
  return "hi";
};
FUN_NPCS.push(dana);
const PARCEL_NODES = {
  parcel: { say: "Oh! Is that for me?", es: "¡Oh! ¿Eso es para mí?",
    options: [ok("Yes! This package is for you.", "¡Sí! Este paquete es para vos.", "parcel2"), silly("No, it's for my cat.", "No, es para mi gato.", "For your cat? 🐱 But it has MY name on it!"), silly("Yes, it's a dinosaur.", "Sí, es un dinosaurio.", "A dinosaur?! 🦖 It's very small for a dinosaur!")] },
  parcel2: { say: "Thank you so much! Here's a tip for you.", es: "¡Muchas gracias! Tomá una propina.",
    options: [ok("Thanks! Have a nice day!", "¡Gracias! ¡Que tengas un lindo día!", null, () => { S.parcel = null; S.money += 5; S.jobs = { ...(S.jobs || {}), parcel: today() }; questDone("¡Entregaste el paquete! +$5 de propina"); })] },
};

// ---------- Eventos sorpresa ----------
const SPOTS = [[24, 19], [30, 24], [36, 15], [18, 26], [32, 30], [17, 13]];
const EVENTS = [
  { id: "ev_tourist", name: "Tourist Tina", look: XL("sunhat"), voice: { pitch: 1.35, rate: 0.95 }, make: () => {
    const q = pick([["Where can I buy a coffee?", "¿Dónde puedo comprar un café?", "At the coffee shop.", "En la cafetería."],
      ["Where can I buy food?", "¿Dónde puedo comprar comida?", "At the supermarket.", "En el supermercado."],
      ["Where can I study English?", "¿Dónde puedo estudiar inglés?", "At the Language School.", "En la escuela de idiomas."],
      ["Where can I get money?", "¿Dónde puedo sacar plata?", "At the bank.", "En el banco."],
      ["Where can I borrow books?", "¿Dónde puedo pedir libros prestados?", "At the library.", "En la biblioteca."]]);
    const wrong = ["At the swimming pool.", "In the ocean.", "At the zoo, with the lions."];
    return { hi: { say: `Excuse me! I'm lost. ${q[0]}`, es: `¡Disculpá! Estoy perdida. ${q[1]}`,
      options: [ok(q[2], q[3], "thanks"), ...shuffle(wrong).slice(0, 2).map((w) => silly(w, "(lugar equivocado)", "Hmm... I don't think so! 🤔"))] } };
  } },
  { id: "ev_grandma", name: "Grandma Rose", look: XL("grandma"), voice: { pitch: 1.1, rate: 0.8 }, make: () => {
    const h = 1 + Math.floor(Math.random() * 11), m = pick([0, 15, 30, 45]);
    const txt = (h, m) => (m === 0 ? `It's ${h} o'clock.` : m === 15 ? `It's a quarter past ${h}.` : m === 30 ? `It's half past ${h}.` : `It's a quarter to ${h + 1}.`);
    const show = `${h}:${String(m).padStart(2, "0")}`;
    return { hi: { say: `Oh, dear! I forgot my glasses. Can you tell me the time? Your watch says ${show}.`, es: `¡Ay, querido! Me olvidé los anteojos. ¿Me decís la hora? Tu reloj dice ${show}.`,
      options: [ok(txt(h, m), `Son las ${show}.`, "thanks"), silly(txt(h === 12 ? 1 : h + 1, m), "(hora equivocada)", "Hmm, are you sure? Look again! ⌚"), silly("It's Tuesday.", "Es martes.", "Tuesday is a DAY, dear, not the time! 📅")] } };
  } },
  { id: "ev_police", name: "Officer Diaz", look: XL("police"), voice: { pitch: 1.15, rate: 1 }, make: () => {
    const who = pick([["a man with a red jacket", "un hombre con campera roja"], ["a woman with a yellow hat", "una mujer con sombrero amarillo"], ["a boy with a blue cap", "un nene con gorra azul"]]);
    return { hi: { say: `Hello! Somebody lost a wallet. Did you see ${who[0]}?`, es: `¡Hola! Alguien perdió una billetera. ¿Viste a ${who[1]}?`,
      options: [ok("Yes, I did! He went to the park.", "¡Sí! Se fue para el parque.", "thanks"), ok("No, I didn't. Sorry!", "No, no lo vi. ¡Perdón!", "thanks"), silly("Yes, I am a wallet.", "Sí, soy una billetera.", "You're a wallet?! 👛 Very funny...")] } };
  } },
];
EVENTS.forEach((e) => {
  const n = { id: e.id, map: "city", x: 0, y: 0, dir: "down", name: e.name, look: e.look, voice: e.voice, event: true, nodes: {},
    hasNew: () => true, hidden: (s) => s.event?.id !== e.id || s.event.done };
  n.start = () => {
    n.nodes = { ...e.make(), thanks: { say: "Thank you so much! You're very kind.", es: "¡Muchas gracias! Sos muy amable.",
      options: [ok("You're welcome!", "¡De nada!", null, () => { S.event.done = true; S.event.at = Date.now(); S.money += 3; S.helped = (S.helped || 0) + 1; questDone("¡Ayudaste a alguien en la ciudad! +$3"); })] } };
    return "hi";
  };
  FUN_NPCS.push(n);
});
function placeEvent() {
  const e = FUN_NPCS.find((n) => n.id === S.event?.id); if (!e) return;
  [e.x, e.y] = S.event.spot;
}
function maybeEvent() {
  if (!S.started || !lessonDone(S, "l1")) return;
  if (S.event && !S.event.done) return placeEvent();
  if (S.event && Date.now() - (S.event.at || 0) < 3 * 60 * 1000) return;
  const e = pick(EVENTS.filter((x) => x.id !== S.event?.id));
  S.event = { id: e.id, spot: pick(SPOTS) }; placeEvent(); save();
  if (S.map === "city") toast(`❗ <b>${e.name}</b> necesita ayuda en la ciudad. Buscá el signo <b>!</b>`, 4500);
}

// ---------- Amistad ----------
const FRIENDS = {
  emma: { like: ["pizza", "pizza"], q: ["What's my favorite food?", "¿Cuál es mi comida favorita?"], wrong: ["sushi", "broccoli"], hobby: ["I love pizza! Pepperoni pizza is the best!", "¡Amo la pizza! ¡La de pepperoni es la mejor!"] },
  carlos: { like: ["soccer", "fútbol"], q: ["What's my favorite sport?", "¿Cuál es mi deporte favorito?"], wrong: ["tennis", "golf"], hobby: ["I play soccer every Saturday. I love soccer!", "Juego al fútbol todos los sábados. ¡Amo el fútbol!"] },
  lee: { like: ["tea", "té"], q: ["What do I drink every morning?", "¿Qué tomo todas las mañanas?"], wrong: ["soda", "milk"], hobby: ["I drink green tea every morning. It's very healthy!", "Tomo té verde todas las mañanas. ¡Es muy sano!"] },
  lisa: { like: ["sunflowers", "girasoles"], q: ["What are my favorite flowers?", "¿Cuáles son mis flores favoritas?"], wrong: ["roses", "tulips"], hobby: ["Sunflowers are my favorite flowers. They're so yellow and happy!", "Los girasoles son mis flores favoritas. ¡Son tan amarillos y alegres!"] },
  jake: { like: ["dinosaurs", "dinosaurios"], q: ["What's my favorite animal?", "¿Cuál es mi animal favorito?"], wrong: ["cats", "fish"], hobby: ["Dinosaurs are SO cool! The T-Rex is my favorite!", "¡Los dinosaurios son lo más! ¡El T-Rex es mi favorito!"] },
  mike: { like: ["rock music", "el rock"], q: ["What music do I like?", "¿Qué música me gusta?"], wrong: ["jazz", "opera"], hobby: ["I listen to rock music when I fix cars!", "¡Escucho rock cuando arreglo autos!"] },
  rosa: { like: ["dancing", "bailar"], q: ["What do I love to do on weekends?", "¿Qué me encanta hacer los fines de semana?"], wrong: ["sleeping", "cooking"], hobby: ["On weekends I go dancing with my friends!", "¡Los fines de semana salgo a bailar con mis amigas!"] },
};
const hearts = (id) => S.friends?.[id] || 0;
function friendNodes(n, base) {
  const f = FRIENDS[n.id], h = hearts(n.id);
  const up = (msg) => () => { S.friends = { ...(S.friends || {}), [n.id]: h + 1 }; S.chatDay = { ...(S.chatDay || {}), [n.id]: today() };
    toast(`${"❤️".repeat(h + 1)}${"🤍".repeat(3 - h - 1)} ${msg}`); if (h + 1 === 3) { S.money += 5; questDone(`¡${n.name} es tu mejor amigo/a! +$5`); } };
  const nodes = {
    f0: { say: `Hey Alex! Do you have a minute? Let me tell you something about me.`, es: "¡Ey Alex! ¿Tenés un minuto? Te cuento algo de mí.",
      options: [ok("Sure! Tell me.", "¡Claro! Contame.", "f0b"), ok("Sorry, I'm busy.", "Perdón, estoy ocupado.")] },
    f0b: { say: f.hobby[0], es: f.hobby[1], options: [ok(`Cool! I like ${f.like[0]} too.`, `¡Buenísimo! A mí también me gusta ${f.like[1]}.`, null, up(`${n.name} te cae mejor.`)), silly("Boring!", "¡Aburrido!", "Hey! That's not nice! 😢")] },
    f1: { say: `Hi again! Do you remember? ${f.q[0]}`, es: `¡Hola de nuevo! ¿Te acordás? ${f.q[1]}`,
      options: [ok(`${f.like[0][0].toUpperCase() + f.like[0].slice(1)}!`, f.like[1], null, up(`¡Te acordaste! ${n.name} está feliz.`)), ...f.wrong.map((w) => silly(`${w[0].toUpperCase() + w.slice(1)}!`, w, `${w}? 🙁 No... You forgot!`))] },
    f2: { say: "You're a great friend, Alex! This is for you. Thanks for always talking to me!", es: "¡Sos un gran amigo, Alex! Esto es para vos. ¡Gracias por siempre hablar conmigo!",
      options: [ok("Thank you! You're a great friend too!", "¡Gracias! ¡Vos también sos un gran amigo!", null, up("¡Mejores amigos!"))] },
    fx: { say: "Hey best friend! See you around!", es: "¡Ey mejor amigo! ¡Nos vemos!", options: [ok("See you!", "¡Nos vemos!")] },
  };
  n.nodes = { ...base, ...nodes };
}
Object.keys(FRIENDS).forEach((id) => {
  const n = NPCS.find((x) => x.id === id); if (!n) return;
  const start = n.start, baseNodes = { ...n.nodes }, finished = ["again", "done", "happy", "reward", "bye"];
  n.start = (s) => {
    const st = start(s);
    if (s.parcel === id) { n.nodes = { ...baseNodes, ...PARCEL_NODES }; return "parcel"; }
    if (!finished.includes(st) || s.chatDay?.[id] === today()) { n.nodes = baseNodes; return st; }
    friendNodes(n, baseNodes); const h = hearts(id);
    return h >= 3 ? "fx" : ["f0", "f1", "f2"][h];
  };
  const hn = n.hasNew; n.hasNew = (s) => hn(s) || s.parcel === id;
});
// el paquete también puede ser para personajes sin amistad
RECIPIENTS.filter((id) => !FRIENDS[id]).forEach((id) => {
  const n = NPCS.find((x) => x.id === id); if (!n) return;
  const start = n.start, baseNodes = { ...n.nodes };
  n.start = (s) => { if (s.parcel === id) { n.nodes = { ...baseNodes, ...PARCEL_NODES }; return "parcel"; } n.nodes = baseNodes; return start(s); };
  const hn = n.hasNew; n.hasNew = (s) => hn(s) || s.parcel === id;
});

NPCS.push(...FUN_NPCS);
setInterval(() => { if (typeof S !== "undefined" && !juniorMode()) maybeEvent(); }, 5000);
