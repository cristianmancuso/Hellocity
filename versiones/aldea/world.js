// =============== Mundo: la aldea, sus personajes y conversaciones ===============
// Arte: Vhaldor (Mancuso Digital Games). Los archivos están copiados en assets/vhaldor.
const TS = 80;              // tamaño de cada baldosa en pantalla (el arte se usa a escala 1)
const MW = 30, MH = 24;     // tamaño de la aldea en baldosas

// ---------- Suelo ----------
// g = pasto · d = camino de tierra · s = plaza de piedra · w = agua
function buildGround() {
  const g = Array.from({ length: MH }, () => Array(MW).fill("g"));
  const set = (x, y, c) => { if (x >= 0 && y >= 0 && x < MW && y < MH) g[y][x] = c; };
  for (let x = 1; x < MW - 1; x++) set(x, 12, "d");         // camino principal
  for (let y = 1; y < MH; y++) set(15, y, "d");              // camino norte-sur
  for (let x = 3; x < 28; x++) set(x, 20, "d");              // camino del sur
  for (let y = 8; y < 12; y++) { set(5, y, "d"); set(24, y, "d"); }
  for (let y = 13; y < 20; y++) set(3, y, "d");
  for (let y = 19; y < 20; y++) { set(5, y, "d"); set(24, y, "d"); }
  for (let y = 9; y <= 15; y++) for (let x = 12; x <= 18; x++) set(x, y, "s"); // plaza
  for (let y = 21; y <= 22; y++) for (let x = 8; x <= 12; x++) set(x, y, "w"); // estanque
  return g;
}

// ---------- Objetos del pueblo ----------
// x,y = baldosa donde apoya (centro abajo) · block = baldosas que ocupa [dx,dy] relativas
const PROPS = [
  { img: "casa_azul", x: 5, y: 7, block: [[-1, 0], [0, 0], [1, 0], [-1, -1], [0, -1], [1, -1]] },
  { img: "taberna", x: 24, y: 7, block: [[-2, 0], [-1, 0], [0, 0], [1, 0], [2, 0], [-2, -1], [-1, -1], [0, -1], [1, -1], [2, -1]], sign: "TAVERN" },
  { img: "casa_roja", x: 5, y: 18, block: [[-1, 0], [0, 0], [1, 0], [-1, -1], [0, -1], [1, -1]], sign: "BAKERY" },
  { img: "horno", x: 8, y: 18, block: [[0, 0]] },
  { img: "herreria", x: 24, y: 18, block: [[-1, 0], [0, 0], [1, 0], [-1, -1], [0, -1], [1, -1]], sign: "BLACKSMITH" },
  { img: "yunque", x: 21, y: 19, block: [[0, 0]] },
  { img: "fuente", x: 15, y: 12, block: [[-1, 0], [0, 0], [1, 0], [0, -1]] },
  { img: "pozo", x: 20, y: 4, block: [[0, 0]] },
  { img: "cerca_larga", x: 2, y: 9, block: [[0, 0], [1, 0], [-1, 0]] },
  { img: "cerca", x: 9, y: 4, block: [[0, 0], [1, 0], [-1, 0]] },
  { img: "barril", x: 27, y: 8, block: [[0, 0]] }, { img: "barril_chico", x: 21, y: 8, block: [[0, 0]] },
  { img: "cajon", x: 27, y: 9, block: [[0, 0]] }, { img: "cajon", x: 26, y: 19, block: [[0, 0]] },
  { img: "farol", x: 14, y: 8, block: [[0, 0]] }, { img: "farol", x: 19, y: 16, block: [[0, 0]] },
  { img: "farol_doble", x: 7, y: 13, block: [[0, 0]] }, { img: "farol", x: 22, y: 13, block: [[0, 0]] },
  { img: "estandarte", x: 14, y: 22, block: [[0, 0]] }, { img: "estandarte", x: 16, y: 22, block: [[0, 0]] },
  { img: "cartel", x: 16, y: 7, block: [[0, 0]] },
  { img: "carreta_deco", src: "carreta", x: 10, y: 9, block: [[0, 0]] },
  { img: "tronco", x: 12, y: 3, block: [[0, 0]] }, { img: "tocon", x: 3, y: 16, block: [[0, 0]] },
  { img: "roca", x: 13, y: 21, block: [[0, 0]] }, { img: "helecho", x: 7, y: 22, block: [[0, 0]] },
];
// árboles: borde del pueblo + algunos sueltos
(() => {
  const T = [];
  for (let x = 0; x < MW; x += 2) { if (x !== 14 && x !== 16) T.push([x, 0]); T.push([x + 1, MH - 1]); }
  for (let y = 2; y < MH - 1; y += 2) { if (y !== 12) { T.push([0, y]); T.push([MW - 1, y]); } }
  T.push([2, 3], [9, 7], [11, 6], [19, 2], [27, 3], [2, 22], [27, 15], [21, 22], [25, 22], [10, 16], [6, 15], [27, 12 - 1]);
  T.forEach(([x, y], i) => PROPS.push({ img: ["arbol", "pino", "arbol_grande", "arbol"][i % 4], x, y, block: [[0, 0]] }));
  [[8, 5], [3, 6], [12, 7], [18, 6], [28, 18], [19, 18], [11, 18], [3, 11], [26, 4], [22, 5]].forEach(([x, y], i) =>
    PROPS.push({ img: ["arbusto_flores", "arbusto_rojo", "arbusto_rosa", "arbusto"][i % 4], x, y, block: [[0, 0]] }));
})();

