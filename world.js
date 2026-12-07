// =============== Mundo: la ciudad, interiores, personajes y conversaciones ===============
const CW = 56, CH = 44;

// ---------- Calles (de a 2 carriles) ----------
// [x1, x2, y1, y2] rectángulos de calle
const ROADS = [
  [14, 41, 10, 11], [14, 41, 32, 33], [14, 15, 10, 33], [40, 41, 10, 33],   // anillo de Downtown
  [0, 13, 21, 22], [6, 7, 2, 41],                                          // West
  [42, 55, 21, 22], [48, 49, 2, 41],                                       // East
  [14, 41, 7, 8], [27, 28, 7, 9],                                          // North
  [14, 41, 38, 39], [27, 28, 34, 37],                                      // South
];
// barreras: se abren al aprobar la lección
const GATES = [
  { tiles: [[13, 21], [13, 22]], lesson: "l2", name: "West (Residential)" },
  { tiles: [[42, 21], [42, 22]], lesson: "l3", name: "East (Shopping)" },
  { tiles: [[27, 34], [28, 34]], lesson: "l4", name: "South (Gas & Garage)" },
  { tiles: [[27, 9], [28, 9]], lesson: "l5", name: "North (City Hall)" },
];

const BUILDINGS = [
  { id: "school", x: 18, y: 13, w: 8, h: 6, wall: "#e8d8b0", roof: "#7a2840", trim: "#ffcd75", label: "SCHOOL", door: [21, 18], awning: null },
  { id: "bank", x: 30, y: 13, w: 6, h: 5, wall: "#d8dde4", roof: "#333c57", trim: "#94b0c2", label: "BANK" },
  { id: "library", x: 32, y: 24, w: 6, h: 6, wall: "#c9a27e", roof: "#5d3a1a", trim: "#ffcd75", label: "LIBRARY" },
  { id: "apts", x: 1, y: 12, w: 4, h: 8, wall: "#c97a5a", roof: "#5d3a1a", trim: "#ffcd75", label: "APTS" },
  { id: "h1", x: 9, y: 14, w: 4, h: 6, wall: "#a6d6c0", roof: "#257179", trim: "#38b764", label: "" },
  { id: "h2", x: 9, y: 25, w: 4, h: 5, wall: "#f0c0c0", roof: "#7a2840", trim: "#b13e53", label: "" },
  { id: "h3", x: 1, y: 25, w: 4, h: 5, wall: "#f2e0a0", roof: "#8b5a2b", trim: "#d4a03c", label: "" },
  { id: "coffee", x: 43, y: 13, w: 4, h: 7, wall: "#c9a27e", roof: "#4a2e1e", trim: "#ef7d57", label: "COFFEE", door: [44, 19], awning: "#257179" },
  { id: "super", x: 50, y: 11, w: 6, h: 9, wall: "#dfe6ee", roof: "#3b5dc9", trim: "#41a6f6", label: "MARKET", door: [52, 19], awning: "#38b764", glassDoor: true, glass: "#73c2f7" },
  { id: "diner", x: 51, y: 25, w: 5, h: 5, wall: "#f4f4f4", roof: "#b13e53", trim: "#41a6f6", label: "DINER", awning: "#b13e53" },
  { id: "garage", x: 31, y: 41, w: 6, h: 3, wall: "#94b0c2", roof: "#566c86", trim: "#ffcd75", label: "GARAGE" },
  { id: "cityhall", x: 30, y: 0, w: 8, h: 6, wall: "#e8e2d4", roof: "#4a6fa5", trim: "#ffcd75", label: "CITY HALL" },
];
const GAS = { x: 16, y: 40, w: 7, h: 3 };

