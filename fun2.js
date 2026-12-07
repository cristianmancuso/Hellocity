// =============== Diversión, segunda etapa ===============
// casa propia, edificios nuevos, estaciones, álbum, misterio y desafío de pronunciación
const MU = (b) => PB("muebles", b);
const FUN_NPCS2 = [];

// ---------- 5. Tu casa ----------
const h1 = BUILDINGS.find((b) => b.id === "h1");
h1.door = [10, 19]; h1.label = "MY HOUSE";
ROOMS.h1 = { name: "MY HOUSE", es: "mi casa", floor: "wood", wall: "#e8c9a0", door: "home",
  grid: ["XXXXXXXXXXXX", "X..........X", "X..........X", "X..........X", "X..........X", "X..........X", "X..........X", "XXXXXEXXXXXX"] };
const FURNITURE = [
  { id: "bed", en: "bed", es: "cama", price: 12, box: MU([757, 7, 816, 111]), x: 1, y: 1, w: 2, h: 3 },
  { id: "couch", en: "couch", es: "sillón", price: 10, box: MU([166, 14, 300, 93]), x: 4, y: 1, w: 3, h: 2 },
  { id: "tv", en: "TV", es: "tele", price: 15, box: MU([46, 434, 161, 511]), x: 4, y: 4, w: 3, h: 2 },
  { id: "table", en: "table", es: "mesa", price: 10, box: MU([26, 194, 167, 287]), x: 7, y: 4, w: 3, h: 2 },
  { id: "bookshelf", en: "bookshelf", es: "biblioteca (mueble)", price: 8, box: MU([356, 433, 422, 513]), x: 8, y: 1, w: 2, h: 2 },
  { id: "armchair", en: "armchair", es: "sillón individual", price: 6, box: MU([619, 17, 680, 89]), x: 7, y: 1, w: 1, h: 1 },
  { id: "plant", en: "plant", es: "planta", price: 3, box: MU([296, 439, 335, 503]), x: 10, y: 1, w: 1, h: 1 },
  { id: "lamp", en: "lamp", es: "lámpara", price: 4, box: MU([58, 592, 89, 656]), x: 3, y: 1, w: 1, h: 1 },
  { id: "rug", en: "rug", es: "alfombra", price: 5, box: MU([301, 659, 372, 703]), x: 4, y: 3, w: 2, h: 1, flat: true },
  { id: "wardrobe", en: "wardrobe", es: "ropero", price: 9, box: MU([731, 186, 796, 282]), x: 1, y: 5, w: 1, h: 2 },
];
const owns = (id) => !!S.home?.[id];
const _buildMaps = buildMaps;
buildMaps = function () {
  AB.trees = SEASON_TREES[season()];
  _buildMaps();
  const m = MAPS.h1; if (!m) return;
  const x = m.canvas.getContext("2d"); x.setTransform(2, 0, 0, 2, 0, 0);
  [...FURNITURE].sort((a, b) => (a.flat ? -1 : 0) - (b.flat ? -1 : 0) || a.y + a.h - (b.y + b.h)).forEach((f) => {
    if (!owns(f.id)) return;
    const bw = f.box[2] - f.box[0], bh = f.box[3] - f.box[1], s = Math.min((f.w * TS) / bw, ((f.h + 0.6) * TS) / bh);
    aiDraw(x, f.box, f.x * TS + (f.w * TS - bw * s) / 2, (f.y + f.h) * TS - bh * s, bw * s, bh * s);
    if (!f.flat) for (let j = 0; j < f.h; j++) for (let i = 0; i < f.w; i++) m.grid[f.y + j][f.x + i] = "K";
  });
};
const nina = { id: "nina", map: "h1", x: 9, y: 6, dir: "left", name: "Decorator Nina", look: XL("woman"), voice: { pitch: 1.2, rate: 0.95 }, hasNew: (s) => FURNITURE.some((f) => !s.home?.[f.id] && s.money >= f.price), nodes: {} };
nina.start = () => {
  const left = FURNITURE.filter((f) => !owns(f.id));
  if (!left.length) { nina.nodes = { full: { say: "Your house is beautiful now! I love it!", es: "¡Tu casa está hermosa! ¡Me encanta!", options: [ok("Thank you, Nina!", "¡Gracias, Nina!")] } }; return "full"; }
  const offer = shuffle(left).slice(0, 3);
  nina.nodes = {
    hi: { say: `Welcome home, Alex! Your house is a little empty. What would you like? I have a ${offer.map((f) => `${f.en} ($${f.price})`).join(", a ")}.`,
      es: `¡Bienvenido a casa, Alex! Tu casa está un poco vacía. ¿Qué te gustaría? Tengo ${offer.map((f) => `${f.es} ($${f.price})`).join(", ")}.`,
      options: [...offer.map((f) => ok(`I'd like the ${f.en}, please.`, `Quisiera ${f.es}, por favor.`, S.money >= f.price ? "buy_" + f.id : "broke")), ok("Nothing right now, thanks.", "Nada por ahora, gracias."),
        silly("I'd like a giraffe, please.", "Quisiera una jirafa, por favor.", "A giraffe?! 🦒 It's too tall for your house!")] },
    broke: { say: "Sorry, you don't have enough money. Work a little and come back!", es: "Perdón, no te alcanza la plata. ¡Trabajá un poco y volvé!", options: [ok("Okay, I'll come back later.", "Bueno, vuelvo más tarde.")] },
  };
  offer.forEach((f) => (nina.nodes["buy_" + f.id] = { say: `Great choice! The ${f.en} is ${f.price} dollars. Where do you want it?`, es: `¡Buena elección! ${f.es} sale ${f.price} dólares. ¿Dónde lo querés?`,
    options: [ok("Put it right there, please.", "Ponelo ahí, por favor.", null, () => {
      S.money -= f.price; S.home = { ...(S.home || {}), [f.id]: true }; buildMaps(); addWord(f.en);
      const n = Object.keys(S.home).length; toast(`🛋️ ¡Compraste <b>${f.en}</b> (${f.es})!`);
      if (n === 3) questDone("¡Ya tenés 3 muebles en tu casa!"); if (n === FURNITURE.length) questDone("¡Tu casa está completa! 🏠");
    }), silly("Put it on the roof.", "Ponelo en el techo.", "On the roof?! 🏠 No, no, no!")] }));
  return "hi";
};