// ---------- Puestos del mercado ----------
const STALLS = [
  { x: 12, y: 10, item: "fish" }, { x: 18, y: 10, item: "ham" }, { x: 12, y: 14, item: "mushroom" },
  { x: 18, y: 14, item: "herbs" }, { x: 10, y: 13, item: "water" }, { x: 20, y: 11, item: "seeds" },
];
STALLS.forEach((s) => PROPS.push({ img: "puesto", x: s.x, y: s.y, block: [[0, 0]], stall: s }));

const ITEMS = {
  fish: { img: "pescado", say: "It's a fish.", es: "Es un pescado.", word: "fish", wes: "pescado" },
  ham: { img: "jamon", say: "It's ham.", es: "Es jamón.", word: "ham", wes: "jamón" },
  mushroom: { img: "seta_venenosa", say: "They're mushrooms.", es: "Son hongos.", word: "mushrooms", wes: "hongos" },
  herbs: { img: "hierba_curativa", say: "They're herbs.", es: "Son hierbas.", word: "herbs", wes: "hierbas" },
  water: { img: "agua", say: "It's water.", es: "Es agua.", word: "water", wes: "agua" },
  seeds: { img: "semillas", say: "They're seeds.", es: "Son semillas.", word: "seeds", wes: "semillas" },
  bread: { img: "pan", say: "It's bread.", es: "Es pan.", word: "bread", wes: "pan" },
  stew: { img: "estofado", say: "It's stew.", es: "Es guiso.", word: "stew", wes: "guiso" },
};
const SILLY = [
  { en: "It's my grandma.", es: "Es mi abuela.", reaction: "Your grandma is NOT for sale! 👵😂" },
  { en: "It's a dragon.", es: "Es un dragón.", reaction: "A DRAGON?! 🐉 ...No, look again, it's food!" },
  { en: "It's a sword.", es: "Es una espada.", reaction: "A sword? ⚔️ You can't cut bread with your eyes! Look again!" },
  { en: "It's a horse.", es: "Es un caballo.", reaction: "Neigh! 🐴 Ha ha, that is too small to be a horse!" },
];