function buildCity() {
  const g = Array.from({ length: CH }, () => Array(CW).fill("g"));
  const road = Array.from({ length: CH }, () => Array(CW).fill(false));
  ROADS.forEach(([x1, x2, y1, y2]) => { for (let y = y1; y <= y2; y++) for (let x = x1; x <= x2; x++) road[y][x] = true; });
  const R = (x, y) => x >= 0 && y >= 0 && x < CW && y < CH && road[y][x];
  // tipo de calle: horizontal (h = carril de arriba con línea), vertical (v) o cruce (x)
  const H = ROADS.filter((r) => r[1] - r[0] > r[3] - r[2]), V = ROADS.filter((r) => !(r[1] - r[0] > r[3] - r[2]));
  const nearH = (x, y) => H.find((r) => y >= r[2] && y <= r[3] && x >= r[0] - 2 && x <= r[1] + 2);
  const nearV = (x, y) => V.find((r) => x >= r[0] && x <= r[1] && y >= r[2] - 2 && y <= r[3] + 2);
  const kind = Array.from({ length: CH }, () => Array(CW).fill(null));
  for (let y = 0; y < CH; y++) for (let x = 0; x < CW; x++) {
    if (!R(x, y)) continue;
    const h = nearH(x, y), v = nearV(x, y);
    if (h && v) { g[y][x] = "x"; kind[y][x] = "x"; }
    else if (h) { g[y][x] = y === h[2] ? "h" : "r"; kind[y][x] = "h"; }
    else { g[y][x] = x === v[0] ? "v" : "r"; kind[y][x] = "v"; }
  }
  // sendas peatonales junto a los cruces
  for (let y = 0; y < CH; y++) for (let x = 0; x < CW; x++) {
    if (kind[y][x] === "h" && (kind[y][x - 1] === "x" || kind[y][x + 1] === "x")) g[y][x] = "z";
    if (kind[y][x] === "v" && (kind[y - 1]?.[x] === "x" || kind[y + 1]?.[x] === "x")) g[y][x] = "Z";
  }
  // veredas
  for (let y = 0; y < CH; y++) for (let x = 0; x < CW; x++) {
    if (R(x, y)) continue;
    let near = false;
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) if (R(x + i, y + j)) near = true;
    if (near) g[y][x] = (x * 7 + y * 3) % 11 === 0 ? "L" : "s";
  }
  // cercos entre barrios (con las barreras en las calles)
  const fence = (x, y) => { if (!R(x, y)) g[y][x] = "F"; };
  for (let y = 0; y < CH; y++) { fence(13, y); fence(42, y); }
  for (let x = 13; x <= 42; x++) { fence(x, 9); fence(x, 34); }
  GATES.forEach((gt) => gt.tiles.forEach(([x, y]) => (g[y][x] = "Y")));
  // edificios
  BUILDINGS.forEach((b) => { for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) g[y][x] = "B"; if (b.door) g[b.door[1]][b.door[0]] = "D"; });
  // estación de servicio
  for (let y = 40; y <= 43; y++) for (let x = 16; x <= 24; x++) g[y][x] = "c";
  g[42][18] = "p"; g[42][21] = "p";
  // parque de Downtown con fuente y lago
  for (let y = 26; y <= 28; y++) for (let x = 20; x <= 24; x++) g[y][x] = "w";
  g[22][19] = "n"; g[22][26] = "n"; g[29][27] = "n";
  // parada de colectivo (North) y banco
  g[6][19] = "n"; g[6][21] = "S";
  // árboles y flores
  const trees = [[17, 21], [28, 21], [18, 29], [27, 25], [26, 29], [37, 14], [38, 20], [17, 25],
    [1, 2], [3, 4], [10, 3], [12, 8], [1, 33], [3, 35], [2, 40], [4, 42], [10, 36], [11, 41], [9, 33],
    [44, 3], [53, 4], [46, 8], [54, 35], [45, 38], [52, 41], [44, 30],
    [16, 1], [18, 3], [22, 1], [24, 4], [39, 2], [40, 5], [16, 36], [36, 36], [39, 42], [25, 43], [12, 0], [0, 10]];
  trees.forEach(([x, y]) => g[y]?.[x] === "g" && (g[y][x] = "T"));
  for (let y = 0; y < CH; y++) for (let x = 0; x < CW; x++) if (g[y][x] === "g" && rnd(x, y, 99) < 0.08) g[y][x] = "f";
  return g;
}

// ---------- Interiores ----------
const ROOMS = {
  school: { name: "SCHOOL", es: "escuela", floor: "wood", wall: "#9fc3e0", door: "school",
    grid: ["XXXXXXXXXXXXXX", "XXXCCCCCCCCXXX", "XP..........PX", "X....KKK.....X", "X............X", "X.t.t.t.t.t..X", "X............X", "X.t.t.t.t.t..X", "X............X", "XXXXXXEXXXXXXX"] },
  coffee: { name: "COFFEE SHOP", es: "cafetería", floor: "wood", wall: "#4a6a5a", door: "coffee", cups: true,
    grid: ["XXXXXXXXXXXX", "Xmm......PPX", "XKKKKKKK...X", "X..........X", "X.t..t..t..X", "X..........X", "XP........PX", "XXXXXEXXXXXX"] },
  super: { name: "SUPERMARKET", es: "supermercado", floor: "tile", wall: "#9fc3e0", door: "super",
    grid: ["XXXXXXXXXXXXXXXX", "XHHHHHHHHHHHHHHX", "X..............X", "X.HHHHH..HHHHH.X", "X..............X",
      "X.HHHHH..HHHHH.X", "X..............X", "X..........KqK.X", "X..............X", "XXXXXXXEXXXXXXXX"] },
};
function itemAt(room, x, y) {
  if (room !== "super") return null;
  if (y === 1) return ["milk", "water", "juice"][x % 3];
  if (y === 3) return x < 8 ? ["apple", "banana", "orange"][x % 3] : ["cheese", "egg"][x % 2];
  if (y === 5) return x < 8 ? ["bread", "carrot"][x % 2] : ["juice", "water", "milk"][x % 3];
  return null;
}
const ITEMS = {
  milk: { say: "It's milk.", es: "Es leche.", word: "milk", wes: "leche" },
  egg: { say: "They're eggs.", es: "Son huevos.", word: "eggs", wes: "huevos" },
  apple: { say: "It's an apple.", es: "Es una manzana.", word: "apples", wes: "manzanas" },
  banana: { say: "It's a banana.", es: "Es una banana.", word: "banana", wes: "banana" },
  orange: { say: "It's an orange.", es: "Es una naranja.", word: "orange", wes: "naranja" },
  cheese: { say: "It's cheese.", es: "Es queso.", word: "cheese", wes: "queso" },
  water: { say: "It's water.", es: "Es agua.", word: "water", wes: "agua" },
  juice: { say: "It's juice.", es: "Es jugo.", word: "juice", wes: "jugo" },
  bread: { say: "It's bread.", es: "Es pan.", word: "bread", wes: "pan" },
  carrot: { say: "It's a carrot.", es: "Es una zanahoria.", word: "carrot", wes: "zanahoria" },
};
const SILLY = [
  { en: "It's my grandma.", es: "Es mi abuela.", reaction: "Your grandma is NOT on a shelf! 👵😂" },
  { en: "It's a dinosaur.", es: "Es un dinosaurio.", reaction: "ROAAAR! 🦖 ...No, it's not a dinosaur." },
  { en: "It's a cell phone.", es: "Es un celular.", reaction: "Ring ring! 📱 Hello? ...Nobody answers. It's not a phone!" },
  { en: "It's a car.", es: "Es un auto.", reaction: "Vroom vroom! 🚗 That's way too small to be a car!" },
];

