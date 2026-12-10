// =============== Situaciones del día: después del diploma, la ciudad te genera situaciones nuevas para seguir aprendiendo ===============
// Cada molde se arma distinto cada vez (lugar, persona, cosas, precios, problema).
// Nivel 1 = frases claras · Nivel 2 = como hablan los nativos (rápido, contracciones, expresiones) · Nivel 3 = sin opciones: escribís vos la respuesta.

// ---------- azar con semilla (la misma situación se ve igual todo el día) ----------
function rngOf(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const pickR = (r, a) => a[Math.floor(r() * a.length)];

// ---------- datos para combinar ----------
const SX_NAMES = ["Jordan", "Taylor", "Morgan", "Casey", "Riley", "Jamie", "Avery", "Quinn", "Drew", "Sky", "Robin", "Alexis"];
const SX_FOODS = [["a cheeseburger", "una hamburguesa con queso", 9], ["a chicken salad", "una ensalada de pollo", 8], ["a turkey sandwich", "un sándwich de pavo", 7], ["pancakes", "panqueques", 6], ["a slice of pizza", "una porción de pizza", 4], ["a hot dog", "un pancho", 5]];
const SX_DRINKS = [["an iced coffee", "un café helado", 4], ["a lemonade", "una limonada", 3], ["a hot chocolate", "un chocolate caliente", 4], ["an orange juice", "un jugo de naranja", 3], ["a green tea", "un té verde", 3]];
const SX_LOST = [["my wallet", "mi billetera", "wallet"], ["my phone", "mi teléfono", "phone"], ["my keys", "mis llaves", "keys"], ["my backpack", "mi mochila", "backpack"], ["my umbrella", "mi paraguas", "umbrella"]];
const SX_PLACES = [["the bank", "el banco", "next to the school", "al lado de la escuela"], ["the library", "la biblioteca", "in the south, near the park", "en el sur, cerca del parque"], ["the coffee shop", "la cafetería", "in the east, next to the market", "en el este, al lado del mercado"], ["City Hall", "la municipalidad", "in the north", "en el norte"], ["the diner", "el diner", "in the east, near the clinic", "en el este, cerca de la clínica"]];
const SX_DAYS = [["Saturday", "el sábado"], ["Sunday", "el domingo"], ["Friday night", "el viernes a la noche"], ["tomorrow", "mañana"]];
const SX_PLANS = [["go to the movies", "ir al cine"], ["play soccer", "jugar al fútbol"], ["have a barbecue", "hacer un asado"], ["go to the beach", "ir a la playa"], ["visit the museum", "visitar el museo"]];
const SX_SYMPT = [["a headache", "dolor de cabeza", "Take this with water, twice a day.", "Tomá esto con agua, dos veces por día."], ["a cold", "un resfrío", "Drink a lot of water and rest.", "Tomá mucha agua y descansá."], ["a stomachache", "dolor de panza", "Eat light food today, like rice.", "Comé liviano hoy, como arroz."], ["a sore throat", "dolor de garganta", "Drink tea with honey.", "Tomá té con miel."]];
const SX_CLOTHES = [["this jacket", "esta campera", "medium"], ["these jeans", "estos jeans", "32"], ["this T-shirt", "esta remera", "small"], ["these sneakers", "estas zapatillas", "9"]];

// ---------- moldes ----------
// ronda: { say, es, nat?, good: [en, es, ...alternativas en], bad: [[en, es, reacción], ...] }
const SIT_TPL = [
  { id: "order", icon: "🍔", title: "Pedir comida", place: "diner", who: "Server", make: (r) => {
    const f = pickR(r, SX_FOODS), d = pickR(r, SX_DRINKS), tot = f[2] + d[2];
    return [
      { say: "Hi! Are you ready to order?", nat: "Hey there! You guys ready to order?", es: "¡Hola! ¿Están listos para pedir?", good: [`Yes. Can I get ${f[0]}, please?`, `Sí. ¿Me das ${f[1]}, por favor?`, `${f[0]}, please`], bad: [[`Yes. I'm ${f[0]}.`, `Sí. Soy ${f[1]}.`, "You ARE a sandwich? 😄"], ["No, I'm ready.", "No, estoy listo.", "Hmm, no or yes? 🤔"]] },
      { say: "Sure. Anything to drink?", nat: "You got it. Anything to drink?", es: "Claro. ¿Algo para tomar?", good: [`${d[0][0].toUpperCase() + d[0].slice(1)}, please.`, `${d[1][0].toUpperCase() + d[1].slice(1)}, por favor.`, `${d[0]} please`], bad: [["Yes, I drink.", "Sí, tomo.", "Okay… but WHAT do you want? 😅"], ["Thank you, goodbye!", "¡Gracias, chau!", "Wait, you're leaving?"]] },
      { say: `Here you go. That's ${tot} dollars.`, nat: `Alright, here ya go. That'll be ${tot} bucks.`, es: `Acá tenés. Son ${tot} dólares.`, good: ["Here you go. Keep the change!", "Acá tenés. ¡Quedate con el vuelto!", "here you go"], bad: [[`That's ${tot} dollars? No.`, `¿Son ${tot} dólares? No.`, "Hmm… you have to pay! 😬"], ["I'm sorry, I'm a dollar.", "Perdón, soy un dólar.", "Ha ha, no!"]] },
    ]; } },
  { id: "wrong", icon: "🙋", title: "Se equivocaron con tu pedido", place: "coffee", who: "Barista", make: (r) => {
    const [a, b] = [pickR(r, SX_DRINKS), pickR(r, SX_DRINKS.slice().reverse())];
    return [
      { say: `Here's your ${b[0].replace(/^an? /, "")}!`, nat: `One ${b[0].replace(/^an? /, "")}, comin' right up!`, es: `¡Acá está tu ${b[1].replace(/^una? /, "")}!`, good: [`Sorry, I ordered ${a[0]}.`, `Perdón, yo pedí ${a[1]}.`, `i ordered ${a[0]}`], bad: [["Thank you, it's perfect!", "¡Gracias, es perfecto!", "Oh… but is it what you ordered? 🤔"], [`I'm ${a[0]}.`, `Soy ${a[1]}.`, "You're a drink? 😄"]] },
      { say: "Oh no, I'm so sorry! I'll make a new one.", nat: "Oh shoot, my bad! Lemme make you a new one.", es: "¡Ay no, perdón! Te hago uno nuevo.", good: ["No problem, thanks!", "¡No hay problema, gracias!", "no worries"], bad: [["You're a bad person!", "¡Sos una mala persona!", "That's not very nice… 😕"], ["I make a new one.", "Hago uno nuevo.", "No, no, I make it! 😄"]] },
      { say: "Here you go. It's on the house!", nat: "There ya go. It's on the house!", es: "Acá tenés. ¡Invita la casa! (es gratis)", good: ["Wow, thank you so much!", "¡Uau, muchísimas gracias!", "thank you"], bad: [["Where is the house?", "¿Dónde está la casa?", "Ha ha! 'On the house' means it's free! 🏠"]] },
    ]; } },
  { id: "lost", icon: "🔎", title: "Perdiste algo", place: "library", who: "Librarian", make: (r) => {
    const l = pickR(r, SX_LOST), c = pickR(r, ["black", "blue", "red", "brown"]), ce = { black: "negro/a", blue: "azul", red: "rojo/a", brown: "marrón" }[c];
    return [
      { say: "Hi, can I help you?", nat: "Hey, need a hand with something?", es: "Hola, ¿te puedo ayudar?", good: [`Yes, please. I lost ${l[0]}.`, `Sí, por favor. Perdí ${l[1]}.`, `i lost ${l[0]}`], bad: [[`Yes. I found ${l[0]}.`, `Sí. Encontré ${l[1]}.`, "Oh, you FOUND it? Then why are you sad? 🤔"]] },
      { say: `Oh no! What color is it?`, nat: `Aw, man. What color is it?`, es: "¡Ay no! ¿De qué color es?", good: [`It's ${c}.`, `Es ${ce}.`, `${c}`], bad: [["It's Tuesday.", "Es martes.", "That's a day, not a color! 😄"], ["It's big money.", "Es mucha plata.", "Hmm, I asked about the COLOR 🎨"]] },
      { say: `Is this your ${l[2]}? Somebody found it this morning.`, nat: `Is this yours? Somebody turned it in this morning.`, es: `¿Es tu ${l[2]}? Alguien lo encontró esta mañana.`, good: ["Yes, it's mine! Thank you so much!", "¡Sí, es mío! ¡Muchísimas gracias!", "yes it's mine"], bad: [["Yes, it's yours.", "Sí, es tuyo.", "Mine? No, it's YOURS! 😄 Say 'it's mine'."]] },
    ]; } },
  { id: "directions", icon: "🗺️", title: "Alguien te pide indicaciones", place: "school", who: "Tourist", make: (r) => {
    const p = pickR(r, SX_PLACES);
    return [
      { say: `Excuse me, do you know where ${p[0]} is?`, nat: `'Scuse me, you know where ${p[0]} is?`, es: `Disculpá, ¿sabés dónde queda ${p[1]}?`, good: [`Yes! It's ${p[2]}.`, `¡Sí! Queda ${p[3]}.`, `it's ${p[2]}`], bad: [["Yes, I'm here.", "Sí, estoy acá.", "Okay… but where is it? 😅"], ["No, I don't have money.", "No, no tengo plata.", "I asked for directions, not money! 😄"]] },
      { say: "Is it far from here?", nat: "Is it far from here, or can I walk?", es: "¿Queda lejos de acá?", good: ["No, it's about five minutes walking.", "No, son unos cinco minutos caminando.", "no it's close"], bad: [["Yes, it's five dollars.", "Sí, son cinco dólares.", "Five dollars? I asked about the distance! 🚶"]] },
      { say: "Thank you so much! Have a good one!", nat: "Thanks a bunch! Have a good one!", es: "¡Muchas gracias! ¡Que te vaya bien!", good: ["You're welcome! You too!", "¡De nada! ¡Igualmente!", "you're welcome"], bad: [["Good one!", "¡Buena esa!", "Ha ha! 'Have a good one' means 'have a good day' 🙂"]] },
    ]; } },
  { id: "invite", icon: "🎉", title: "Te invitan a salir", place: "apts", who: "Neighbor", make: (r) => {
    const d = pickR(r, SX_DAYS), p = pickR(r, SX_PLANS);
    return [
      { say: `Hey! Do you want to ${p[0]} ${d[0]}?`, nat: `Hey! Wanna ${p[0]} ${d[0]}?`, es: `¡Ey! ¿Querés ${p[1]} ${d[1]}?`, good: ["Sure, I'd love to! What time?", "¡Dale, me encantaría! ¿A qué hora?", "sure what time"], bad: [["Yes, I want a time.", "Sí, quiero un tiempo.", "Ha ha, what? 😄"], [`No, ${d[0]} is a day.`, `No, ${d[1]} es un día.`, "Yes… I know it's a day 😅"]] },
      { say: "How about at four o'clock?", nat: "How 'bout four-ish?", es: "¿Qué te parece a las cuatro?", good: ["Four is perfect. See you then!", "Las cuatro es perfecto. ¡Nos vemos!", "perfect see you then"], bad: [["Four people?", "¿Cuatro personas?", "No, four o'clock! The TIME ⏰"]] },
      { say: "Awesome! Bring a friend if you want.", nat: "Sweet! Feel free to bring a friend.", es: "¡Genial! Traé un amigo si querés.", good: ["Great, thanks for inviting me!", "¡Genial, gracias por invitarme!", "thanks for inviting me"], bad: [["I don't have a friend. Bye.", "No tengo amigos. Chau.", "Aw, you have ME! 🥺"]] },
    ]; } },
  { id: "doctor", icon: "🤒", title: "Te sentís mal", place: "pharmacy", who: "Nurse", make: (r) => {
    const s = pickR(r, SX_SYMPT);
    return [
      { say: "Hi there. What brings you in today?", nat: "Hi there. So what brings you in today?", es: "Hola. ¿Qué te trae por acá hoy?", good: [`I don't feel well. I have ${s[0]}.`, `No me siento bien. Tengo ${s[1]}.`, `i have ${s[0]}`], bad: [["I came by bus.", "Vine en colectivo.", "Ha ha! I mean, what's the PROBLEM? 🩺"]] },
      { say: "I'm sorry to hear that. Since when?", nat: "Aw, sorry to hear that. How long's it been?", es: "Lamento escuchar eso. ¿Desde cuándo?", good: ["Since yesterday.", "Desde ayer.", "since yesterday"], bad: [["Since tomorrow.", "Desde mañana.", "Tomorrow is in the future! 🔮"], ["Since a doctor.", "Desde un doctor.", "Hmm? 🤔 I need a TIME."]] },
      { say: s[2], nat: s[2], es: s[3], good: ["Okay, thank you very much.", "Bueno, muchas gracias.", "thank you"], bad: [["No, I want pizza.", "No, quiero pizza.", "Maybe after you feel better! 🍕"]] },
    ]; } },
  { id: "shop", icon: "👕", title: "Comprar ropa", place: "clothes", who: "Clerk", make: (r) => {
    const c = pickR(r, SX_CLOTHES);
    return [
      { say: "Hi! Are you looking for anything special?", nat: "Hey! Lookin' for anything in particular?", es: "¡Hola! ¿Buscás algo en especial?", good: [`Yes. Can I try on ${c[0]}?`, `Sí. ¿Me puedo probar ${c[1]}?`, `can i try on ${c[0]}`], bad: [["Yes, I'm looking at you.", "Sí, te estoy mirando.", "Oh… okay? 😅"]] },
      { say: "Of course! What size are you?", nat: "Sure thing! What size?", es: "¡Por supuesto! ¿Qué talle sos?", good: [`I'm a ${c[2]}.`, `Soy talle ${c[2]}.`, `${c[2]}`], bad: [["I'm thirty years old.", "Tengo treinta años.", "That's your age, not your size! 😄"]] },
      { say: "How does it fit?", nat: "So, how's it fit?", es: "¿Cómo te queda?", good: ["It fits great. I'll take it!", "Me queda genial. ¡Lo llevo!", "i'll take it"], bad: [["It fits in my car.", "Entra en mi auto.", "Ha ha! I mean, on YOU 👕"]] },
    ]; } },
  { id: "smalltalk", icon: "☀️", title: "Charla con un vecino", place: "h2", who: "Neighbor", make: (r) => {
    const w = pickR(r, [["Beautiful day, isn't it?", "Lindo día, ¿no?", "Yes, it's really nice!", "¡Sí, está muy lindo!"], ["It's so cold today, huh?", "Hace mucho frío hoy, ¿no?", "Yes, it's freezing!", "¡Sí, hace un frío terrible!"], ["Looks like it's gonna rain.", "Parece que va a llover.", "Yeah, I have my umbrella!", "¡Sí, tengo mi paraguas!"]]);
    const p = pickR(r, SX_PLANS);
    return [
      { say: w[0], nat: w[0], es: w[1], good: [w[2], w[3], "yes"], bad: [["I'm a day.", "Soy un día.", "Ha ha, what? 😄"]] },
      { say: "So, what did you do last weekend?", nat: "So, whatcha do last weekend?", es: "Y, ¿qué hiciste el fin de semana pasado?", good: [`I went to ${p[0].startsWith("go to") ? p[0].slice(6) : "the park"} with friends.`, "Fui con amigos.", "i went"], bad: [["I go tomorrow.", "Voy mañana.", "Hmm, last weekend was in the PAST 🙂 → I WENT"], ["Yes, I did.", "Sí, hice.", "Okay… but what did you do? 😄"]] },
      { say: "Nice! Well, I gotta go. See you around!", nat: "Nice! Well, I gotta run. Catch you later!", es: "¡Qué bueno! Bueno, me tengo que ir. ¡Nos vemos!", good: ["See you! Have a nice day!", "¡Nos vemos! ¡Que tengas lindo día!", "see you"], bad: [["Where do you run?", "¿Adónde corrés?", "Ha ha! 'Gotta run' means 'I have to go' 🏃"]] },
    ]; } },
  { id: "bank", icon: "🏦", title: "Trámite en el banco", place: "bank", who: "Teller", make: (r) => {
    const amt = pickR(r, [20, 50, 100, 200]), act = pickR(r, [["withdraw", "sacar"], ["deposit", "depositar"]]);
    return [
      { say: "Next, please! How can I help you?", nat: "Next in line! What can I do for ya?", es: "¡El siguiente! ¿En qué te puedo ayudar?", good: [`I'd like to ${act[0]} ${amt} dollars, please.`, `Quisiera ${act[1]} ${amt} dólares, por favor.`, `${act[0]} ${amt} dollars`], bad: [["I'd like to eat the bank.", "Quisiera comerme el banco.", "Ha ha! Please don't 😄"]] },
      { say: "Sure. Can I see your ID?", nat: "No problem. Lemme see some ID?", es: "Claro. ¿Me mostrás tu documento?", good: ["Here you go.", "Acá tenés.", "here you go"], bad: [["I see you too.", "Yo también te veo.", "Ha ha! Your ID card, please 🪪"]] },
      { say: "All done! Anything else today?", nat: "You're all set! Anything else?", es: "¡Listo! ¿Algo más hoy?", good: ["No, that's all. Thank you!", "No, eso es todo. ¡Gracias!", "that's all"], bad: [["Yes, a pizza.", "Sí, una pizza.", "This is a bank! 😄"]] },
    ]; } },
  { id: "phone", icon: "📞", title: "Una llamada por teléfono", place: "cityhall", who: "Receptionist", make: (r) => {
    const n = pickR(r, SX_NAMES), dd = pickR(r, SX_DAYS);
    return [
      { say: "Good morning, City Hall. How can I help you?", nat: "Mornin', City Hall, how can I help ya?", es: "Buen día, municipalidad. ¿En qué te puedo ayudar?", good: [`Hi, can I speak to ${n}, please?`, `Hola, ¿puedo hablar con ${n}, por favor?`, `can i speak to ${n}`], bad: [["Hi, I'm a phone.", "Hola, soy un teléfono.", "Ha ha! 📞"]] },
      { say: `Sorry, ${n} isn't here right now. Can I take a message?`, nat: `Sorry, ${n}'s out right now. Wanna leave a message?`, es: `Perdón, ${n} no está ahora. ¿Le dejo un mensaje?`, good: ["Yes, please. Can you tell them to call me back?", "Sí, por favor. ¿Le podés decir que me llame?", "call me back"], bad: [["No, I take the message.", "No, yo tomo el mensaje.", "Hmm, I'M taking it 😄"]] },
      { say: `Sure! Can you spell your name?`, nat: "Sure thing! How do you spell your name?", es: "¡Claro! ¿Me deletreás tu nombre?", good: [`Sure. It's ${pname().toUpperCase().split("").join("-")}.`, "Claro. Se escribe así.", `${pname()}`], bad: [["My name is good.", "Mi nombre es bueno.", "Ha ha, I need the LETTERS 🔤"]] },
    ]; } },
  { id: "taxi", icon: "🚕", title: "Tomar un taxi", place: "super", who: "Driver", make: (r) => {
    const p = pickR(r, SX_PLACES), price = pickR(r, [6, 8, 12]);
    return [
      { say: "Hi! Where to?", nat: "Hey! Where we headed?", es: "¡Hola! ¿Adónde?", good: [`To ${p[0]}, please.`, `A ${p[1]}, por favor.`, `${p[0]}`], bad: [["To my bed, I'm tired.", "A mi cama, estoy cansado.", "Ha ha! I need an address 😄"]] },
      { say: "Got it. Are you in a hurry?", nat: "Gotcha. You in a rush?", es: "Entendido. ¿Estás apurado?", good: ["A little. I have an appointment.", "Un poco. Tengo un turno.", "a little"], bad: [["Yes, I'm a hurry.", "Sí, soy un apuro.", "Ha ha! You're IN a hurry 🙂"]] },
      { say: `Here we are! That's ${price} dollars.`, nat: `Here we are! ${price} bucks.`, es: `¡Llegamos! Son ${price} dólares.`, good: ["Here you go. Thank you!", "Acá tenés. ¡Gracias!", "here you go"], bad: [["What's a buck?", "¿Qué es un buck?", "'Buck' = dollar! It's slang 💵"]] },
    ]; } },
  { id: "complain", icon: "🔧", title: "Algo se rompió en tu casa", place: "h3", who: "Landlord", make: (r) => {
    const b = pickR(r, [["The heater doesn't work.", "La calefacción no anda.", "heater"], ["The shower is broken.", "La ducha está rota.", "shower"], ["There's no hot water.", "No hay agua caliente.", "water"], ["The kitchen light doesn't work.", "La luz de la cocina no anda.", "light"]]);
    return [
      { say: "Hello? Oh, hi! Is everything okay?", nat: "Hey! What's up? Everything good?", es: "¿Hola? ¡Ah, hola! ¿Está todo bien?", good: [`Not really. ${b[0]}`, `No mucho. ${b[1]}`, b[0]], bad: [["Yes, everything is broken.", "Sí, todo está roto.", "Yes AND broken? 🤔"]] },
      { say: "Oh no! I'll send someone tomorrow morning. Is that okay?", nat: "Ugh, sorry! I'll get someone over there first thing tomorrow, cool?", es: "¡Ay no! Mando a alguien mañana a la mañana. ¿Está bien?", good: ["Yes, that's fine. Thank you!", "Sí, está bien. ¡Gracias!", "that's fine"], bad: [["No, send me a pizza.", "No, mandame una pizza.", "Ha ha! 🍕 A plumber, maybe!"]] },
      { say: "Sorry for the trouble!", nat: "Sorry about that!", es: "¡Perdón por la molestia!", good: ["No worries. Have a good night!", "No pasa nada. ¡Buenas noches!", "no worries"], bad: [["You are trouble.", "Vos sos un problema.", "Hey! 😕 That's not nice."]] },
    ]; } },
];

// ---------- personas para las situaciones (caras que no usa nadie más) ----------
const SIT_FACES = ["g0_0", "g0_1", "g0_2", "g0_3", "g0_5", "g0_6", "g0_7", "g0_9", "g1_0", "g1_1", "g1_5", "g1_6", "g1_7", "g1_9", "g1_10", "g2_5", "g2_6", "g2_7", "g2_9", "g2_10", "g3_0", "g3_1", "g3_2", "g3_3", "g3_6", "g3_7", "g4_0", "g4_1", "g4_2", "g4_3", "g4_5", "g4_6"];
SIT_FACES.forEach((f) => { const key = "n_" + f, file = "nuevos/" + f; if (!WALK_IMG[file]) { const im = new Image(); im.onload = () => delete CHAR[JSON.stringify({ ai: key })]; im.src = `assets/personajes/${file}.png`; WALK_IMG[file] = im; } WALK_FILE[key] = file; });

// ---------- nivel: sube cada 6 situaciones ----------
const sitTier = () => Math.min(3, 1 + Math.floor((S.sit?.total || 0) / 6));
const SIT_TIER_NAME = ["", "Nivel 1: frases claras", "Nivel 2: como hablan los nativos", "Nivel 3: respondés vos, sin opciones"];
const sitOn = () => !!S.diploma;

// lugar libre cerca de la puerta del edificio
function sitSpot(bid, taken) {
  const b = BUILDINGS.find((k) => k.id === bid) || BUILDINGS.find((k) => k.id === "school");
  const [dx, dy] = b.door;
  for (let rad = 1; rad < 6; rad++) for (let oy = -rad; oy <= rad; oy++) for (let ox = -rad; ox <= rad; ox++) {
    const x = dx + ox, y = dy + 1 + oy;
    if (y <= dy || Math.abs(ox) < 2) continue;
    const t = tileAt("city", x + 0.5, y + 0.5);
    if (!t || SOLID_CITY.includes(t) || ROADISH.includes(t) || t === "D" || taken.some(([a, c]) => Math.abs(a - x) < 2 && Math.abs(c - y) < 2)) continue;
    if (solid("city", x + 0.5, y + 0.7)) continue;
    if (MAPS.city.trees.some(([tx, ty]) => cityTreeCovers(tx, ty, { x, y }))) continue;
    return [x, y];
  }
  return null;
}

// ---------- situaciones de hoy ----------
function sitToday() {
  S.sit = S.sit || { total: 0, recent: [] };
  if (S.sit.day !== dayKey()) {
    const seed = Math.floor(Math.random() * 1e9), r = rngOf(seed);
    const pool = SIT_TPL.filter((t) => !S.sit.recent.includes(t.id)), list = [];
    while (list.length < 3 && pool.length) list.push(pool.splice(Math.floor(r() * pool.length), 1)[0].id);
    S.sit.day = dayKey(); S.sit.list = list.map((id, k) => ({ id, seed: seed + k * 7919, done: false }));
    S.sit.recent = [...list, ...S.sit.recent].slice(0, 6); save();
  }
  return S.sit.list;
}
function sitExtra() { // una más, cuando terminaste las de hoy
  const done = new Set(S.sit.list.map((s) => s.id)), pool = SIT_TPL.filter((t) => !done.has(t.id)), t = pickR(Math.random, pool.length ? pool : SIT_TPL);
  S.sit.list.push({ id: t.id, seed: Math.floor(Math.random() * 1e9), done: false }); save(); sitBuild();
  toast(`🎲 Nueva situación: <b>${t.icon} ${t.title}</b>. ¡Seguí la flecha!`, 3500);
}

// arma las personas en el mapa
let SIT_NPCS = [];
function sitBuild() {
  SIT_NPCS.forEach((n) => { const k = NPCS.indexOf(n); if (k >= 0) NPCS.splice(k, 1); }); SIT_NPCS = [];
  if (!sitOn()) return;
  const taken = [];
  sitToday().forEach((s, k) => {
    if (s.done) return;
    const tpl = SIT_TPL.find((t) => t.id === s.id); if (!tpl) return;
    const spot = sitSpot(tpl.place, taken); if (!spot) return;
    const [x, y] = spot, r = rngOf(s.seed), rounds = tpl.make(r), name = `${tpl.who} ${pickR(r, SX_NAMES)}`, face = pickR(r, SIT_FACES);
    taken.push([x, y]);
    const tier = sitTier(), nodes = {};
    nodes.intro = { say: tier >= 2 ? "Hey! Got a sec?" : "Hi! Do you have a minute?", es: "¡Hola! ¿Tenés un minuto?", options: [ok("Sure!", "¡Claro!", "r0"), ok("Not now, sorry.", "Ahora no, perdón.")] };
    rounds.forEach((rd, i) => {
      const next = i + 1 < rounds.length ? "r" + (i + 1) : "end";
      nodes["r" + i] = { say: tier >= 2 && rd.nat ? rd.nat : rd.say, es: rd.es, sitGood: rd.good,
        options: [ok(rd.good[0], rd.good[1], next), ...rd.bad.map(([en, es, re]) => silly(en, es, re))] };
    });
    const pay = 4 + tier * 2;
    nodes.end = { say: tier >= 2 ? "Thanks a lot! Take care!" : "Thank you! Have a nice day!", es: "¡Muchas gracias! ¡Cuidate!",
      options: [ok("You too!", "¡Vos también!", null, () => sitDone(s, pay, tpl))] };
    const npc = { id: "sit_" + k, map: "city", x, y, dir: "down", name, look: { ai: "n_" + face }, voice: { pitch: 0.85 + r() * 0.4, rate: tier >= 2 ? 1.1 : 0.95 },
      sit: tpl, nodes, hasNew: () => !s.done, start: () => "intro" };
    NPCS.push(npc); SIT_NPCS.push(npc); TAGS[npc.id] = `${tpl.icon} ${tpl.title}`;
  });
}
function sitDone(s, pay, tpl) {
  s.done = true; S.sit.total = (S.sit.total || 0) + 1; S.money += pay; gainXP(15 + sitTier() * 5); save();
  const before = sitTier.call(null);
  questDone(`${tpl.icon} ¡Situación resuelta: ${tpl.title}! +$${pay}`);
  if (S.sit.total % 6 === 0 && S.sit.total <= 12) setTimeout(() => toast(`⬆️ ¡Subiste de nivel en las situaciones! Ahora: <b>${SIT_TIER_NAME[sitTier()]}</b>`, 5000), 2500);
  const left = S.sit.list.filter((x) => !x.done).length;
  if (!left) setTimeout(() => toast("🌟 ¡Hiciste todas las situaciones de hoy! Mañana hay nuevas. Si querés más ya, tocá 🎲 arriba.", 6000), 4500);
  setTimeout(sitBuild, 800); hud();
}

// ---------- nivel 3: escribís la respuesta ----------
const _showNodeSit = showNode;
showNode = function (id) {
  const r = _showNodeSit(id), node = DLG?.node;
  if (DLG?.npc?.sit && node?.sitGood && sitTier() >= 3) {
    const box = $("dialog"), opts = box.querySelector(".d-opts");
    opts.style.display = "none";
    const w = document.createElement("div"); w.className = "sit-write";
    w.innerHTML = `<p class="small">✍️ Respondé vos en inglés:</p><input id="sit-in" autocomplete="off" spellcheck="false" placeholder="Escribí tu respuesta y apretá Enter"><button id="sit-ok">Responder</button> <button class="mini" id="sit-show">💡 Ver opciones</button><div id="sit-msg" class="small"></div>`;
    opts.after(w);
    const inp = $("sit-in"), dialog = DLG, goodIdx = DLG.opts.findIndex((o) => o.ok), g = node.sitGood;
    const check = () => {
      const t = inp.value.trim(); if (!t || inp.disabled) return;
      const sc = Math.max(similarity(t, g[0]), ...g.slice(2).map((a) => similarity(t, a)));
      if (sc >= 0.5) {
        $("sit-msg").innerHTML = `✅ ¡Bien! Una forma natural de decirlo: <b>${g[0]}</b>`;
        inp.disabled = true;
        $("sit-ok").disabled = true;
        setTimeout(() => { if (DLG === dialog && DLG.node === node && w.isConnected) choose(goodIdx); }, 900);
      }
      else $("sit-msg").innerHTML = `🙂 Casi. Pista: empieza con <b>“${g[0].split(" ").slice(0, 2).join(" ")}…”</b> Probá de nuevo o tocá 💡.`;
    };
    $("sit-ok").onclick = check; inp.onkeydown = (e) => {
      e.stopPropagation();
      if (e.key === "Escape") closeDialog();
      if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); check(); }
    };
    $("sit-show").onclick = () => { opts.style.display = ""; w.remove(); };
    setTimeout(() => inp.focus(), 50);
  }
  return r;
};