// ---------- 6. Edificios nuevos ----------
const EB = (b) => PB("edificios", b);
AB.pharmacy = [EB([711, 219, 833, 360])]; AB.clothes = [EB([562, 223, 704, 360])]; AB.firehouse = [EB([779, 2, 978, 207])]; AB.bookstore = [EB([839, 218, 976, 360])];
BUILDINGS.push(
  { id: "pharmacy", x: 43, y: 24, w: 4, h: 5, label: "PHARMACY" }, { id: "clothes", x: 43, y: 31, w: 4, h: 5, label: "CLOTHES" },
  { id: "firehouse", x: 1, y: 5, w: 4, h: 5, label: "FIRE STATION" }, { id: "bookstore", x: 26, y: 13, w: 4, h: 5, label: "BOOKS" });
function topicNPC(o) {
  const n = { id: o.id, map: "city", x: o.x, y: o.y, dir: "down", name: o.name, look: XL(o.look), voice: o.voice, nodes: {},
    hasNew: (s) => (!o.gate || lessonDone(s, o.gate)) && !s["topic_" + o.id] };
  n.start = (s) => {
    const r = shuffle(o.rounds).slice(0, 3);
    n.nodes = { hi: { say: o.hi[0], es: o.hi[1], options: [ok("Sure!", "¡Claro!", "r0"), ok("Maybe later.", "Quizás después.")] },
      end: { say: o.end[0], es: o.end[1], options: [ok("Thank you!", "¡Gracias!", null, () => { if (!S["topic_" + o.id]) { S["topic_" + o.id] = true; S.money += 4; questDone(o.done); } })] } };
    r.forEach((q, i) => (n.nodes["r" + i] = { say: q[0], es: q[1], options: [ok(q[2], q[3], i < r.length - 1 ? "r" + (i + 1) : "end", () => addWord(q[4])), ...q[5].map(([en, es, re]) => silly(en, es, re))] }));
    return "hi";
  };
  return n;
}
const TOPICS = [
  { id: "pharma", name: "Dr. Gomez", look: "doctor", x: 44, y: 29, gate: "l3", voice: { pitch: 1.2, rate: 0.9 },
    hi: ["Hello! I'm the pharmacist. Do you want to practice talking about health?", "¡Hola! Soy la farmacéutica. ¿Querés practicar cómo hablar de salud?"],
    end: ["Great! Now you can explain how you feel. Stay healthy! Here are 4 dollars.", "¡Genial! Ya podés explicar cómo te sentís. ¡Cuidate! Tomá 4 dólares."], done: "¡Aprendiste a hablar de salud en la farmacia!",
    rounds: [["Your head hurts. What do you say?", "Te duele la cabeza. ¿Qué decís?", "I have a headache.", "Me duele la cabeza.", "headache", [["I have a head.", "Tengo una cabeza.", "Ha ha, yes, everybody has a head! 🙂"], ["My head is hungry.", "Mi cabeza tiene hambre.", "Hungry? 🍔 That's your stomach!"]]],
      ["Your stomach hurts. What do you say?", "Te duele la panza. ¿Qué decís?", "I have a stomachache.", "Me duele la panza.", "stomachache", [["I have a stomach phone.", "Tengo un teléfono de panza.", "A stomach phone?! 📱 No!"], ["I am a stomach.", "Soy una panza.", "You're a stomach? 😂 No!"]]],
      ["You're hot and tired. What do you say?", "Tenés calor y estás cansado. ¿Qué decís?", "I think I have a fever.", "Creo que tengo fiebre.", "fever", [["I think I have a fridge.", "Creo que tengo una heladera.", "A fridge? 🧊 That's cold, not hot!"], ["I have a party.", "Tengo una fiesta.", "A party?! 🎉 You need medicine, not a party!"]]],
      ["You're sneezing: Achoo! What do you have?", "Estornudás: ¡Achís! ¿Qué tenés?", "I have a cold.", "Estoy resfriado.", "cold", [["I have a cool.", "Tengo un fresco.", "A cool?! 😎 It's a COLD!"], ["I have a cat.", "Tengo un gato.", "Maybe you're allergic to your cat! 🐱 But it's a COLD."]]]] },
  { id: "shop", name: "Sales Clerk Mia", look: "girl", x: 44, y: 36, gate: "l3", voice: { pitch: 1.3, rate: 1 },
    hi: ["Hi! Welcome to the clothing store! Do you want to try some clothes?", "¡Hola! ¡Bienvenido a la tienda de ropa! ¿Querés probarte algo?"],
    end: ["You look great! Thanks for shopping with us. Here's a 4-dollar coupon!", "¡Te queda genial! Gracias por comprar acá. ¡Tomá un cupón de 4 dólares!"], done: "¡Aprendiste a comprar ropa en inglés!",
    rounds: [["Do you want to try on this jacket?", "¿Te querés probar esta campera?", "Yes! Can I try it on?", "¡Sí! ¿Me la puedo probar?", "jacket", [["Yes! Can I eat it?", "¡Sí! ¿Me la puedo comer?", "Eat a jacket?! 🧥😂"], ["No, I'm a jacket.", "No, soy una campera.", "Ha ha, very funny! 🧥"]]],
      ["What size are you?", "¿Qué talle sos?", "I'm a medium.", "Soy talle mediano.", "medium", [["I'm a banana.", "Soy una banana.", "Bananas don't wear clothes! 🍌"], ["I'm 25 years old.", "Tengo 25 años.", "I asked your SIZE, not your age! 😅"]]],
      ["These shoes are too small. What do you need?", "Estos zapatos te quedan chicos. ¿Qué necesitás?", "Do you have a bigger size?", "¿Tienen un talle más grande?", "shoes", [["Do you have a bigger dog?", "¿Tienen un perro más grande?", "A dog?! 🐶 This is a clothing store!"], ["Do you have smaller feet?", "¿Tienen pies más chicos?", "We don't sell feet! 🦶😂"]]],
      ["How much is this T-shirt? It's on sale!", "¿Cuánto sale esta remera? ¡Está en oferta!", "How much is it?", "¿Cuánto sale?", "T-shirt", [["How old is it?", "¿Cuántos años tiene?", "The T-shirt's age? 🤔 Ha ha!"], ["How many is it?", "¿Cuántos es?", "Hmm, we say HOW MUCH for prices! 💵"]]]] },
  { id: "fire", name: "Firefighter Sam", look: "worker", x: 2, y: 10, gate: "l2", voice: { pitch: 0.85, rate: 0.95 },
    hi: ["Hi! I'm a firefighter. Do you know what to do in an emergency?", "¡Hola! Soy bombero. ¿Sabés qué hacer en una emergencia?"],
    end: ["Excellent! You're ready for emergencies. Take these 4 dollars!", "¡Excelente! Estás listo para emergencias. ¡Tomá estos 4 dólares!"], done: "¡Aprendiste qué decir en una emergencia!",
    rounds: [["There's a fire! What number do you call in the USA?", "¡Hay un incendio! ¿A qué número llamás en EE.UU.?", "I call 911.", "Llamo al 911.", "emergency", [["I call 123.", "Llamo al 123.", "No! In the USA it's 9-1-1! 🚒"], ["I call my grandma.", "Llamo a mi abuela.", "Your grandma? 👵 Call 911 first!"]]],
      ["You call 911. What do you say?", "Llamás al 911. ¿Qué decís?", "There's a fire at my house!", "¡Hay un incendio en mi casa!", "fire", [["There's a pizza at my house!", "¡Hay una pizza en mi casa!", "A pizza is not an emergency! 🍕"], ["Hello, how are you?", "Hola, ¿cómo estás?", "No time for small talk! 🚨"]]],
      ["Someone is hurt. What do you need?", "Alguien está herido. ¿Qué necesitás?", "We need an ambulance!", "¡Necesitamos una ambulancia!", "ambulance", [["We need a taxi!", "¡Necesitamos un taxi!", "A taxi? 🚕 No, an AMBULANCE!"], ["We need ice cream!", "¡Necesitamos helado!", "Ice cream won't help! 🍦"]]],
      ["Where is the fire?", "¿Dónde es el incendio?", "It's on Main Street, next to the bank.", "Es en la calle Main, al lado del banco.", "street", [["It's very hot.", "Hace mucho calor.", "Yes, fires are hot! 🔥 But WHERE is it?"], ["It's Tuesday.", "Es martes.", "That's WHEN, not WHERE! 📅"]]]] },
  { id: "books", name: "Bookseller Ben", look: "nerd", x: 27, y: 18, gate: null, voice: { pitch: 1, rate: 0.95 },
    hi: ["Hi! Welcome to the bookstore. Do you like reading?", "¡Hola! Bienvenido a la librería. ¿Te gusta leer?"],
    end: ["You have great taste! Here's a 4-dollar gift card. Happy reading!", "¡Tenés buen gusto! Tomá una tarjeta de regalo de 4 dólares. ¡Feliz lectura!"], done: "¡Hablaste de libros en la librería!",
    rounds: [["What kind of books do you like?", "¿Qué tipo de libros te gustan?", "I like adventure books.", "Me gustan los libros de aventura.", "adventure", [["I like books with ketchup.", "Me gustan los libros con ketchup.", "Ketchup?! 📚🍅 Gross!"], ["I am a book.", "Soy un libro.", "You're a book? 📖 I can't read you!"]]],
      ["Who is your favorite author?", "¿Quién es tu autor favorito?", "My favorite author is J.K. Rowling.", "Mi autora favorita es J.K. Rowling.", "author", [["My favorite author is a sandwich.", "Mi autor favorito es un sándwich.", "A sandwich can't write! 🥪"], ["Yes, I do.", "Sí, me gusta.", "That's not an answer! 😅 WHO?"]]],
      ["Do you prefer books or movies?", "¿Preferís libros o películas?", "I prefer books. They're more interesting.", "Prefiero libros. Son más interesantes.", "movies", [["I prefer chairs.", "Prefiero sillas.", "Chairs?! 🪑 Ha ha!"], ["Yes.", "Sí.", "Yes... what? 🤔 Books or movies?"]]],
      ["How often do you read?", "¿Cada cuánto leés?", "I read every night before bed.", "Leo todas las noches antes de dormir.", "every night", [["I read every pizza.", "Leo cada pizza.", "You can't read a pizza! 🍕"], ["I read the stars.", "Leo las estrellas.", "Are you an astronaut? 🌟"]]]] },
];
TOPICS.forEach((o) => FUN_NPCS2.push(topicNPC(o)));

