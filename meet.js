// =============== Presentaciones: la primera vez que hablás con alguien, te cuenta quién es y algo de la ciudad ===============
const INTRO = {
  lisa: ["Hi, neighbor! I'm Lisa. I live next to you, in the West neighborhood. It's quiet here, with houses and gardens.", "¡Hola, vecino! Soy Lisa. Vivo al lado tuyo, en el barrio West. Acá es tranquilo, con casas y jardines."],
  jake: ["Hi! I'm Jake. I'm ten. My dog Buddy is my best friend. He runs away sometimes!", "¡Hola! Soy Jake. Tengo diez años. Mi perro Buddy es mi mejor amigo. ¡A veces se escapa!"],
  paula: ["Hello! I'm Paula. I run the pet shelter. If you want a pet, come and see me!", "¡Hola! Soy Paula. Tengo el refugio de mascotas. ¡Si querés una mascota, vení a verme!"],
  fire: ["Hey there! I'm Sam, a firefighter. The fire station is here in the West. In an emergency, call 911!", "¡Hola! Soy Sam, bombero. El cuartel está acá en el West. ¡En una emergencia, llamá al 911!"],
  barista: ["Welcome! I'm Sam, the barista. People in this city love coffee. We open early every day!", "¡Bienvenido! Soy Sam, el barista. La gente de esta ciudad ama el café. ¡Abrimos temprano todos los días!"],
  cashier: ["Hi! I'm Kim. I work at the MARKET. Take a basket, pick your food, and pay here.", "¡Hola! Soy Kim. Trabajo en el MARKET. Agarrá una canasta, elegí tu comida y pagá acá."],
  vinny: ["Hey, how you doin'? I'm Vinny, from New York! People talk fast there. Here it's more relaxed.", "¡Ey, ¿cómo andás? Soy Vinny, de Nueva York! Allá la gente habla rápido. Acá es más tranquilo."],
  wendy: ["Hi! I'm Wendy. I'm the weather reporter. In this city, the weather changes every day. Check the clock!", "¡Hola! Soy Wendy, la del pronóstico. En esta ciudad el clima cambia todos los días. ¡Mirá el reloj!"],
  rita: ["Hello! I'm Rita, a reporter. I write the news of the city. Something strange happened at the bank…", "¡Hola! Soy Rita, periodista. Escribo las noticias de la ciudad. Pasó algo raro en el banco…"],
  lee: ["Good afternoon. I'm Mr. Lee. I've lived in this city for fifty years. Downtown is the heart of the city.", "Buenas tardes. Soy Mr. Lee. Vivo en esta ciudad hace cincuenta años. El centro es el corazón de la ciudad."],
  dana: ["Hi! I'm Dana. I deliver packages all over the city. I know every street!", "¡Hola! Soy Dana. Reparto paquetes por toda la ciudad. ¡Conozco cada calle!"],
  taxi: ["Hey! I'm Tony, the taxi driver. Do you want to go far? Tell me where, and I take you there.", "¡Ey! Soy Tony, el taxista. ¿Querés ir lejos? Decime adónde y te llevo."],
  tex: ["Howdy, partner! I'm Tex, from Texas. In Texas we say 'y'all' instead of 'you all'!", "¡Hola, compañero! Soy Tex, de Texas. ¡En Texas decimos 'y'all' en vez de 'you all'!"],
  emma: ["Hi! I'm Emma. I go to the school too. Let's practice English together!", "¡Hola! Soy Emma. Yo también voy a la escuela. ¡Practiquemos inglés juntos!"],
  carlos: ["Hey! I'm Carlos. I'm from Mexico, and I'm learning English like you. It gets easier every day!", "¡Ey! Soy Carlos. Soy de México y estoy aprendiendo inglés como vos. ¡Cada día es más fácil!"],
  holly: ["Hi! I'm Holly. I love holidays! In this country there's a party almost every month.", "¡Hola! Soy Holly. ¡Me encantan las fiestas! En este país hay una fiesta casi todos los meses."],
  charlie: ["Yo! I'm Charlie. Give me your number and we can chat on the phone. I'll help you with your English!", "¡Ey! Soy Charlie. Pasame tu número y chateamos por el teléfono. ¡Te ayudo con tu inglés!"],
  coach: ["Hi! I'm Coach Jordan. I teach soccer and sports words. Exercise is good for your brain!", "¡Hola! Soy el entrenador Jordan. Enseño fútbol y palabras de deporte. ¡El ejercicio le hace bien al cerebro!"],
  coachv: ["Hey, champ! I'm Coach Rocky. At my gym we train irregular verbs: go, went, gone!", "¡Ey, campeón! Soy el entrenador Rocky. En mi gimnasio entrenamos verbos irregulares: go, went, gone!"],
  books: ["Hello! I'm Ben, the bookseller. Reading is the best way to learn new words. Come to the LIBRARY!", "¡Hola! Soy Ben, el librero. Leer es la mejor forma de aprender palabras nuevas. ¡Vení a la LIBRARY!"],
  pharma: ["Hello! I'm Dr. Gomez, the pharmacist. If you feel sick, I can help. The clinic is right here, too.", "¡Hola! Soy la Dra. Gomez, la farmacéutica. Si te sentís mal, te puedo ayudar. La clínica también está acá."],
  shop: ["Hi! I'm Mia. I work at the CLOTHES store. In winter it's very cold here, so buy a warm jacket!", "¡Hola! Soy Mia. Trabajo en la tienda de ropa. En invierno hace mucho frío acá, ¡así que comprate una campera abrigada!"],
  gamer: ["Hi! I'm Gabby. I love games! Hangman, word search, bingo… Learning is more fun with games.", "¡Hola! Soy Gabby. ¡Me encantan los juegos! Ahorcado, sopa de letras, bingo… Aprender es más divertido jugando."],
  chef: ["Ciao! I'm Chef Marco. I cook at the DINER. Burgers, fries, pancakes… American food is big!", "¡Ciao! Soy el chef Marco. Cocino en el DINER. Hamburguesas, papas, panqueques… ¡la comida americana es grande!"],
  agent: ["Hello! I'm Tina, the travel agent. One day you can travel to New York! But first, the diploma.", "¡Hola! Soy Tina, la agente de viajes. ¡Algún día podés viajar a Nueva York! Pero primero, el diploma."],
  mike: ["Hey! I'm Mike, the mechanic. If your car makes a strange noise, bring it to my GARAGE.", "¡Ey! Soy Mike, el mecánico. Si tu auto hace un ruido raro, traelo a mi GARAGE."],
  rosa: ["Hi! I'm Rosa. I work at the GAS STATION. Say 'Fill it up, please' and I fill your tank!", "¡Hola! Soy Rosa. Trabajo en la GAS STATION. ¡Decí 'Fill it up, please' y te lleno el tanque!"],
  pumpjob: ["Hello! I'm Dave, the manager here. Sometimes I need help at the gas station. Do you want a job?", "¡Hola! Soy Dave, el encargado. A veces necesito ayuda en la estación de servicio. ¿Querés trabajar?"],
  tourist: ["Hi! I'm Kate. I'm a tourist, and I'm a little lost. This city is big!", "¡Hola! Soy Kate. Soy turista y estoy un poco perdida. ¡Esta ciudad es grande!"],
  bus: ["Hello! I'm Betty, the bus driver. The bus stops here, in the north, next to City Hall.", "¡Hola! Soy Betty, la colectivera. El colectivo para acá, en el norte, al lado de City Hall."],
  grey: ["Good day. I'm Detective Grey. I solve mysteries in this city. Keep your eyes open!", "Buen día. Soy el detective Grey. Resuelvo misterios en esta ciudad. ¡Tené los ojos bien abiertos!"],
};
const metMark = (id) => { S.hist = S.hist || {}; S.hist.met = S.hist.met || {}; if (S.hist.met[id]) return false; S.hist.met[id] = true; save(); return true; };
// cuando conocer a todos completa un capítulo que ya tenía la escena hecha, se anuncia
function checkMeetDone() {
  CAPS.forEach((c) => {
    if (S.hist?.[c.id] && !S.hist["ann_" + c.id] && chDone(S, c)) {
      S.hist["ann_" + c.id] = true; save();
      questDone(`${c.icon} ¡Capítulo ${CAPS.indexOf(c) + 1} completo: ${c.place}!`); announceNext();
    }
  });
  hud();
}
const _openDialogMeet = openDialog;
openDialog = function (npc, nodeId) {
  const id = npc?.id, line = INTRO[id];
  if (!line || S.hist?.met?.[id] || nodeId === "__meet") return _openDialogMeet(npc, nodeId);
  metMark(id);
  // una "copia" de la persona con un solo nodo: la presentación; al terminar, sigue su charla normal
  const fake = Object.create(npc);
  Object.defineProperty(fake, "nodes", { value: { __meet: { say: line[0], es: line[1], options: [
    ok(`Nice to meet you, ${npc.name.replace(/ \(.*\)/, "").split(" ").pop()}!`, "¡Encantado de conocerte!", null, () => setTimeout(() => { checkMeetDone(); if (!busy) _openDialogMeet(npc, npc.start(S)); }, 500)),
    silly("Who are you? Go away.", "¿Quién sos? Andate.", "Oh… 😕 That's not very friendly!")] } } });
  return _openDialogMeet(fake, "__meet");
};
// la gente que todavía no conociste en el capítulo actual muestra el "!"
Object.entries(MEET).forEach(([cid, ids]) => ids.forEach((id) => {
  const n = NPCS.find((k) => k.id === id); if (!n) return;
  const o = n.hasNew || (() => false), num = CAPS.findIndex((c) => c.id === cid) + 1;
  n.hasNew = (s) => (chNow(s) === num && vocDone(s, CAPS[num - 1]) && !s.hist?.met?.[id]) || o(s);
}));