// ---------- Personajes ----------
const LOOK = {
  teacher: { hair: "#7a2840", shirt: "#7a3e9d", pants: "#333c57", long: true, skin: "#d9a066" },
  emma: { hair: "#ffcd75", shirt: "#ef7d57", pants: "#3b5dc9", long: true },
  carlos: { hair: "#1a1c2c", shirt: "#38b764", pants: "#333c57", skin: "#a0683a" },
  lee: { hair: "#94b0c2", shirt: "#f4f4f4", pants: "#566c86", skin: "#f2d0a0" },
  lisa: { hair: "#b13e53", shirt: "#41a6f6", pants: "#1a1c2c", long: true },
  jake: { hair: "#5d3a1a", shirt: "#ffcd75", pants: "#3b5dc9", hat: "#3b5dc9" },
  barista: { hair: "#1a1c2c", shirt: "#257179", pants: "#1a1c2c", hat: "#257179" },
  cashier: { hair: "#ffcd75", shirt: "#b13e53", pants: "#333c57", long: true, skin: "#8b5a2b" },
  mike: { hair: "#5d3a1a", shirt: "#3b5dc9", pants: "#3b5dc9", hat: "#b13e53" },
  rosa: { hair: "#1a1c2c", shirt: "#ef7d57", pants: "#333c57", long: true, skin: "#c88a4a" },
  tourist: { hair: "#ffcd75", shirt: "#ff6b97", pants: "#ffcd75", hat: "#f4f4f4" },
  mayor: { hair: "#f4f4f4", shirt: "#1a1c2c", pants: "#1a1c2c" },
};
const silly = (en, es, reaction) => ({ en, es, reaction });
const ok = (en, es, next, fn) => ({ en, es, ok: true, next, do: fn });
const xpQuest = (s, msg) => { s.questReward = (s.questReward || 0) + 1; questDone(msg); };