// ---------- flecha, misión y botón ----------
const _gtSit = guideTarget;
guideTarget = function () {
  const t = _gtSit(); if (t || !sitOn()) return t;
  const n = SIT_NPCS.filter((k) => k.hasNew()).sort((a, b) => Math.hypot(a.x - S.x, a.y - S.y) - Math.hypot(b.x - S.x, b.y - S.y))[0];
  return n && { map: "city", x: n.x + 0.5, y: n.y + 0.5, label: `${n.sit.icon} ${n.sit.title}` };
};
QUESTS.push({ get text() { const l = S.sit?.list || [], d = l.filter((x) => x.done).length; return `🎲 Situaciones de hoy: ${d}/${l.length || 3} (${SIT_TIER_NAME[sitTier()]})`; }, done: () => sitOn() && (S.sit?.list || []).every((x) => x.done) && S.sit?.day === dayKey() });
addHudButton("btn-sit", "🎲", "Situaciones: una nueva para practicar", () => {
  if (busy) return;
  if (!sitOn()) return toast("🎲 Las situaciones nuevas se abren cuando recibís tu diploma en City Hall. ¡Seguí la historia!", 4000);
  sitToday(); if (S.sit.list.some((x) => !x.done)) return toast("🎲 Todavía tenés situaciones de hoy. ¡Seguí la flecha!", 3000);
  sitExtra();
});
// al empezar el día, o al recibir el diploma, aparecen
setInterval(() => { if (!S.started || busy) return; const had = S.sit?.day; if (sitOn() && (had !== dayKey() || !SIT_NPCS.length && S.sit?.list?.some((x) => !x.done))) { const first = !S.sit?.total && !had; sitBuild(); if (first) toast("🎲 ¡Nuevo! Ahora en la ciudad aparecen <b>situaciones nuevas cada día</b> para seguir practicando. ¡Seguí la flecha!", 7000); } }, 3000);