// ---------- 7. Estaciones y fiestas ----------
const PRP2 = (b) => PB("props", b);
const SEASON_TREES = {
  summer: [PRP2([14, 9, 142, 142]), PRP2([151, 9, 270, 140]), PRP2([14, 9, 142, 142])],
  spring: [PRP2([277, 6, 406, 140]), PRP2([14, 9, 142, 142]), PRP2([277, 6, 406, 140])],
  autumn: [PRP2([411, 6, 534, 139]), PRP2([151, 9, 270, 140]), PRP2([411, 6, 534, 139])],
  winter: [PRP2([541, 7, 661, 137]), PRP2([665, 4, 763, 137]), PRP2([541, 7, 661, 137])],
};
function season() { if (S.season) return S.season; const m = new Date().getMonth(); return m === 11 || m < 2 ? "winter" : m < 5 ? "spring" : m < 8 ? "summer" : "autumn"; }
const _tile = paintCityTileAI;
paintCityTileAI = function (ctx, ch, x, y) {
  _tile(ctx, ch, x, y);
  if (season() === "winter" && "gBDTnwF".includes(ch)) { ctx.fillStyle = "rgba(255,255,255,.75)"; for (let i = 0; i < 4; i++) ctx.fillRect(x * TS + rnd(x, y, 10 + i) * 15, y * TS + rnd(x, y, 20 + i) * 15, 1.5, 1.5); }
  if (season() === "autumn" && "g".includes(ch) && rnd(x, y, 30) < 0.35) { ctx.fillStyle = rnd(x, y, 31) < 0.5 ? "#d9772b" : "#c9452c"; ctx.fillRect(x * TS + rnd(x, y, 32) * 13, y * TS + rnd(x, y, 33) * 13, 2.5, 1.5); }
};
const HOLIDAYS = {
  winter: { name: "the holidays", q: "It's December! What do people say on December 25th?", qes: "¡Es diciembre! ¿Qué dice la gente el 25 de diciembre?", a: "Merry Christmas!", aes: "¡Feliz Navidad!", w: "Christmas",
    bad: [["Happy Halloween!", "¡Feliz Halloween!", "Halloween is in October! 🎃"], ["Happy birthday, December!", "¡Feliz cumpleaños, diciembre!", "Ha ha! Months don't have birthdays! 🎂"]] },
  autumn: { name: "Halloween and Thanksgiving", q: "In October, kids knock on doors in costumes. What do they say?", qes: "En octubre, los chicos tocan timbre disfrazados. ¿Qué dicen?", a: "Trick or treat!", aes: "¡Dulce o truco!", w: "Halloween",
    bad: [["Merry Christmas!", "¡Feliz Navidad!", "That's in December! 🎄"], ["Give me money!", "¡Dame plata!", "That's not very nice! 😅"]] },
  spring: { name: "spring", q: "In spring, people give chocolate eggs. What is this holiday?", qes: "En primavera, la gente regala huevos de chocolate. ¿Qué fiesta es?", a: "It's Easter!", aes: "¡Es Pascua!", w: "Easter",
    bad: [["It's Thanksgiving!", "¡Es Acción de Gracias!", "Thanksgiving is in November! 🦃"], ["It's breakfast!", "¡Es el desayuno!", "Ha ha, chocolate eggs for breakfast? 🍫"]] },
  summer: { name: "the Fourth of July", q: "On July 4th there are fireworks. What do Americans celebrate?", qes: "El 4 de julio hay fuegos artificiales. ¿Qué celebran los estadounidenses?", a: "Independence Day!", aes: "¡El Día de la Independencia!", w: "Independence Day",
    bad: [["Christmas!", "¡Navidad!", "In July? 🎄☀️ No!"], ["The fireworks' birthday!", "¡El cumpleaños de los fuegos artificiales!", "Ha ha, no! 🎆"]] },
};
const holly = { id: "holly", map: "city", x: 25, y: 21, dir: "down", name: "Holly", look: XL("teen"), voice: { pitch: 1.1, rate: 1 },
  hasNew: (s) => s.holiday !== season() + new Date().getFullYear(), nodes: {} };