const NPCS = [
  // ---------- Escuela ----------
  {
    id: "teacher", map: "school", x: 6, y: 2, dir: "down", name: "Ms. Johnson", look: LOOK.teacher, voice: { pitch: 1.2, rate: 0.85 },
    hasNew: (s) => !!nextLesson(s) || (!s.lessons?.l1),
    start: (s) => (!s.lessons?.l1 ? "welcome" : nextLesson(s) ? "ready" : allLessons(s) ? "graduate" : "busy"),
    nodes: {
      welcome: { say: "Hi there! Welcome to the Language School! I'm Ms. Johnson, your English teacher.", es: "¡Hola! ¡Bienvenido a la Escuela de Idiomas! Soy la señora Johnson, tu profesora de inglés.",
        options: [ok("Hi, Ms. Johnson!", "¡Hola, señora Johnson!", "welcome2"), silly("Hi, Mr. Banana!", "¡Hola, señor Banana!", "Mr. BANANA?! 🍌 Ha ha! It's MS. Johnson!")] },
      welcome2: { say: "This city is the best place to learn English. Every lesson opens a new part of the city. Ready for your first lesson?", es: "Esta ciudad es el mejor lugar para aprender inglés. Cada lección abre una parte nueva de la ciudad. ¿Listo para tu primera lección?",
        options: [ok("Yes, I'm ready!", "¡Sí, estoy listo!", null, () => openLesson("l1")), silly("No, I'm a potato.", "No, soy una papa.", "A potato can't learn English! 🥔 ...Or can it? Ha ha!")] },
      ready: { say: "Great job out there! Are you ready for your next lesson?", es: "¡Muy bien ahí afuera! ¿Estás listo para tu próxima lección?",
        options: [ok("Yes, let's go!", "¡Sí, vamos!", null, (s) => openLesson(nextLesson(s).id)), ok("Not yet, see you later!", "Todavía no, ¡nos vemos!")] },
      busy: { say: "Go practice in the city! Check your missions, then come back for the next lesson.", es: "¡Andá a practicar a la ciudad! Mirá tus misiones y después volvé para la próxima lección.",
        options: [ok("Okay, see you later!", "¡Bueno, nos vemos!")] },
      graduate: { say: "You finished all the lessons! The mayor wants to give you your diploma at City Hall!", es: "¡Terminaste todas las lecciones! ¡El alcalde quiere darte tu diploma en la municipalidad!",
        options: [ok("Awesome! Thank you!", "¡Genial! ¡Gracias!")] },
    },
  },
  // ---------- Downtown: practicar saludos ----------
  ...[["emma", "Emma", 20, 20, "Hey! How's it going?", "¡Ey! ¿Cómo va?", "Good, thanks! And you?", "¡Bien, gracias! ¿Y vos?", "I'm great! I'm Emma. What's your name?", "¡Re bien! Soy Emma. ¿Cómo te llamás?"],
    ["carlos", "Carlos", 29, 20, "Good morning! Are you new in town?", "¡Buen día! ¿Sos nuevo en la ciudad?", "Yes! Hi, I'm Alex.", "¡Sí! Hola, soy Alex.", "Welcome! My name is Carlos. Nice to meet you!", "¡Bienvenido! Me llamo Carlos. ¡Encantado!"],
    ["lee", "Mr. Lee", 36, 19, "Hello, young man. How are you today?", "Hola, joven. ¿Cómo estás hoy?", "I'm fine, thank you. And you?", "Bien, gracias. ¿Y usted?", "Very well, thank you! What's your name?", "¡Muy bien, gracias! ¿Cómo te llamás?"]]
    .map(([id, name, x, y, s1, e1, a1, ae1, s2, e2]) => ({
      id, map: "city", x, y, dir: "down", name, look: LOOK[id], voice: { pitch: id === "lee" ? 0.75 : id === "emma" ? 1.3 : 0.95, rate: 0.95 },
      hasNew: (s) => s.lessons?.l1 && !s["greet_" + id], start: (s) => (s["greet_" + id] ? "again" : "hi"),
      nodes: {
        hi: { say: s1, es: e1, options: [ok(a1, ae1, "two"), silly("Good night!", "¡Buenas noches! (despedida)", "Good night? 😴 It's daytime! Are you going to sleep?"), silly("I'm a refrigerator.", "Soy una heladera.", "A refrigerator?! 🧊 You look like a person to me!")] },
        two: { say: s2, es: e2, options: [ok(id === "carlos" ? "Nice to meet you, too!" : "I'm Alex. Nice to meet you!", id === "carlos" ? "¡Encantado también!" : "Soy Alex. ¡Encantado!", null, (s) => { s["greet_" + id] = true; s.greeted = (s.greeted || 0) + 1; if (s.greeted === 3) questDone("¡Saludaste a 3 personas! Volvé a la escuela."); }),
          silly("My name is Monday.", "Me llamo Lunes.", "Monday?! 📅 Ha ha, that's a day, not a name!")] },
        again: { say: "Hey again! See you around!", es: "¡Hola de nuevo! ¡Nos vemos!", options: [ok("See you later!", "¡Nos vemos!")] },
      },
    })),
  // ---------- West: residencial ----------
  {
    id: "lisa", map: "city", x: 10, y: 20, dir: "down", name: "Lisa", look: LOOK.lisa, voice: { pitch: 1.25, rate: 0.95 },
    hasNew: (s) => s.lessons?.l2 && !s.lisa, start: (s) => (s.lisa ? "done" : "hi"),
    nodes: {
      hi: { say: "Hi! I'm Lisa, your new neighbor. Are you a student?", es: "¡Hola! Soy Lisa, tu nueva vecina. ¿Sos estudiante?",
        options: [ok("Yes, I am. I'm a student at the Language School.", "Sí, lo soy. Soy estudiante en la Escuela de Idiomas.", "q2"), silly("Yes, I is.", "Sí, yo es. (incorrecto)", "Hmm... “I is”? 🤔 Remember: I AM!"), silly("No, I'm a cat.", "No, soy un gato.", "Meow? 🐱 You're a very big cat!")] },
      q2: { say: "Cool! Is Ms. Johnson your teacher?", es: "¡Qué bueno! ¿La señora Johnson es tu profesora?",
        options: [ok("Yes, she is. She's really nice!", "Sí, lo es. ¡Es muy buena onda!", "q3"), silly("Yes, he are.", "Sí, él son. (incorrecto)", "“He are”? 😅 It's SHE IS. Ms. Johnson is a woman!"), silly("No, she's a pizza.", "No, ella es una pizza.", "A pizza?! 🍕 Ha ha, that's crazy!")] },
      q3: { say: "Are you hungry? My brother and I are at the diner later.", es: "¿Tenés hambre? Mi hermano y yo vamos a estar en el diner más tarde.",
        options: [ok("No, I'm not hungry right now. Thanks!", "No, ahora no tengo hambre. ¡Gracias!", "q4"), ok("Yes, I am! Sounds great!", "¡Sí! ¡Suena genial!", "q4"), silly("We is hungry.", "Nosotros es hambre. (incorrecto)", "“We is”? 🙈 Remember: WE ARE!")] },
      q4: { say: "Oh, by the way, my neighbor Jake is sad. His dog is lost! He's on the corner.", es: "Ah, por cierto, mi vecino Jake está triste. ¡Su perro está perdido! Está en la esquina.",
        options: [ok("Oh no! I'll help him.", "¡Ay no! Lo voy a ayudar.", null, (s) => { s.lisa = true; questDone("¡Conociste a Lisa!"); })] },
      done: { say: "Hey neighbor! Have a great day!", es: "¡Hola vecino! ¡Que tengas un gran día!", options: [ok("You too!", "¡Vos también!")] },
    },
  },
  {
    id: "jake", map: "city", x: 3, y: 23, dir: "down", name: "Jake", look: LOOK.jake, voice: { pitch: 1.6, rate: 1 },
    hasNew: (s) => s.lessons?.l2 && !s.dogBack && (!s.askedDog || s.dogFollow),
    start: (s) => (s.dogBack ? "happy" : s.dogFollow ? "found" : s.askedDog ? "wait" : "sad"),
    nodes: {
      sad: { say: "My dog Buddy is lost! He's small and brown. Are you a detective?", es: "¡Mi perro Buddy está perdido! Es chiquito y marrón. ¿Sos detective?",
        options: [ok("No, I'm not. But I can help you!", "No, no soy. ¡Pero te puedo ayudar!", "sad2"), silly("Yes, I'm a dinosaur detective.", "Sí, soy un detective dinosaurio.", "A DINOSAUR detective?! 🦖🔍 That's so cool... but please help me!"), silly("Dogs are blue.", "Los perros son azules.", "Blue?! 🟦 No! Buddy is BROWN!")] },
      sad2: { say: "Thank you! I think he's in the park, in the south of the neighborhood.", es: "¡Gracias! Creo que está en el parque, en el sur del barrio.",
        options: [ok("Okay, I'll find him!", "¡Bueno, lo voy a encontrar!", null, (s) => (s.askedDog = true))] },
      wait: { say: "Is Buddy in the park? Please find him!", es: "¿Buddy está en el parque? ¡Por favor encontralo!", options: [ok("I'm on it!", "¡Estoy en eso!")] },
      found: { say: "BUDDY! You found him! Is he okay?", es: "¡BUDDY! ¡Lo encontraste! ¿Está bien?",
        options: [ok("Yes, he is. He's happy!", "Sí, está bien. ¡Está feliz!", "reward", (s) => { s.dogFollow = false; s.dogBack = true; s.money += 5; questDone("¡Encontraste a Buddy! +$5"); }),
          silly("No, he's a cat now.", "No, ahora es un gato.", "WHAT?! 😱 ...Oh, you're joking! Ha ha!")] },
      reward: { say: "You're the best! Here's five dollars from my piggy bank!", es: "¡Sos lo más! ¡Tomá cinco dólares de mi alcancía!", options: [ok("Thanks, Jake!", "¡Gracias, Jake!")] },
      happy: { say: "Buddy and I are so happy!", es: "¡Buddy y yo estamos muy felices!", options: [ok("Awesome!", "¡Genial!")] },
    },
  },
  {
    id: "dog", map: "city", x: 2, y: 38, dir: "down", name: "Buddy", dogSprite: true, voice: { pitch: 2, rate: 1.2 },
    hasNew: (s) => s.askedDog && !s.dogFollow && !s.dogBack,
    start: (s) => (s.dogBack || s.dogFollow ? "follow" : s.askedDog ? "scared" : "woof"),
    nodes: {
      woof: { say: "Woof! Woof!", es: "¡Guau! ¡Guau!", options: [ok("Hey, buddy!", "¡Ey, amiguito!")] },
      scared: { say: "Woof... (Buddy looks scared)", es: "Guau... (Buddy parece asustado)",
        options: [ok("Come here, Buddy! Good boy!", "¡Vení, Buddy! ¡Buen perro!", null, (s) => (s.dogFollow = true)),
          silly("Go away!", "¡Andate!", "Buddy runs in a circle and sits down again. 🌀🐕"), silly("Sit down, please.", "Sentate, por favor.", "Buddy is already sitting! 🐕 You need him to COME!")] },
      follow: { say: "Woof! (Buddy wags his tail)", es: "¡Guau! (Buddy mueve la cola)", options: [ok("Good boy!", "¡Buen perro!")] },
    },
  },
  // ---------- East: compras ----------
  {
    id: "barista", map: "coffee", x: 4, y: 1, dir: "down", name: "Barista Sam", look: LOOK.barista, voice: { pitch: 0.95, rate: 1 },
    hasNew: (s) => !s.coffee, start: (s) => (s.coffee ? "done" : "hi"),
    nodes: {
      hi: { say: "Hi! What can I get for you?", es: "¡Hola! ¿Qué te sirvo?",
        options: [ok("Can I get a coffee, please?", "¿Me das un café, por favor?", "size"), silly("Can I get a horse, please?", "¿Me das un caballo, por favor?", "A HORSE?! 🐴 This is a coffee shop!"), silly("Coffee! Now!", "¡Café! ¡Ya!", "Whoa, whoa! 😬 Say “please”, my friend!")] },
      size: { say: "Sure! Small, medium or large?", es: "¡Claro! ¿Chico, mediano o grande?",
        options: [ok("Medium, please.", "Mediano, por favor.", "milk"), ok("Large, please.", "Grande, por favor.", "milk"), silly("Purple, please.", "Violeta, por favor.", "Purple coffee? 💜 We don't have that size!")] },
      milk: { say: "Do you want milk in it?", es: "¿Lo querés con leche?",
        options: [ok("Yes, please.", "Sí, por favor.", "name"), ok("No, thanks.", "No, gracias.", "name"), silly("Yes, and some shoes.", "Sí, y unos zapatos.", "Shoes?! 👟☕ That's... a very strange coffee.")] },
      name: { say: "Can I get a name for the order?", es: "¿Me das un nombre para el pedido?",
        options: [ok("Sure, it's Alex.", "Claro, es Alex.", "pay"), silly("My name is Coffee.", "Me llamo Café.", "Your name is Coffee?! ☕ Ha ha! Okay, Coffee!")] },
      pay: { say: "Alright, that's three dollars.", es: "Bueno, son tres dólares.",
        options: [ok("Here you go.", "Aquí tenés.", "bye", (s) => { s.money -= 3; s.coffee = true; questDone("¡Pediste tu café en inglés!"); }), silly("I'm three.", "Tengo tres (años).", "You're three years old?! 👶 You're really tall!")] },
      bye: { say: "Thanks! Your coffee will be ready in a minute. Have a nice day!", es: "¡Gracias! Tu café va a estar listo en un minuto. ¡Que tengas un lindo día!", options: [ok("Thanks, you too!", "¡Gracias, vos también!")] },
      done: { say: "Hey Alex! How's the coffee?", es: "¡Ey Alex! ¿Qué tal el café?", options: [ok("It's really good, thanks!", "¡Está muy rico, gracias!")] },
    },
  },
  {
    id: "cashier", map: "super", x: 12, y: 6, dir: "down", name: "Cashier Kim", look: LOOK.cashier, voice: { pitch: 1.2, rate: 0.95 },
    hasNew: (s) => hasAll(s) && !s.paid, start: (s) => (s.paid ? "done" : hasAll(s) ? "hi" : "missing"),
    nodes: {
      missing: { say: "Hi! Your shopping list says milk, eggs and apples. Find them on the shelves, then come back to pay!", es: "¡Hola! Tu lista dice leche, huevos y manzanas. ¡Buscalos en los estantes y después volvé a pagar!",
        options: [ok("Okay, thanks!", "¡Bueno, gracias!")] },
      hi: { say: "Hi! Did you find everything okay?", es: "¡Hola! ¿Encontraste todo bien?",
        options: [ok("Yes, thanks. How much is it?", "Sí, gracias. ¿Cuánto es?", "pay"), silly("No, I lost my head.", "No, perdí mi cabeza.", "Your head is right there! 😂 On your neck!")] },
      pay: { say: "That's nine dollars. Paper or plastic?", es: "Son nueve dólares. ¿Bolsa de papel o de plástico?",
        options: [ok("Paper, please. Here you go.", "Papel, por favor. Aquí tenés.", "bye", (s) => { s.money -= 9; s.paid = true; questDone("¡Compraste todo en el súper!"); }),
          ok("Plastic, please. Here you go.", "Plástico, por favor. Aquí tenés.", "bye", (s) => { s.money -= 9; s.paid = true; questDone("¡Compraste todo en el súper!"); }),
          silly("Chocolate, please.", "Chocolate, por favor.", "Chocolate bags?! 🍫 I wish! Paper or plastic?")] },
      bye: { say: "Here you go. Have a nice day!", es: "Acá tenés. ¡Que tengas un lindo día!", options: [ok("Thanks, you too!", "¡Gracias, vos también!")] },
      done: { say: "Thanks for shopping with us!", es: "¡Gracias por comprar con nosotros!", options: [ok("Bye!", "¡Chau!")] },
    },
  },
  // ---------- South: taller y nafta ----------
  {
    id: "mike", map: "city", x: 33, y: 40, dir: "down", name: "Mechanic Mike", look: LOOK.mike, voice: { pitch: 0.8, rate: 0.95 },
    hasNew: (s) => s.lessons?.l4 && !s.mike, start: (s) => (s.mike ? "done" : "hi"),
    nodes: {
      hi: { say: "Hey there! I'm fixing your car. Can you help me count? How many tires are there?", es: "¡Hola! Estoy arreglando tu auto. ¿Me ayudás a contar? ¿Cuántas ruedas hay?", pics: ["tire", 4],
        options: [ok("There are four tires.", "Hay cuatro ruedas.", "q2"), silly("There is four tire.", "Hay cuatro rueda. (incorrecto)", "Hmm... 🤔 Four is MANY: THERE ARE four TIRES!"), silly("There are ten tires.", "Hay diez ruedas.", "Ten tires?! 🚗 That's a monster truck! Count again!")] },
      q2: { say: "Great! And how many keys are there?", es: "¡Genial! ¿Y cuántas llaves hay?", pics: ["key", 2],
        options: [ok("There are two keys.", "Hay dos llaves.", "q3"), silly("There are seven keys.", "Hay siete llaves.", "Seven?! 🔑 Look again, my friend!"), silly("There is a pizza.", "Hay una pizza.", "Pizza? 🍕 I wish! Count the keys!")] },
      q3: { say: "Is there a dog in the garage?", es: "¿Hay un perro en el taller?", pics: ["tire", 1],
        options: [ok("No, there isn't.", "No, no hay.", "keys"), silly("Yes, there are.", "Sí, hay (varios).", "Where?! 👀 I only see a tire! And it's ONE thing: “there is”."), silly("No, I'm not.", "No, no soy.", "Ha ha, I didn't ask about you! 😄 Is THERE a dog?")] },
      keys: { say: "Perfect! Your car is ready. Here are the keys! And here's ten dollars for your help.", es: "¡Perfecto! Tu auto está listo. ¡Acá están las llaves! Y tomá diez dólares por tu ayuda.",
        options: [ok("Thank you so much!", "¡Muchísimas gracias!", null, (s) => { s.mike = true; s.money += 10; questDone("🚗 ¡Tenés auto! Está en la calle, frente a la estación de servicio. +$10"); })] },
      done: { say: "Drive safe! Don't forget to get gas.", es: "¡Manejá con cuidado! No te olvides de cargar nafta.", options: [ok("I won't. Thanks!", "No me voy a olvidar. ¡Gracias!")] },
    },
  },
  {
    id: "rosa", map: "city", x: 20, y: 37, dir: "down", name: "Rosa", look: LOOK.rosa, voice: { pitch: 1.15, rate: 0.95 },
    hasNew: (s) => s.mike && !s.gas, start: (s) => (s.gas ? "done" : !s.mike ? "nocar" : "hi"),
    nodes: {
      nocar: { say: "Hi! Do you have a car? Mike is fixing one at the garage.", es: "¡Hola! ¿Tenés auto? Mike está arreglando uno en el taller.", options: [ok("Okay, thanks!", "¡Bueno, gracias!")] },
      hi: { say: "Hi! Do you need gas?", es: "¡Hola! ¿Necesitás nafta?",
        options: [ok("Yes, please. Fill it up!", "Sí, por favor. ¡Llenalo!", "how"), silly("No, my car drinks orange juice.", "No, mi auto toma jugo de naranja.", "Orange juice?! 🍊🚗 Cars don't drink juice!")] },
      how: { say: "How many gallons? There are ten gallons in the tank.", es: "¿Cuántos galones? Entran diez galones en el tanque.",
        options: [ok("Ten gallons, please.", "Diez galones, por favor.", "pay"), silly("One hundred gallons, please.", "Cien galones, por favor.", "One HUNDRED?! ⛽ Your car will explode! Ha ha!")] },
      pay: { say: "That's fifteen dollars.", es: "Son quince dólares.",
        options: [ok("Here you go. Thanks!", "Aquí tenés. ¡Gracias!", null, (s) => { s.money -= 15; s.gas = true; s.fuel = FUEL_MAX; questDone("⛽ ¡Tanque lleno!"); }), silly("Fifteen? I'm fifteen!", "¿Quince? ¡Tengo quince!", "Ha ha, then you're too young to drive! 😅 Just kidding!")] },
      done: { say: "Drive safe!", es: "¡Manejá con cuidado!", options: [ok("Thanks!", "¡Gracias!")] },
    },
  },
  // ---------- North: City Hall ----------
  {
    id: "tourist", map: "city", x: 24, y: 6, dir: "down", name: "Tourist Kate", look: LOOK.tourist, voice: { pitch: 1.3, rate: 0.95 },
    hasNew: (s) => s.lessons?.l5 && !s.tourist, start: (s) => (s.tourist ? "done" : "hi"),
    nodes: {
      hi: { say: "Excuse me! I'm lost. Where is the coffee shop?", es: "¡Disculpá! Estoy perdida. ¿Dónde está la cafetería?",
        options: [ok("It's in the east, next to the supermarket.", "Está en el este, al lado del supermercado.", "q2"), silly("It's in my pocket.", "Está en mi bolsillo.", "In your POCKET?! 😂 That's a tiny coffee shop!"), silly("It's in the north, behind the moon.", "Está en el norte, detrás de la luna.", "Behind the moon?! 🌙 I don't have a rocket!")] },
      q2: { say: "Thanks! And where is the school?", es: "¡Gracias! ¿Y dónde está la escuela?",
        options: [ok("It's downtown, next to the bank.", "Está en el centro, al lado del banco.", "q3"), silly("It's under the water.", "Está debajo del agua.", "Under the water?! 🐟 Students with fish? Ha ha!")] },
      q3: { say: "Great! Is the park in front of the school?", es: "¡Genial! ¿El parque está delante de la escuela?",
        options: [ok("Yes, it is. Go straight and you'll see it.", "Sí. Andá derecho y lo vas a ver.", "bye", (s) => { s.tourist = true; questDone("¡Ayudaste a una turista!"); }), silly("No, the park is a banana.", "No, el parque es una banana.", "🍌 ...I'm even MORE lost now! Ha ha!")] },
      bye: { say: "Thank you so much! You're awesome!", es: "¡Muchas gracias! ¡Sos genial!", options: [ok("No problem! Have fun!", "¡De nada! ¡Que te diviertas!")] },
      done: { say: "Thanks again for your help!", es: "¡Gracias de nuevo por tu ayuda!", options: [ok("Anytime!", "¡Cuando quieras!")] },
    },
  },
  {
    id: "mayor", map: "city", x: 33, y: 6, dir: "down", name: "Mayor Brown", look: LOOK.mayor, voice: { pitch: 0.75, rate: 0.85 },
    hasNew: (s) => s.lessons?.l5 && (!s.askedKeys || (s.keysFound && !s.keysBack) || (s.keysBack && s.tourist && !s.diploma)),
    start: (s) => (s.diploma ? "end" : s.keysBack ? (s.tourist ? "diploma" : "tourist") : s.keysFound ? "found" : s.askedKeys ? "wait" : "hi"),
    nodes: {
      hi: { say: "Oh, hello! I'm Mayor Brown. I have a problem: I lost my keys!", es: "¡Ah, hola! Soy el alcalde Brown. Tengo un problema: ¡perdí mis llaves!",
        options: [ok("Oh no! Where are they?", "¡Ay no! ¿Dónde están?", "hint"), silly("I ate them.", "Me las comí.", "You ATE my keys?! 😱🔑 ...Please tell me you're joking!")] },
      hint: { say: "I think they're at the bus stop, behind the bench. The bus stop is west of here.", es: "Creo que están en la parada del colectivo, detrás del banco (asiento). La parada está al oeste de acá.",
        options: [ok("Okay! Behind the bench at the bus stop.", "¡Bueno! Detrás del banco en la parada.", null, (s) => (s.askedKeys = true)), silly("Okay! Inside the fountain.", "¡Bueno! Adentro de la fuente.", "No, no! 🙉 BEHIND the BENCH! At the bus stop!")] },
      wait: { say: "Did you find my keys? They're behind the bench at the bus stop.", es: "¿Encontraste mis llaves? Están detrás del banco en la parada.", options: [ok("Not yet!", "¡Todavía no!")] },
      found: { say: "My keys! Where were they?", es: "¡Mis llaves! ¿Dónde estaban?",
        options: [ok("They were behind the bench.", "Estaban detrás del banco.", "thanks", (s) => { s.keysBack = true; questDone("🔑 ¡Le devolviste las llaves al alcalde!"); }), silly("They were in a dragon's mouth.", "Estaban en la boca de un dragón.", "A DRAGON?! 🐉 ...In this city?! Ha ha!")] },
      thanks: { say: "Thank you! Hey, can you help that tourist over there too? She looks lost.", es: "¡Gracias! Oye, ¿podés ayudar también a esa turista? Parece perdida.", options: [ok("Sure!", "¡Claro!")] },
      tourist: { say: "Please help the tourist. She's next to the bus stop.", es: "Por favor ayudá a la turista. Está al lado de la parada.", options: [ok("Okay!", "¡Bueno!")] },
      diploma: { say: "You helped everyone in our city, and your English is great! This is your diploma. Congratulations!", es: "Ayudaste a todos en nuestra ciudad, ¡y tu inglés es genial! Este es tu diploma. ¡Felicitaciones!",
        options: [ok("Thank you, Mayor Brown! I'm so happy!", "¡Gracias, alcalde Brown! ¡Estoy muy feliz!", null, (s) => { s.diploma = true; celebrate(); setTimeout(showDiploma, 1800); })] },
      end: { say: "Our city is proud of you!", es: "¡Nuestra ciudad está orgullosa de vos!", options: [ok("Thank you!", "¡Gracias!")] },
    },
  },
];

