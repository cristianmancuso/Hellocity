// =============== Tres modos: 🌱 desde cero · 🌿 con base · 🌳 avanzado ===============
// 🌱 cero:  frases cortas, voz lenta y todo traducido a la vista
// 🌿 poco:  frases normales, todo el español tapado (tocalo si lo necesitás)
// 🌳 bien:  sin traducción, x1.5 XP, y el repaso es escribiendo
const modeNow = () => S.eng || "poco";
ENG_LEVELS[0].d = "Frases cortas, voz lenta y ayuda en español. Ideal para arrancar.";
ENG_LEVELS[1].d = "Frases normales. El español aparece si lo tocás.";
ENG_LEVELS[2].d = "Sin traducción, repaso escribiendo y x1.5 XP.";

// ---------- 1. Frases cortas para el modo cero ----------
// [inglés corto, español, respuesta correcta corta, su español]
const SIMPLE = {
  "Hi! You must be the new tenant. I'm Mrs. Brown, the landlady.": ["Hi! I'm Mrs. Brown. This is your new house!", "¡Hola! Soy la señora Brown. ¡Esta es tu casa nueva!", "Hi! Nice to meet you!", "¡Hola! ¡Encantado!"],
  "This is the living room. And where do you cook?": ["Where do you cook?", "¿Dónde cocinás?", "In the kitchen.", "En la cocina."],
  "The rent is five hundred dollars a month. Is that okay?": ["The rent is 500 dollars. Okay?", "El alquiler es 500 dólares. ¿Está bien?", "Yes, okay. Thank you!", "Sí, está bien. ¡Gracias!"],
  "Here are your keys! What time do you usually wake up?": ["Here are your keys! When do you wake up?", "¡Acá están tus llaves! ¿Cuándo te despertás?", "At seven.", "A las siete."],
  "Good morning! How can I help you?": ["Good morning! Can I help you?", "¡Buen día! ¿Te ayudo?", "I want a bank account, please.", "Quiero una cuenta, por favor."],
  "Sure! Can I see your ID, please?": ["Your ID, please.", "Tu documento, por favor.", "Here you are.", "Acá tiene."],
  "Thank you. What's your address?": ["Where do you live?", "¿Dónde vivís?", "I live on Oak Street.", "Vivo en la calle Oak."],
  "Please sign here. How much do you want to deposit today?": ["Sign here, please. How much money?", "Firmá acá, por favor. ¿Cuánta plata?", "Fifty dollars, please.", "Cincuenta dólares, por favor."],
  // Cap. 2 Compras
  "Now go and practice! Order a coffee at the COFFEE shop and buy milk, eggs and apples at the MARKET.": ["Now, go! Buy a coffee. Then buy milk, eggs and apples.", "¡Ahora andá! Comprá un café. Después comprá leche, huevos y manzanas."],
  "You're back! Did you buy everything?": ["Hi again! Do you have everything?", "¡Hola de nuevo! ¿Tenés todo?", "Yes! Milk, eggs and apples.", "¡Sí! Leche, huevos y manzanas."],
  "Was it cheap or expensive?": ["Cheap or expensive?", "¿Barato o caro?", "Cheap!", "¡Barato!"],
  // Cap. 4 Trabajo
  "Hi! You're here for the job interview, right?": ["Hi! Are you here for the job?", "¡Hola! ¿Venís por el trabajo?", "Yes, I am!", "¡Sí!"],
  "Great. Tell me about yourself.": ["Good. Are you a good worker?", "Bien. ¿Sos buen trabajador?", "Yes! I work hard.", "¡Sí! Trabajo mucho."],
  "Do you have any experience?": ["Do you have experience?", "¿Tenés experiencia?", "No, but I learn fast.", "No, pero aprendo rápido."],
  "Can you work part-time, on the morning shift?": ["Can you work in the morning?", "¿Podés trabajar a la mañana?", "Yes, I can.", "Sí, puedo."],
  // Cap. 5 Hospital
  "Hello, I'm Dr. Patel. What's the problem?": ["Hello! I'm Dr. Patel. Are you sick?", "¡Hola! Soy el Dr. Patel. ¿Estás enfermo?", "Yes. I have a fever.", "Sí. Tengo fiebre."],
  "Do you have a cough or a sore throat?": ["Does your throat hurt?", "¿Te duele la garganta?", "Yes, it does.", "Sí, me duele."],
  "Since when do you feel like this?": ["Since when?", "¿Desde cuándo?", "Since yesterday.", "Desde ayer."],
  "Take one pill twice a day. Here's your prescription.": ["Take one pill two times a day.", "Tomá una pastilla dos veces por día.", "Okay. Thank you, doctor!", "Bueno. ¡Gracias, doctor!"],
  // Cap. 6 Bar
  "Welcome! What would you like to drink?": ["Hi! What do you want to drink?", "¡Hola! ¿Qué querés tomar?", "A soda, please.", "Una gaseosa, por favor."],
  "Are you here with friends?": ["Are you with friends?", "¿Estás con amigos?", "Yes! A table for four, please.", "¡Sí! Una mesa para cuatro, por favor."],
  "Your friends are asking who pays tonight. What do you say?": ["Who pays tonight?", "¿Quién paga esta noche?", "Me! Cheers!", "¡Yo! ¡Salud!"],
  "Here's the check. Anything else?": ["Here's the check.", "Acá está la cuenta.", "Thanks! Here's a tip.", "¡Gracias! Acá tenés una propina."],
  // Cap. 7 Taller
  "Your car needs help! Talk to Mike at the GARAGE and fill it up at the GAS STATION.": ["Your car is broken! Go to Mike at the GARAGE. Then go to the GAS STATION.", "¡Tu auto está roto! Andá con Mike al GARAGE. Después andá a la GAS STATION."],
  "How's your car now?": ["Is your car okay now?", "¿Tu auto está bien ahora?", "Yes! It's great.", "¡Sí! Está genial."],
  "Now, how do you get to City Hall from here?": ["Where is City Hall?", "¿Dónde está City Hall?", "Go straight and turn left.", "Seguí derecho y doblá a la izquierda."],
  // Cap. 8 Municipalidad
  "The mayor has a problem today. He lost his keys! Go talk to Mayor Brown. He's right over there.": ["The mayor has no keys! Go and talk to him.", "¡El alcalde no tiene sus llaves! Andá a hablar con él."],
  "Congratulations! The whole city is proud of you. Welcome home!": ["Congratulations! Welcome home!", "¡Felicitaciones! ¡Bienvenido a casa!"],
  "You did great! Thank you so much!": ["Very good! Thank you!", "¡Muy bien! ¡Gracias!"],
};
// frases con nombre adentro (la persona que te recibe en cada capítulo)
const SIMPLE_RE = [
  [/^Hi! I'm (.+)\. Welcome! Let me teach you some useful words first\.$/, (m) => [`Hi! I'm ${m[1]}. Let's learn some words!`, `¡Hola! Soy ${m[1]}. ¡Aprendamos unas palabras!`]],
  [/^Hi! I'm (.+)\. We'll meet later in your story!$/, (m) => [`Hi! I'm ${m[1]}. See you later!`, `¡Hola! Soy ${m[1]}. ¡Nos vemos más adelante!`]],
];
// presentaciones cortitas
const SHORT_INTRO = {
  lisa: ["Hi! I'm Lisa. I'm your neighbor.", "¡Hola! Soy Lisa. Soy tu vecina."], jake: ["Hi! I'm Jake. This is my dog, Buddy.", "¡Hola! Soy Jake. Este es mi perro, Buddy."],
  paula: ["Hello! I'm Paula. I love animals.", "¡Hola! Soy Paula. Amo los animales."], fire: ["Hi! I'm Sam. I'm a firefighter.", "¡Hola! Soy Sam. Soy bombero."],
  barista: ["Hi! I'm Sam. I make coffee.", "¡Hola! Soy Sam. Hago café."], cashier: ["Hi! I'm Kim. I work at the market.", "¡Hola! Soy Kim. Trabajo en el mercado."],
  vinny: ["Hey! I'm Vinny. I'm from New York.", "¡Ey! Soy Vinny. Soy de Nueva York."], wendy: ["Hi! I'm Wendy. Today it's cold!", "¡Hola! Soy Wendy. ¡Hoy hace frío!"],
  rita: ["Hello! I'm Rita. I write the news.", "¡Hola! Soy Rita. Escribo las noticias."], lee: ["Hello. I'm Mr. Lee. I'm old!", "Hola. Soy el señor Lee. ¡Soy grande!"],
  dana: ["Hi! I'm Dana. I bring packages.", "¡Hola! Soy Dana. Llevo paquetes."], taxi: ["Hey! I'm Tony. I drive a taxi.", "¡Ey! Soy Tony. Manejo un taxi."],
  tex: ["Howdy! I'm Tex. I'm from Texas.", "¡Hola! Soy Tex. Soy de Texas."], emma: ["Hi! I'm Emma. I'm a student.", "¡Hola! Soy Emma. Soy estudiante."],
  carlos: ["Hi! I'm Carlos. I'm from Mexico.", "¡Hola! Soy Carlos. Soy de México."], holly: ["Hi! I'm Holly. I love parties!", "¡Hola! Soy Holly. ¡Amo las fiestas!"],
  charlie: ["Hi! I'm Charlie. Here is my phone number.", "¡Hola! Soy Charlie. Este es mi número."], coach: ["Hi! I'm Coach Jordan. I love soccer.", "¡Hola! Soy el entrenador Jordan. Amo el fútbol."],
  coachv: ["Hey! I'm Coach Rocky. I love the gym.", "¡Ey! Soy el entrenador Rocky. Amo el gimnasio."], books: ["Hello! I'm Ben. I sell books.", "¡Hola! Soy Ben. Vendo libros."],
  pharma: ["Hello! I'm Dr. Gomez. I sell medicine.", "¡Hola! Soy la Dra. Gomez. Vendo remedios."], shop: ["Hi! I'm Mia. I sell clothes.", "¡Hola! Soy Mia. Vendo ropa."],
  gamer: ["Hi! I'm Gabby. I love games!", "¡Hola! Soy Gabby. ¡Amo los juegos!"], chef: ["Hi! I'm Marco. I'm a cook.", "¡Hola! Soy Marco. Soy cocinero."],
  agent: ["Hello! I'm Tina. I sell trips.", "¡Hola! Soy Tina. Vendo viajes."], mike: ["Hey! I'm Mike. I fix cars.", "¡Ey! Soy Mike. Arreglo autos."],
  rosa: ["Hi! I'm Rosa. I sell gas.", "¡Hola! Soy Rosa. Vendo nafta."], pumpjob: ["Hello! I'm Dave. I'm the boss here.", "¡Hola! Soy Dave. Soy el jefe acá."],
  tourist: ["Hi! I'm Kate. I'm lost!", "¡Hola! Soy Kate. ¡Estoy perdida!"], bus: ["Hello! I'm Betty. I drive the bus.", "¡Hola! Soy Betty. Manejo el colectivo."],
  grey: ["Hello. I'm Detective Grey.", "Hola. Soy el detective Grey."],
};
// cambia el texto según el modo (guarda el original para poder volver)
function adaptNode(node) {
  if (!node || typeof node.say !== "string") return;
  if (!node._orig) node._orig = { say: node.say, es: node.es };
  const key = node._orig.say, re = SIMPLE_RE.map(([r, f]) => { const m = key.match(r); return m && f(m); }).find(Boolean), s = SIMPLE[key] || re || (node === DLG?.npc?.nodes?.__meet && SHORT_INTRO[DLG.npc.id] && [...SHORT_INTRO[DLG.npc.id]]);
  const good = node.options?.find((o) => o.ok);
  if (good && !good._orig) good._orig = { en: good.en, es: good.es };
  if ((modeNow() === "cero" || juniorMode()) && s) {
    node.say = s[0]; node.es = s[1];
    if (good && s[2]) { good.en = s[2]; good.es = s[3]; }
  } else {
    node.say = node._orig.say; node.es = node._orig.es;
    if (good) { good.en = good._orig.en; good.es = good._orig.es; }
  }
}
const _showNodeModes = showNode;
showNode = function (id) {
  adaptNode(DLG?.npc?.nodes?.[id]);
  const r = _showNodeModes(id);
  // ---------- 2. qué español se ve en cada modo ----------
  const mode = modeNow(), box = $("dialog");
  if (juniorMode()) {
    box.querySelectorAll(".es").forEach((el) => el.classList.remove("blur"));
    return r;
  }
  const tap = (e) => { e.classList.add("blur"); e.title = "Tocá para ver la traducción"; e.onclick = (ev) => { ev.stopPropagation(); e.classList.remove("blur"); }; };
  // en modo cero, abajo de todo: cómo se dice normalmente
  const nd = DLG?.node, good = nd?.options?.find((o) => o.ok);
  if (mode === "cero" && nd?._orig && nd._orig.say !== nd.say) {
    const d = document.createElement("div"); d.className = "normal-say";
    const ans = good?._orig && good._orig.en !== good.en ? ` → “${good._orig.en}”` : "";
    d.innerHTML = `<button class="mini" title="Escuchar">🔊</button> <span><b>Normalmente se dice:</b> “${nd._orig.say}”${ans}</span>`;
    d.querySelector("button").onclick = () => say(nd._orig.say + (ans ? " … " + good._orig.en : ""), { rate: 0.85 });
    box.querySelector(".d-content")?.append(d);
  }
  if (mode === "poco") box.querySelectorAll(".es").forEach(tap);
  if (mode === "bien") box.querySelectorAll(".es").forEach((e) => e.remove());
  return r;
};

// ---------- 3. Repaso del día con tu cuaderno ----------
const dayKey = () => new Date().toISOString().slice(0, 10);
function dailyReview(force) {
  const ph = Object.entries(S.phrases || {}).filter(([en, es]) => en && es && en.length < 60);
  if (ph.length < 4) { if (force) toast("📖 Todavía tenés pocas frases en el cuaderno. ¡Hablá con la gente de la ciudad!", 3000); return; }
  if (!force && S.reviewDay === dayKey()) return;
  const mode = modeNow(), n = mode === "cero" ? 4 : 6;
  // primero las que más fallaste o hace más que no ves
  S.rv = S.rv || {};
  const pool = shuffle(ph).sort((a, b) => (S.rv[a[0]] || 0) - (S.rv[b[0]] || 0)).slice(0, n);
  const ens = [...new Set(ph.map((p) => p[0]))], ess = [...new Set(ph.map((p) => p[1]))];
  const items = pool.map(([en, es], k) => {
    S.rv[en] = (S.rv[en] || 0) + 1;
    if (mode === "cero") return k % 2 ? { q: `¿Cómo se dice “${es}”?`, a: en, wrong: shuffle(ens.filter((e) => e !== en)).slice(0, 2), mode: "pick" }
      : { q: en, qes: "¿Qué significa?", a: es, wrong: shuffle(ess.filter((e) => e !== es)).slice(0, 2), mode: "pick" };
    if (mode === "poco") return { q: `¿Cómo se dice “${es}”?`, a: en, wrong: shuffle(ens.filter((e) => e !== en)).slice(0, 2), mode: en.split(" ").length > 2 && k % 2 ? "order" : "pick" };
    return { q: `¿Cómo se dice “${es}”?`, a: en.replace(/[!?.]+$/, ""), aes: es, wrong: [], mode: en.split(" ").length > 2 && k % 2 ? "order" : "type" };
  });
  S.reviewDay = dayKey(); save();
  runQuiz("🔁 Repaso del día", items, (ok, tot) => { gainXP?.(ok * 3); return `<p>${ok === tot ? "¡Perfecto! 🌟 Mañana hay otro repaso." : "¡Bien! Repasar todos los días es el secreto 💪"}</p>`; });
}
addHudButton("btn-review", "🔁", "Repaso del día (frases de tu cuaderno)", () => !busy && dailyReview(true));
// al entrar al juego, si hoy no repasaste, te lo ofrece
const _startGameModes = startGame;
startGame = function (...a) {
  const r = _startGameModes(...a);
  if (S.tutDone && S.reviewDay !== dayKey() && Object.keys(S.phrases || {}).length >= 4)
    setTimeout(() => { if (!busy) toast("🔁 ¡Tenés un repaso del día! Tocá 🔁 arriba (2 minutos).", 5000); }, 3000);
  return r;
};