holly.start = (s) => {
  const h = HOLIDAYS[season()], key = season() + new Date().getFullYear();
  holly.nodes = { hi: { say: `Hi! I love ${h.name}! ${h.q}`, es: `¡Hola! ¡Me encanta esta época! ${h.qes}`,
    options: [ok(h.a, h.aes, null, () => { addWord(h.w); if (s.holiday !== key) { s.holiday = key; s.money += 5; questDone(`¡Aprendiste una fiesta de EE.UU.: ${h.w}! +$5`); } }), ...h.bad.map(([en, es, re]) => silly(en, es, re))] } };
  return "hi";
};
FUN_NPCS2.push(holly);

// ---------- 8. Álbum de palabras ----------
const ALBUM = {
  "🍎 Comida": ["milk", "eggs", "apple", "banana", "orange", "cheese", "water", "juice", "bread", "carrot", "coffee", "latte", "tea", "hot chocolate", "fries", "hot dog", "pancakes", "cheeseburger", "milkshake", "salad"],
  "🏠 Casa": FURNITURE.map((f) => f.en),
  "🏙️ Ciudad": ["bank", "library", "supermarket", "coffee shop", "school", "taxi", "bus", "gas station", "package", "street"],
  "🩺 Salud y emergencias": ["headache", "stomachache", "fever", "cold", "emergency", "fire", "ambulance"],
  "👕 Ropa y libros": ["jacket", "medium", "shoes", "T-shirt", "adventure", "author", "movies", "every night"],
  "🎉 Fiestas y tiempo": ["Christmas", "Halloween", "Easter", "Independence Day", "o'clock", "half past", "quarter"],
};
const ALL_WORDS = Object.values(ALBUM).flat();
function addWord(w) {
  if (!ALL_WORDS.includes(w) || S.album?.[w]) return;
  S.album = { ...(S.album || {}), [w]: true }; toast(`📒 Palabra nueva en el álbum: <b>${w}</b>`, 2500);
  for (const [page, words] of Object.entries(ALBUM)) if (words.includes(w) && words.every((x) => S.album[x])) setTimeout(() => { S.money += 10; questDone(`¡Completaste la página ${page} del álbum! +$10`); }, 1200);
}
const _choose = choose;
choose = function (i) {
  const o = DLG?.opts?.[i];
  if (o?.ok) ALL_WORDS.forEach((w) => { if (new RegExp(`\\b${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(o.en)) addWord(w); });
  return _choose(i);
};
function openAlbum() {
  if (busy) return;
  const got = ALL_WORDS.filter((w) => S.album?.[w]).length;
  popup(`<h2>📒 ÁLBUM DE PALABRAS · ${got}/${ALL_WORDS.length}</h2><p class="small">Cada palabra que usás bien en una conversación se pega acá. ¡Completá una página y ganás $10!</p>
    <div class="album">${Object.entries(ALBUM).map(([p, ws]) => `<div class="a-page"><h3>${p} · ${ws.filter((w) => S.album?.[w]).length}/${ws.length}</h3><div class="a-words">${ws.map((w) => `<span class="${S.album?.[w] ? "got" : ""}">${S.album?.[w] ? w : "?"}</span>`).join("")}</div></div>`).join("")}</div>`);
}

// ---------- 9. Misterio: ¿quién se llevó el trofeo? ----------
const CLUES = {
  emma: ["Yes! Last night I saw a boy near City Hall. He had a RED jacket.", "¡Sí! Anoche vi a un chico cerca de la municipalidad. Tenía una campera ROJA."],
  lee: ["Hmm... I saw someone with a skateboard. He was very fast!", "Mmm... Vi a alguien con una patineta. ¡Iba muy rápido!"],
  carlos: ["I don't know his name, but he has brown hair and he's a teenager.", "No sé cómo se llama, pero tiene pelo castaño y es adolescente."],
};
const grey = { id: "grey", map: "city", x: 36, y: 6, dir: "down", name: "Detective Grey", look: XL("boss"), voice: { pitch: 0.7, rate: 0.9 },
  hasNew: (s) => lessonDone(s, "l2") && !s.mystSolved && (!s.myst || Object.keys(s.clues || {}).length === 3), nodes: {} };
grey.start = (s) => {
  const n = Object.keys(s.clues || {}).length;
  grey.nodes = {
    hi: { say: "Psst! I'm Detective Grey. The city's golden trophy is gone! Can you help me find who took it?", es: "¡Psst! Soy el detective Grey. ¡Desapareció el trofeo dorado de la ciudad! ¿Me ayudás a encontrar quién se lo llevó?",
      options: [ok("Of course! What should I do?", "¡Por supuesto! ¿Qué tengo que hacer?", "plan"), silly("Did you check under your hat?", "¿Te fijaste abajo de tu sombrero?", "Under my hat?! 🎩 ...No, it's not there."), ok("Sorry, I'm busy.", "Perdón, estoy ocupado.")] },
    plan: { say: "Ask Emma, Mr. Lee and Carlos. Ask them: Did you see anything strange?", es: "Preguntales a Emma, Mr. Lee y Carlos: ¿Viste algo raro?",
      options: [ok("Okay! I'll ask them.", "¡Bueno! Les voy a preguntar.", null, () => { S.myst = 1; S.clues = {}; toast("🔍 Preguntale a <b>Emma, Mr. Lee y Carlos</b> si vieron algo raro."); })] },
    wait: { say: `You have ${n} of 3 clues. Keep asking!`, es: `Tenés ${n} de 3 pistas. ¡Seguí preguntando!`, options: [ok("I'm on it!", "¡Estoy en eso!")] },
    solve: { say: "You have all the clues! So... who took the trophy?", es: "¡Tenés todas las pistas! Entonces... ¿quién se llevó el trofeo?",
      options: [ok("A teenage boy with brown hair, a red jacket and a skateboard!", "¡Un chico adolescente de pelo castaño, campera roja y patineta!", "won"),
        silly("An old woman with a green hat.", "Una señora mayor con sombrero verde.", "Hmm, that doesn't match the clues! 🔍 Read them again."),
        silly("A dog with a red skateboard.", "Un perro con patineta roja.", "A dog?! 🐶🛹 Ha ha, no. The clues say a BOY!")] },
    won: { say: "That's Tyler! He wanted to take a photo with it. He's bringing it back now. Great detective work!", es: "¡Es Tyler! Quería sacarse una foto con el trofeo. Ya lo está devolviendo. ¡Gran trabajo de detective!",
      options: [ok("Case closed!", "¡Caso cerrado!", null, () => { S.mystSolved = true; S.money += 15; questDone("🕵️ ¡Resolviste el misterio del trofeo! +$15"); })] },
    done: { say: "Thanks again, detective!", es: "¡Gracias de nuevo, detective!", options: [ok("Any time!", "¡Cuando quieras!")] },
  };
  return s.mystSolved ? "done" : !s.myst ? "hi" : n < 3 ? "wait" : "solve";
};
FUN_NPCS2.push(grey);
Object.entries(CLUES).forEach(([id, [en, es]]) => {
  const n = NPCS.find((x) => x.id === id); if (!n) return;
  const start = n.start;
  n.start = (s) => {
    if (s.myst === 1 && !s.mystSolved && !s.clues?.[id]) {
      n.nodes = { ...n.nodes, clue: { say: "Hi Alex! What's up?", es: "¡Hola Alex! ¿Qué onda?",
        options: [ok("Did you see anything strange last night?", "¿Viste algo raro anoche?", "clue2"), silly("Did you eat the trophy?", "¿Te comiste el trofeo?", "What?! 🏆😂 No!")] },
        clue2: { say: en, es, options: [ok("Thanks! That's a great clue.", "¡Gracias! Es una gran pista.", null, () => { S.clues = { ...S.clues, [id]: true }; const k = Object.keys(S.clues).length; toast(`🔍 Pista ${k}/3: ${es}`, 5000); if (k === 3) setTimeout(() => toast("🔍 ¡Tenés las 3 pistas! Volvé con el detective Grey."), 5200); })] } };
      return "clue";
    }
    return start(s);
  };
  const hn = n.hasNew; n.hasNew = (s) => hn(s) || (s.myst === 1 && !s.mystSolved && !s.clues?.[id]);
});

// ---------- 10. Desafío de pronunciación ----------
const PRON = [
  ["Thank you very much.", "Muchas gracias."], ["Can I have a coffee, please?", "¿Me das un café, por favor?"], ["Where is the bathroom?", "¿Dónde está el baño?"],
  ["Nice to meet you.", "Encantado de conocerte."], ["How much does it cost?", "¿Cuánto cuesta?"], ["I'm from Argentina.", "Soy de Argentina."],
  ["What time is it?", "¿Qué hora es?"], ["I would like a cheeseburger.", "Quisiera una hamburguesa con queso."], ["Have a nice weekend!", "¡Buen fin de semana!"],
  ["Excuse me, can you help me?", "Disculpá, ¿me podés ayudar?"], ["The weather is beautiful today.", "Hoy hace un día hermoso."], ["See you tomorrow!", "¡Nos vemos mañana!"],
];
const weekNo = () => Math.floor(Date.now() / (7 * 864e5));
const weekPhrases = () => { const w = weekNo(); return [0, 1, 2, 3, 4].map((i) => PRON[(w * 5 + i * 7) % PRON.length]); };
let PRN = null;
function openPron() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return popup("<h2>🎤 DESAFÍO DE PRONUNCIACIÓN</h2><p>Tu navegador no tiene reconocimiento de voz. Abrí el juego en <b>Chrome</b> o <b>Edge</b> para jugar este desafío.</p>");
  PRN = { i: 0, score: 0, list: weekPhrases() }; renderPron();
}
function renderPron(msg = "") {
  const [en, es] = PRN.list[PRN.i];
  popup(`<h2>🎤 DESAFÍO DE LA SEMANA · ${PRN.i + 1}/5</h2><p class="small">Mejor puntaje esta semana: ${S.pron?.week === weekNo() ? S.pron.best : 0}/5</p>
    <p class="d-say">“${en}”</p><p class="es">${es}</p><button id="pr-hear" class="mini">🔊 Escuchar</button> <button id="pr-mic">🎤 Decilo</button><p id="pr-msg">${msg}</p>`);
  $("pop-ok").textContent = "Salir"; $("pr-hear").onclick = () => say(en, { pitch: 1, rate: 0.85 });
  $("pr-mic").onclick = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition, r = new SR(); r.lang = "en-US"; r.maxAlternatives = 3;
    $("pr-msg").textContent = "🎙️ Escuchando..."; $("pr-mic").disabled = true;
    r.onresult = (e) => {
      const heard = [...e.results[0]].map((a) => a.transcript), best = Math.max(...heard.map((h) => similarity(h, en))), good = best >= 0.75;
      if (good) { PRN.score++; sfx.ok(); } else sfx.bad();
      const note = `${good ? "✅ ¡Muy bien!" : "❌ Casi..."} Escuché: “${heard[0]}”`;
      if (PRN.i < 4) { PRN.i++; renderPron(note); } else finishPron(note);
    };
    r.onerror = () => { $("pr-msg").textContent = "No te escuché. Probá de nuevo."; $("pr-mic").disabled = false; };
    r.start();
  };
}
function finishPron(note) {
  const w = weekNo(), prev = S.pron?.week === w ? S.pron.best : 0;
  S.pron = { week: w, best: Math.max(prev, PRN.score) };
  let reward = "";
  if (PRN.score >= 4 && !S.pronPaid?.[w]) { S.pronPaid = { ...(S.pronPaid || {}), [w]: true }; S.money += 10; reward = "<p class='big-note'>🏅 ¡Premio de la semana: +$10!</p>"; setTimeout(() => questDone("🎤 ¡Ganaste el desafío de pronunciación de la semana!"), 400); }
  popup(`<h2>🎤 RESULTADO</h2><p>${note}</p><p class="medal">${"⭐".repeat(PRN.score)}${"☆".repeat(5 - PRN.score)}</p><p>Dijiste bien <b>${PRN.score} de 5</b> frases.</p>${reward}<p class="small">Con 4 o más ganás el premio. Las frases cambian cada semana.</p>`);
  save(); hud();
}
const coach = { id: "coach", map: "city", x: 31, y: 21, dir: "down", name: "Coach Jordan", look: XL("strawhat"), voice: { pitch: 0.9, rate: 1 },
  hasNew: (s) => !s.pronPaid?.[weekNo()], nodes: {
    hi: { say: "Hey! Ready for this week's pronunciation challenge? Say 5 phrases out loud!", es: "¡Ey! ¿Listo para el desafío de pronunciación de la semana? ¡Decí 5 frases en voz alta!",
      options: [ok("Let's do it!", "¡Hagámoslo!", null, () => setTimeout(openPron, 300)), ok("Maybe later.", "Quizás después.")] } } };
coach.start = () => "hi";
FUN_NPCS2.push(coach);

NPCS.push(...FUN_NPCS2);
window.addEventListener("load", () => {
  const b = document.createElement("button"); b.id = "btn-album"; b.title = "B"; b.textContent = "📒 ÁLBUM"; b.onclick = openAlbum;
  document.querySelector(".hud-right").insertBefore(b, $("btn-subs"));
});
window.addEventListener("keydown", (e) => { if (e.code === "KeyB" && !busy && S.started) openAlbum(); });
if (MAPS.city) buildMaps(); // por si el juego ya había arrancado