// ---------- Personajes ----------
const silly = (en, es, reaction) => ({ en, es, reaction });
const NPCS = [
  {
    id: "mom", sprite: "sofia_sanadora", x: 6, y: 8, dir: "down", name: "Mamá", voice: { pitch: 1.25, rate: 0.85 },
    hasNew: (s) => !s.started || (s.paid && s.bread && !s.won),
    start: (s) => (!s.started ? "hi" : s.won ? "end" : s.paid && s.bread ? "win" : "wait"),
    nodes: {
      hi: { say: "Good morning, Tobias! Can you go to the market for me?", es: "¡Buen día, Tobías! ¿Podés ir al mercado por mí?",
        options: [{ en: "Of course, Mom!", es: "¡Claro, mamá!", ok: true, next: "list" },
          silly("I am a chicken. Cluck!", "Soy una gallina. ¡Coc!", "A chicken? 🐔 Ha ha, very funny! Now listen, please."),
          silly("Good night!", "¡Buenas noches!", "Good night?! It's morning! The sun is up! ☀️")] },
      list: { say: "We need fish, ham and mushrooms from the market. And bread from the baker.", es: "Necesitamos pescado, jamón y hongos del mercado. Y pan del panadero.",
        options: [{ en: "Okay! Fish, ham, mushrooms and bread.", es: "¡Bueno! Pescado, jamón, hongos y pan.", ok: true, next: "cart" },
          silly("We need a dragon.", "Necesitamos un dragón.", "A dragon?! 🐉 Where do we put a dragon? In the kitchen?!"),
          silly("I don't have legs.", "No tengo piernas.", "You don't have legs? 😳 I can see your legs! Ha ha!")] },
      cart: { say: "Take the cart. Here are twenty coins. Oh! The cart has a broken wheel. Go to the blacksmith!", es: "Llevá la carreta. Acá tenés veinte monedas. ¡Ah! La carreta tiene una rueda rota. ¡Andá al herrero!",
        options: [{ en: "Thanks, Mom! See you later!", es: "¡Gracias, mamá! ¡Nos vemos!", ok: true, do: (s) => { s.started = true; toast("🔨 La herrería (BLACKSMITH) está abajo a la derecha."); } },
          silly("I want a cake.", "Quiero una torta.", "Cake? 🍰 First, the shopping! Then we talk about cake.")] },
      wait: { say: "Do you have everything? Fish, ham, mushrooms and bread.", es: "¿Tenés todo? Pescado, jamón, hongos y pan.",
        options: [{ en: "Not yet, Mom!", es: "¡Todavía no, mamá!", ok: true }] },
      win: { say: "You bought everything! Thank you, Tobias! You are the best!", es: "¡Compraste todo! ¡Gracias, Tobías! ¡Sos lo más!",
        options: [{ en: "You're welcome, Mom!", es: "¡De nada, mamá!", ok: true, do: (s) => { s.won = true; celebrate(); } },
          silly("I ate the bread.", "Me comí el pan.", "WHAT?! 😱 ...Oh, you are joking. Ha ha!")] },
      end: { say: "Thank you again! Now let's cook dinner!", es: "¡Gracias de nuevo! ¡Ahora cocinemos la cena!", options: [{ en: "Yummy!", es: "¡Qué rico!", ok: true }] },
    },
  },
  {
    id: "smith", sprite: "gareth", x: 22, y: 19, dir: "down", name: "Herrero Gareth", voice: { pitch: 0.7, rate: 0.85 },
    hasNew: (s) => s.started && !s.fixed,
    start: (s) => (s.fixed ? "done" : "hi"),
    nodes: {
      hi: { say: "Hello, young man! How can I help you?", es: "¡Hola, joven! ¿En qué te puedo ayudar?",
        options: [{ en: "Can you fix my cart, please?", es: "¿Podés arreglar mi carreta, por favor?", ok: true, next: "what" },
          silly("Can you fix my face?", "¿Podés arreglar mi cara?", "Your face?! 😂 Your face is fine! I fix metal things!"),
          silly("Can you eat a sword?", "¿Podés comer una espada?", "Eat a sword?! ⚔️ No, no, no! Ouch!")] },
      what: { say: "Of course. What is broken?", es: "Claro. ¿Qué está roto?",
        options: [{ en: "The wheel is broken.", es: "La rueda está rota.", ok: true, next: "pay" },
          silly("My cat is broken.", "Mi gato está roto.", "Your cat?! 🐱 Cats don't break! Go to the healer!")] },
      pay: { say: "Done! The wheel is like new. That is five coins.", es: "¡Listo! La rueda está como nueva. Son cinco monedas.",
        options: [{ en: "Here you go. Thank you!", es: "Aquí tenés. ¡Gracias!", ok: true, do: (s) => { s.coins -= 5; s.fixed = true; toast("🛒 ¡La carreta anda! Acercate y tocá ESPACIO para subir."); } },
          silly("Five? I am five.", "¿Cinco? Tengo cinco (años).", "You are five?! 👶 You are very tall!")] },
      done: { say: "Your cart is strong now. Good luck!", es: "Tu carreta está fuerte ahora. ¡Suerte!", options: [{ en: "Thanks! Bye!", es: "¡Gracias! ¡Chau!", ok: true }] },
    },
  },
  {
    id: "tavern", sprite: "elric", x: 22, y: 8, dir: "down", name: "Tabernero Elric", voice: { pitch: 0.95, rate: 0.95 },
    hasNew: (s) => s.started && !s.ate,
    start: (s) => (s.ate ? "done" : "hi"),
    nodes: {
      hi: { say: "Welcome to the tavern! Are you hungry?", es: "¡Bienvenido a la taberna! ¿Tenés hambre?",
        options: [{ en: "Yes! A bowl of stew, please.", es: "¡Sí! Un plato de guiso, por favor.", ok: true, next: "drink" },
          silly("Yes! A bowl of rocks, please.", "¡Sí! Un plato de piedras, por favor.", "ROCKS?! 🪨 Your teeth will break!"),
          silly("No, I am a ghost.", "No, soy un fantasma.", "Boo! 👻 Ghosts don't eat stew... ha ha!")] },
      drink: { say: "And to drink? Water or juice?", es: "¿Y para tomar? ¿Agua o jugo?",
        options: [{ en: "Water, please.", es: "Agua, por favor.", ok: true, next: "pay" }, { en: "Juice, please.", es: "Jugo, por favor.", ok: true, next: "pay" },
          silly("Soap, please.", "Jabón, por favor.", "Soap?! 🧼 Bubbles in your belly! No, no!")] },
      pay: { say: "Here you are. That is three coins.", es: "Acá tenés. Son tres monedas.",
        options: [{ en: "Here you go. It's delicious!", es: "Aquí tenés. ¡Está delicioso!", ok: true, do: (s) => { s.coins -= 3; s.ate = true; } },
          silly("I have no mouth.", "No tengo boca.", "No mouth?! 😶 Then how are you talking?!")] },
      done: { say: "Come back for dinner!", es: "¡Volvé a cenar!", options: [{ en: "See you later!", es: "¡Hasta luego!", ok: true }] },
    },
  },
  {
    id: "baker", sprite: "ruben", x: 8, y: 19, dir: "down", name: "Panadero Rubén", voice: { pitch: 0.9, rate: 0.85 },
    hasNew: (s) => s.started && !s.bread,
    start: (s) => (s.bread ? "done" : "hi"),
    nodes: {
      hi: { say: "Good morning! The bread is hot! What would you like?", es: "¡Buen día! ¡El pan está caliente! ¿Qué te gustaría?",
        options: [{ en: "Some bread, please.", es: "Pan, por favor.", ok: true, next: "how" },
          silly("Some shoes, please.", "Zapatos, por favor.", "Shoes?! 👞 I make bread, not shoes!"),
          silly("A new house, please.", "Una casa nueva, por favor.", "A house?! 🏠 I only make bread houses... ha ha!")] },
      how: { say: "How many loaves?", es: "¿Cuántos panes?",
        options: [{ en: "Two, please.", es: "Dos, por favor.", ok: true, next: "pay" },
          silly("One hundred, please.", "Cien, por favor.", "ONE HUNDRED?! 😱 That's all my bread!")] },
      pay: { say: "Here you are. That is two coins.", es: "Acá tenés. Son dos monedas.",
        options: [{ en: "Here you go. Thank you!", es: "Aquí tenés. ¡Gracias!", ok: true, do: (s) => { s.coins -= 2; s.bread = true; } },
          silly("Two coins? No, two potatoes.", "¿Dos monedas? No, dos papas.", "Potatoes? 🥔 I need coins, not potatoes!")] },
      done: { say: "Enjoy your bread!", es: "¡Disfrutá tu pan!", options: [{ en: "Thanks! Bye!", es: "¡Gracias! ¡Chau!", ok: true }] },
    },
  },
  {
    id: "merchant", sprite: "mara_comerciante", x: 15, y: 14, dir: "down", name: "Comerciante Mara", voice: { pitch: 1.2, rate: 0.9 },
    hasNew: (s) => s.started && (!s.paid && (hasAll(s) || !s.metMerchant)),
    start: (s) => (s.paid ? "done" : hasAll(s) ? "hi" : "missing"),
    nodes: {
      missing: { say: "Welcome to the market! Look at the stalls and find what you need. Then come and pay.", es: "¡Bienvenido al mercado! Mirá los puestos y buscá lo que necesitás. Después vení a pagar.",
        options: [{ en: "Okay, thank you!", es: "¡Bueno, gracias!", ok: true, do: (s) => (s.metMerchant = true) },
          silly("I want to buy the fountain.", "Quiero comprar la fuente.", "The fountain?! ⛲ It's not for sale!")] },
      hi: { say: "Did you find everything?", es: "¿Encontraste todo?",
        options: [{ en: "Yes, thank you. How much is it?", es: "Sí, gracias. ¿Cuánto es?", ok: true, next: "pay" },
          silly("No, I lost my head.", "No, perdí mi cabeza.", "Your head is right there! 😂 On your neck!")] },
      pay: { say: "That is eight coins, please.", es: "Son ocho monedas, por favor.",
        options: [{ en: "Here you go.", es: "Aquí tenés.", ok: true, next: "bag", do: (s) => { s.coins -= 8; s.paid = true; } },
          silly("I have eighty cats.", "Tengo ochenta gatos.", "Eighty cats?! 🐱🐱🐱 Wow... but I need eight COINS.")] },
      bag: { say: "Here is your basket. Have a nice day!", es: "Acá está tu canasta. ¡Que tengas un lindo día!",
        options: [{ en: "Thank you! You too!", es: "¡Gracias! ¡Vos también!", ok: true }] },
      done: { say: "Thank you! Come back soon!", es: "¡Gracias! ¡Volvé pronto!", options: [{ en: "Bye!", es: "¡Chau!", ok: true }] },
    },
  },
  {
    id: "guard", sprite: "clase_guerrero", x: 15, y: 21, dir: "up", name: "Guardia", voice: { pitch: 0.8, rate: 0.9 },
    hasNew: (s) => !s.metGuard,
    start: () => "hi",
    nodes: {
      hi: { say: "Halt! This is the village gate. Where are you going?", es: "¡Alto! Esta es la puerta de la aldea. ¿A dónde vas?",
        options: [{ en: "I am going to the market.", es: "Voy al mercado.", ok: true, next: "ok", do: (s) => (s.metGuard = true) },
          silly("I am going to the moon.", "Voy a la luna.", "The moon?! 🌙 That's very far! Take a sandwich!"),
          silly("I am a banana.", "Soy una banana.", "A banana?! 🍌 Bananas can't talk! ...Can they?")] },
      ok: { say: "The market is in the plaza, near the fountain. Be careful!", es: "El mercado está en la plaza, cerca de la fuente. ¡Tené cuidado!",
        options: [{ en: "Thank you, sir!", es: "¡Gracias, señor!", ok: true }] },
    },
  },
  {
    id: "farmer", sprite: "kellan", x: 11, y: 20, dir: "up", name: "Granjero Kellan", voice: { pitch: 1.05, rate: 1 },
    hasNew: (s) => !s.metFarmer,
    start: () => "hi",
    nodes: {
      hi: { say: "Hi! It's a beautiful day, isn't it?", es: "¡Hola! Es un día hermoso, ¿no?",
        options: [{ en: "Yes, it is!", es: "¡Sí, lo es!", ok: true, next: "bye", do: (s) => (s.metFarmer = true) },
          silly("No, I am a fish.", "No, soy un pez.", "A fish?! 🐟 Then jump in the pond! Ha ha!"),
          silly("It's Tuesday.", "Es martes.", "Ha ha, yes... but I asked about the weather! ☀️")] },
      bye: { say: "I love the pond. The ducks are my friends. See you!", es: "Me encanta el estanque. Los patos son mis amigos. ¡Nos vemos!", options: [{ en: "See you!", es: "¡Nos vemos!", ok: true }] },
    },
  },
];
// una vecina que pasea por el camino
const WALKER = { id: "walker", sprite: "lys", x: 9, y: 12, dir: "right", name: "Lys", voice: { pitch: 1.3, rate: 1 }, route: [[9, 12], [13, 12]],
  hasNew: () => false, start: () => "hi",
  nodes: { hi: { say: "Hello! I'm Lys. Nice to meet you!", es: "¡Hola! Soy Lys. ¡Encantada!", options: [{ en: "Nice to meet you too!", es: "¡Encantado también!", ok: true }, silly("I am a tree.", "Soy un árbol.", "A tree? 🌳 Trees don't walk! Ha ha!")] } } };
NPCS.push(WALKER);

const hasAll = (s) => s.list.every((i) => s.cart.includes(i));
const QUESTS = [
  { text: "Hablá con mamá (frente a tu casa)", done: (s) => s.started },
  { text: "Arreglá la carreta en la herrería (BLACKSMITH)", done: (s) => s.fixed },
  { text: "Comé un guiso en la taberna (TAVERN)", done: (s) => s.ate },
  { text: "Comprá pan al panadero (BAKERY)", done: (s) => s.bread },
  { text: "Buscá pescado, jamón y hongos en los puestos", done: (s) => hasAll(s) },
  { text: "Pagale a la comerciante Mara", done: (s) => s.paid },
  { text: "Volvé con mamá", done: (s) => s.won },
];