const FUEL_MAX = 40;
const hasAll = (s) => s.list.every((i) => s.cart.includes(i));

// lecciones: cuál sigue y qué hay que hacer antes
const LESSON_REQ = {
  l1: () => true,
  l2: (s) => (s.greeted || 0) >= 3,
  l3: (s) => s.lisa && s.dogBack,
  l4: (s) => s.coffee && s.paid,
  l5: (s) => s.mike && s.gas,
};
const nextLesson = (s) => LESSONS.find((l) => !lessonDone(s, l.id) && LESSON_REQ[l.id](s));
const allLessons = (s) => LESSONS.every((l) => lessonDone(s, l.id));

const QUESTS = [
  { text: "Lección 1 en la SCHOOL: saludos", done: (s) => lessonDone(s, "l1") },
  { text: "Saludá a 3 personas en Downtown (Emma, Carlos, Mr. Lee)", done: (s) => (s.greeted || 0) >= 3 },
  { text: "Lección 2: el verbo TO BE", done: (s) => lessonDone(s, "l2") },
  { text: "West: conocé a tu vecina Lisa", done: (s) => s.lisa },
  { text: "West: encontrá a Buddy, el perro de Jake", done: (s) => s.dogBack },
  { text: "Lección 3: pedir y comprar", done: (s) => lessonDone(s, "l3") },
  { text: "East: pedí un café en el COFFEE shop", done: (s) => s.coffee },
  { text: "East: comprá leche, huevos y manzanas en el MARKET", done: (s) => s.paid },
  { text: "Lección 4: there is / there are y números", done: (s) => lessonDone(s, "l4") },
  { text: "South: ayudá a Mike en el GARAGE", done: (s) => s.mike },
  { text: "South: cargá nafta en la GAS STATION", done: (s) => s.gas },
  { text: "Lección 5: direcciones", done: (s) => lessonDone(s, "l5") },
  { text: "North: encontrá las llaves del alcalde", done: (s) => s.keysBack },
  { text: "North: ayudá a la turista perdida", done: (s) => s.tourist },
  { text: "Recibí tu diploma del alcalde en CITY HALL", done: (s) => s.diploma },
];
