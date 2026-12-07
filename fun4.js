// Hello City — etapa 4: chat libre, historias, dictado, verbos, acentos, minijuegos,
// día/noche, clima, mascota, viaje a Nueva York, informe semanal y partidas guardadas.
const FUN_NPCS4 = [];
const npc4 = (o) => { const n = { dir: "down", voice: { pitch: 1, rate: 1 }, hasNew: () => false }; Object.defineProperties(n, Object.getOwnPropertyDescriptors(o)); FUN_NPCS4.push(n); return n; };
const nodeQ = (say, es, good, bad, next, fn) => ({ say, es, options: shuffle([ok(good[0], good[1], next, fn), ...bad.map((b) => silly(b[0], b[1], b[2] || "Hmm… that doesn't sound right. Try again!"))]) });

// ---------- Registro diario (para el informe semanal) ----------
function wlog() { S.wlog = S.wlog || {}; const d = today(); return (S.wlog[d] = S.wlog[d] || { ok: 0, bad: 0, words: 0, cats: {} }); }
const _choose4 = choose;
const errCat = (t) => (typeof ERR_CATS !== "undefined" && ERR_CATS.find((c) => c.re.test(t))?.id) || "otros";
choose = function (i) { const o = DLG?.opts?.[i]; if (o && DLG && !DLG.locked && !DLG.npc.item) { const w = wlog(); if (o.ok) w.ok++; else { w.bad++; const c = errCat(o.en); w.cats[c] = (w.cats[c] || 0) + 1; } } return _choose4(i); };
const _addWord4 = typeof addWord === "function" ? addWord : null;
if (_addWord4) addWord = function (...a) { wlog().words++; return _addWord4(...a); };

// ---------- 1. Chat libre con Charlie (corrige errores típicos) ----------
const FIXES = [
  [/\bi have (\d+) years( old)?\b/i, (m, n) => `I am ${n} years old`, "En inglés la edad va con TO BE: I am 20 years old."],
  [/\bi am agree\b/i, () => "I agree", "“Agree” es un verbo: I agree (sin am)."],
  [/\bpeople is\b/i, () => "people are", "People es plural: people are."],
  [/\b(he|she|it) don'?t\b/i, (m, p) => `${p} doesn't`, "Con he/she/it se usa doesn't."],
  [/\b(he|she|it) (like|want|have|go|live|work|play)\b/i, (m, p, v) => `${p} ${v === "have" ? "has" : v === "go" ? "goes" : v + "s"}`, "Con he/she/it el verbo lleva -s: she likes."],
  [/\bmore (better|bigger|easier)\b/i, (m, a) => a, "Better ya es comparativo: no hace falta more."],
  [/\bi like (go|play|eat|watch|read|swim|dance|cook)\b/i, (m, v) => `I like to ${v}`, "Después de like: like to go / like going."],
  [/\bi am (\w+ing)? ?(in|at) home\b/i, () => "I am at home", "Se dice at home (sin the, con at)."],
  [/\bexplain me\b/i, () => "explain to me", "Explain + to me: Can you explain it to me?"],
  [/\bi went to (the )?home\b/i, () => "I went home", "Home no lleva to: I went home."],
  [/\bin the (monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/i, (m, d) => `on ${d[0].toUpperCase() + d.slice(1)}`, "Los días van con on: on Monday."],
  [/\b(a|an) (water|information|advice|money)\b/i, (m, a, n) => `some ${n}`, "Ese sustantivo no se cuenta: some water."],
  [/\bi (am|was) boring\b/i, (m, v) => `I ${v} bored`, "Bored = aburrido (cómo te sentís). Boring = aburrido (algo que aburre)."],
  [/^i /, () => "I ", "“I” (yo) siempre va con mayúscula."],
];
function fixEnglish(t) { const out = []; let s = t; FIXES.forEach(([re, f, why]) => { if (re.test(s)) { s = s.replace(re, f); out.push(why); } }); return { fixed: s, tips: out }; }
const CHAT_RULES = [
  [/\b(hi|hello|hey|good (morning|afternoon|evening))\b/, ["Hey there! How's your day going?", "Hello! Nice to see you. What did you do today?"]],
  [/\bmy name is|i'?m called|call me\b/, ["Nice to meet you! Where are you from?", "Cool name! How old are you, if I can ask?"]],
  [/\bfrom\b/, ["Oh, I'd love to visit! What's the food like there?", "Nice! Do you miss your country?"]],
  [/\bold|years\b/, ["Great age! Do you study or work?", "Cool! What do you like to do for fun?"]],
  [/\b(work|job|study|student)\b/, ["Interesting! Do you like it?", "That sounds busy! What's the best part?"]],
  [/\b(like|love|enjoy|favorite|favourite)\b/, ["Me too! Why do you like it?", "Nice! How often do you do that?", "That's awesome. Tell me more!"]],
  [/\b(food|eat|pizza|burger|coffee|hungry)\b/, ["Yum! I love pizza. What's your favorite food?", "Have you tried the diner on Main Street? Great burgers!"]],
  [/\b(weather|rain|sunny|cold|hot|snow)\b/, ["Yeah, the weather here changes a lot! Do you prefer summer or winter?"]],
  [/\b(sad|tired|bad|angry|bored)\b/, ["Oh no, I'm sorry. What happened?", "Hang in there! Want to go for a walk in the park?"]],
  [/\b(happy|good|great|fine|awesome)\b/, ["Glad to hear that! What made you happy today?", "Awesome! Any plans for the weekend?"]],
  [/\b(weekend|tomorrow|plans)\b/, ["Sounds fun! I'm going to the movies on Saturday.", "Nice plans! Who are you going with?"]],
  [/\?$/, ["Good question! I think yes. What about you?", "Hmm, I'm not sure! What do you think?"]],
  [/\b(bye|goodbye|see you|gotta go)\b/, ["See you later! It was nice talking to you!"]],
];
function chatReply(t) {
  const s = t.toLowerCase().trim();
  if (!isEnglish(t)) return "Sorry, I only speak English! Try with simple words, like “I like pizza.”";
  for (const [re, r] of CHAT_RULES) if (re.test(s)) return pick(r);
  return pick(["Really? Tell me more!", "Interesting! Why?", "Ha ha, cool! And what else?", "I see! How do you feel about that?"]);
}
function openChat() {
  S.chatLog = []; quizBox(`<div class="l-head"><span>💬 CHAT LIBRE CON CHARLIE</span><span>Escribí lo que quieras en inglés</span></div>
    <div id="chat" class="phone"></div><p><input id="chat-in" autocomplete="off" spellcheck="false" placeholder="Ej: Hi! My name is Alex."><button id="chat-send">Enviar</button></p>
    <p class="small">Charlie te corrige los errores típicos (con ✏️). Cada mensaje bien escrito da XP. Escribí <b>bye</b> para terminar.</p><button id="qz-exit" class="link">Salir</button>`);
  const box = $("chat"), add = (cls, html) => { box.innerHTML += `<div class="bubble ${cls}">${html}</div>`; box.scrollTop = 1e6; $("quizbox").scrollTop = 1e6; };
  const hi = "Hi! I'm Charlie. Let's chat in English! What's your name?"; add("them", hi); say(hi, { pitch: 1.1 });
  QZ = { mode: "chat" }; $("qz-exit").onclick = closeQuiz; const inp = $("chat-in"); inp.focus();
  const send = () => {
    const t = inp.value.trim(); if (!t) return; inp.value = ""; add("me", t);
    const { fixed, tips } = fixEnglish(t), w = wlog();
    setTimeout(() => {
      if (tips.length) { w.bad++; add("them", `✏️ <i>Casi:</i> <b>${fixed}</b><br><span class="small">${tips.join(" ")}</span>`); remember("¿Cómo se escribe bien?", "", fixed, "", t, tips.join(" ")); w.cats.chat = (w.cats.chat || 0) + 1; }
      else if (isEnglish(t) && t.split(" ").length >= 3) { w.ok++; gainXP(5); dailyTick(); }
      const r = chatReply(fixed); add("them", r); say(r, { pitch: 1.1 });
      S.chats = (S.chats || 0) + 1; if (S.chats === 10) questDone("💬 ¡10 mensajes en el chat libre!");
      if (/\b(bye|goodbye|see you)\b/i.test(t)) setTimeout(closeQuiz, 1500);
    }, 400);
  };
  $("chat-send").onclick = send; inp.onkeydown = (e) => { if (e.code === "Enter") { e.preventDefault(); e.stopPropagation(); send(); } };
}
npc4({ id: "charlie", map: "city", x: 19, y: 23, name: "Charlie", look: XL("teen"), voice: { pitch: 1.1, rate: 1 }, hasNew: (s) => !s.chats,
  start: () => "hi", nodes: { hi: { say: "Hey! Want to chat? You can write anything you want!", es: "¡Ey! ¿Charlamos? ¡Podés escribir lo que quieras!",
    options: [ok("Sure, let's chat!", "¡Dale, charlemos!", null, () => setTimeout(openChat, 50)), ok("Maybe later.", "Quizás más tarde.")] } } });

// ---------- 2. Historia por capítulos: el misterio del banco ----------
const CHAPTERS = [
  { say: "Breaking news! Someone stole the gold coin from the City Bank last night! Did you see anything?", es: "¡Último momento! ¡Alguien robó la moneda de oro del City Bank anoche! ¿Viste algo?",
    good: ["No, I didn't see anything. What happened?", "No, no vi nada. ¿Qué pasó?"], bad: [["Yes, I am the gold coin.", "Sí, yo soy la moneda de oro."]] },
  { say: "The police found footprints. They were small and muddy. The thief was wearing boots. Who wears boots in this town?", es: "La policía encontró huellas. Eran chicas y con barro. El ladrón usaba botas. ¿Quién usa botas en este pueblo?",
    good: ["Mike the mechanic wears work boots.", "Mike el mecánico usa botas de trabajo."], bad: [["Boots are a type of fish.", "Las botas son un tipo de pez."]] },
  { say: "Mike says he was at the garage all night. But his boots were clean! Someone borrowed them. Who was near the garage?", es: "Mike dice que estuvo en el taller toda la noche. ¡Pero sus botas estaban limpias! Alguien se las prestó. ¿Quién estaba cerca del taller?",
    good: ["Maybe we should ask Rosa. She works next to the garage.", "Quizás deberíamos preguntarle a Rosa. Trabaja al lado del taller."], bad: [["I was sleeping in the bank.", "Yo dormía en el banco."]] },
  { say: "Rosa saw a raccoon carrying something shiny into the park! Was the thief… an animal?!", es: "¡Rosa vio un mapache llevando algo brillante al parque! ¿El ladrón era… un animal?!",
    good: ["Let's look for the raccoon in the park!", "¡Busquemos al mapache en el parque!"], bad: [["Raccoons can't walk.", "Los mapaches no caminan."]] },
  { say: "You found the coin in the raccoon's nest! The bank is so happy. Here's a $25 reward. You're a hero!", es: "¡Encontraste la moneda en el nido del mapache! El banco está feliz. Acá tenés $25 de recompensa. ¡Sos un héroe!",
    good: ["Thank you! That was a crazy story!", "¡Gracias! ¡Qué historia loca!"], bad: [], end: true },
];
const rita = npc4({ id: "rita", map: "city", x: 33, y: 18, name: "Reporter Rita", look: XL("woman"), voice: { pitch: 1.2, rate: 1.05 },
  hasNew: (s) => (s.story || 0) < CHAPTERS.length && s.storyDay !== today(),
  start: (s) => { const c = s.story || 0; if (c >= CHAPTERS.length) return "done"; if (s.storyDay === today()) return "wait"; return "ch"; }, nodes: {} });
Object.defineProperty(rita, "nodes", { get() {
  const c = Math.min(S.story || 0, CHAPTERS.length - 1), ch = CHAPTERS[c];
  return {
    ch: { say: `📰 Chapter ${c + 1}: ${ch.say}`, es: `📰 Capítulo ${c + 1}: ${ch.es}`, options: shuffle([ok(ch.good[0], ch.good[1], null, (s) => { s.story = c + 1; s.storyDay = today(); if (ch.end) { s.money += 25; questDone("📰 ¡Resolviste el misterio del banco! +$25"); } else toast(`📰 Capítulo ${c + 1} terminado. ¡Volvé mañana para el siguiente!`); }), ...ch.bad.map((b) => silly(b[0], b[1], "Ha ha! Be serious, this is the news!"))]) },
    wait: { say: "That's all the news for today. Come back tomorrow for the next chapter!", es: "Eso es todo por hoy. ¡Volvé mañana para el próximo capítulo!", options: [ok("Okay, see you tomorrow!", "¡Bueno, hasta mañana!")] },
    done: { say: "Everybody still talks about the raccoon story. You're famous!", es: "Todos siguen hablando del mapache. ¡Sos famoso!", options: [ok("Ha ha, thanks!", "¡Jaja, gracias!")] },
  };
} });

// ---------- 3. Dictado ----------
const _showQ4 = showQ;
showQ = function () {
  _showQ4();
  const it = QZ?.items?.[QZ.i]; if (!it?.dict) return;
  const h = $("quizbox").querySelector("h2"); h.innerHTML = `🎧 Escuchá y escribí <button class="mini" id="qz-play">🔊 Otra vez</button> <button class="mini" id="qz-slow">🐢 Lento</button>`;
  $("qz-play").onclick = () => say(it.a); $("qz-slow").onclick = () => say(it.a, { rate: 0.6 });
  setTimeout(() => say(it.a), 300);
};
const DICT_BASE = ["How much is this?", "Where is the bus stop?", "I would like a coffee, please.", "Nice to meet you.", "What time is it?", "Can you help me?", "I live near the park.", "The pharmacy is closed today.", "My brother is a firefighter.", "We need some milk and eggs."];
function openDictation() {
  if (busy) return;
  const pool = [...new Set([...Object.keys(S.phrases || {}).filter((p) => isEnglish(p) && p.split(" ").length >= 3), ...DICT_BASE])];
  runQuiz("🎧 DICTADO", shuffle(pool).slice(0, 6).map((a) => ({ q: "🎧", a, wrong: [], mode: "type", dict: true })), (ok, n) => {
    S.dictBest = Math.max(S.dictBest || 0, ok); if (ok === n) { S.money += 5; return "<p class='big-note'>🎧 ¡Oído perfecto! +$5</p>"; } return "";
  });
}

// ---------- 4. Verbos irregulares en el gimnasio ----------
const IRREG = [["go", "went", "gone", "ir"], ["eat", "ate", "eaten", "comer"], ["see", "saw", "seen", "ver"], ["buy", "bought", "bought", "comprar"], ["have", "had", "had", "tener"], ["make", "made", "made", "hacer"],
  ["take", "took", "taken", "tomar"], ["come", "came", "come", "venir"], ["drink", "drank", "drunk", "beber"], ["write", "wrote", "written", "escribir"], ["speak", "spoke", "spoken", "hablar"], ["drive", "drove", "driven", "manejar"],
  ["run", "ran", "run", "correr"], ["swim", "swam", "swum", "nadar"], ["sleep", "slept", "slept", "dormir"], ["think", "thought", "thought", "pensar"], ["bring", "brought", "brought", "traer"], ["teach", "taught", "taught", "enseñar"],
  ["find", "found", "found", "encontrar"], ["give", "gave", "given", "dar"], ["know", "knew", "known", "saber"], ["get", "got", "gotten", "conseguir"], ["sing", "sang", "sung", "cantar"], ["begin", "began", "begun", "empezar"]];
function openVerbs() {
  if (busy) return;
  const set = shuffle(IRREG).slice(0, 10), t0 = Date.now();
  const items = set.map(([b, p, pp, es], k) => k % 3 === 2
    ? { q: `Yesterday I ___ (${b}) to the park.`.replace("to the park", b === "go" ? "to the park" : "a lot"), qes: `pasado de “${b}” (${es})`, a: p, wrong: [b + "ed", pp === p ? b : pp], mode: "pick" }
    : k % 3 === 1 ? { q: `Participio de “${b}” (I have ___)`, a: pp, wrong: [b + "ed", pp === p ? b + "en" : p], mode: "pick" }
    : { q: `Pasado de “${b}” (${es})`, a: p, aes: es, wrong: [], mode: "type" });
  runQuiz("🏋️ GIMNASIO DE VERBOS", items, (ok, n) => {
    const secs = Math.round((Date.now() - t0) / 1000), best = S.verbBest; let msg = `<p>⏱️ Tiempo: <b>${secs} s</b></p>`;
    if (ok >= 8 && (!best || secs < best)) { S.verbBest = secs; S.money += 5; msg += `<p class="big-note">🏆 ¡Nuevo récord! +$5</p>`; }
    else if (best) msg += `<p class="small">Tu récord: ${best} s (con 8+ bien)</p>`;
    return msg;
  });
}
npc4({ id: "coachv", map: "city", x: 31, y: 26, name: "Coach Rocky", look: XL("boss"), voice: { pitch: 0.7, rate: 1.05 }, hasNew: (s) => !s.verbBest,
  start: () => "hi", nodes: { hi: { say: "Welcome to the verb gym! Ten irregular verbs, as fast as you can. Ready? Go, went, gone!", es: "¡Bienvenido al gimnasio de verbos! Diez verbos irregulares, lo más rápido que puedas. ¿Listo?",
    options: [ok("I'm ready, let's go!", "¡Estoy listo, vamos!", null, () => setTimeout(openVerbs, 50)), ok("Can I do a dictation?", "¿Puedo hacer un dictado?", null, () => setTimeout(openDictation, 50)), ok("Not now, thanks.", "Ahora no, gracias.")] } } });

// ---------- 5. Acentos y modismos ----------
const SLANG = (id, lines) => { const nodes = {}; lines.forEach(([say, es, good, bad, tip], k) => { nodes["s" + k] = { say, es: es + (tip ? ` 💡 ${tip}` : ""), options: shuffle([ok(good[0], good[1], k < lines.length - 1 ? "s" + (k + 1) : null, k === lines.length - 1 ? (s) => { s["slang_" + id] = true; gainXP(20); toast("🗣️ ¡Aprendiste modismos nuevos! Miralos en el álbum 📒"); } : null), silly(bad[0], bad[1], "Huh? 😅")]) }; }); return nodes; };
npc4({ id: "tex", map: "city", x: 39, y: 20, name: "Tex (from Texas)", look: XL("strawhat"), voice: { pitch: 0.75, rate: 0.85 }, hasNew: (s) => !s.slang_tex, start: () => "s0",
  nodes: SLANG("tex", [
    ["Howdy, partner! How are y'all doin' today?", "¡Hola, compañero! ¿Cómo andan hoy?", ["Howdy! I'm doing fine, thanks!", "¡Hola! ¡Bien, gracias!"], ["I am a partner of the bank.", "Soy socio del banco."], "Howdy = hello. Y'all = you all (ustedes). Se usa en el sur de EE.UU."],
    ["I'm fixin' to grab some barbecue. Wanna come?", "Estoy por ir a comer un asado. ¿Querés venir?", ["Sure! I love barbecue.", "¡Sí! Me encanta el asado."], ["I fix cars too.", "Yo también arreglo autos."], "I'm fixin' to = I'm about to (estoy por…)."],
    ["Well, bless your heart! Y'all come back now, ya hear?", "¡Ay, qué amor! Vuelvan pronto, ¿eh?", ["I will! See ya later!", "¡Sí! ¡Nos vemos!"], ["My heart is fine, thanks.", "Mi corazón está bien, gracias."], "Bless your heart = qué tierno/pobrecito. Ya hear? = ¿me escuchás?"],
  ]) });
npc4({ id: "vinny", map: "city", x: 47, y: 23, name: "Vinny (from New York)", look: XL("nerd"), voice: { pitch: 0.9, rate: 1.3 }, hasNew: (s) => !s.slang_vinny, start: () => "s0",
  nodes: SLANG("vinny", [
    ["Yo! What's up? Fuhgeddaboudit, this town is so quiet!", "¡Ey! ¿Qué onda? ¡Olvidate, este pueblo es re tranquilo!", ["Not much! Yeah, it's very quiet here.", "¡Nada! Sí, acá es muy tranquilo."], ["Up is the sky.", "Arriba está el cielo."], "What's up? = ¿qué onda? Fuhgeddaboudit = forget about it (olvidate)."],
    ["I'm gonna grab a slice. You wanna come or what?", "Voy a comprar una porción de pizza. ¿Venís o qué?", ["Yeah, I wanna come!", "¡Sí, quiero ir!"], ["I don't eat slices of wood.", "No como porciones de madera."], "Gonna = going to. Wanna = want to. A slice = una porción de pizza."],
    ["That pizza was awesome, no cap. Catch ya later!", "Esa pizza estuvo genial, en serio. ¡Nos vemos!", ["For real! Catch you later!", "¡En serio! ¡Nos vemos!"], ["I don't have a cap.", "No tengo gorra."], "No cap = en serio, sin mentir. Catch ya later = nos vemos."],
  ]) });

// ---------- 6. Minijuegos del parque ----------
const MG_WORDS = () => { const base = ["APPLE", "TAXI", "BANK", "COFFEE", "PIZZA", "DOCTOR", "SCHOOL", "MONEY", "FRIEND", "PARK", "HOUSE", "TICKET", "WATER", "BREAD", "PHONE", "SHIRT"];
  const mine = Object.keys(S.phrases || {}).filter((p) => /^[a-z]{4,8}$/i.test(p)).map((p) => p.toUpperCase()); return [...new Set([...mine, ...base])]; };
const MG_ES = { APPLE: "manzana", TAXI: "taxi", BANK: "banco", COFFEE: "café", PIZZA: "pizza", DOCTOR: "médico", SCHOOL: "escuela", MONEY: "dinero", FRIEND: "amigo", PARK: "parque", HOUSE: "casa", TICKET: "boleto", WATER: "agua", BREAD: "pan", PHONE: "teléfono", SHIRT: "camisa" };
function mgWin(name, prize) { S.money += prize; sfx.coin?.(); gainXP(10); dailyTick(); S.mgWins = (S.mgWins || 0) + 1; toast(`🎉 ¡Ganaste ${name}! +$${prize}`); }
function openHangman() {
  const w = pick(MG_WORDS()); let used = [], lives = 6;
  const draw = () => {
    const shown = w.split("").map((c) => (used.includes(c) ? c : "_")).join(" "), won = !shown.includes("_"), lost = lives <= 0;
    quizBox(`<div class="l-head"><span>🎯 AHORCADO</span><span>${"❤️".repeat(Math.max(lives, 0))}</span></div>
      <h2 style="letter-spacing:6px;font-size:34px">${lost ? w.split("").join(" ") : shown}</h2><p class="small">Pista: ${MG_ES[w] ? `en español es “${MG_ES[w]}”` : "una palabra que ya escuchaste en la ciudad"}</p>
      <div class="chips">${"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((c) => `<button class="chip" data-c="${c}" ${used.includes(c) || won || lost ? "disabled" : ""}>${c}</button>`).join("")}</div>
      ${won ? `<p class="big-note">✅ ¡Muy bien! ${w}</p>` : lost ? `<p class="why">✘ Era <b>${w}</b>.</p>` : ""}${won || lost ? `<button id="mg-again">Otra</button> ` : ""}<button id="qz-exit" class="link">Salir</button>`);
    QZ = { mode: "mg" }; $("qz-exit").onclick = closeQuiz; if ($("mg-again")) $("mg-again").onclick = openHangman;
    $("quizbox").querySelectorAll(".chip[data-c]").forEach((b) => (b.onclick = () => guess(b.dataset.c)));
    if (won) { say(w.toLowerCase()); mgWin("el ahorcado", 3); }
  };
  const guess = (c) => { if (used.includes(c)) return; used.push(c); if (!w.includes(c)) { lives--; sfx.bad(); } else sfx.ok(); draw(); };
  HANG_KEY = (e) => { if (/^Key[A-Z]$/.test(e.code) && QZ?.mode === "mg" && $("quizbox").querySelector(`.chip[data-c="${e.code[3]}"]:not([disabled])`)) guess(e.code[3]); };
  draw();
}
let HANG_KEY = null;
addEventListener("keydown", (e) => { if (busy === "quiz" && HANG_KEY && QZ?.mode === "mg") HANG_KEY(e); }, true);
function openSearch() {
  const N = 9, words = shuffle(MG_WORDS().filter((w) => w.length <= N)).slice(0, 5), g = Array.from({ length: N }, () => Array(N).fill(""));
  const placed = [];
  words.forEach((w) => { for (let t = 0; t < 100; t++) { const dir = pick([[1, 0], [0, 1], [1, 1]]), x = Math.floor(Math.random() * (N - dir[0] * (w.length - 1))), y = Math.floor(Math.random() * (N - dir[1] * (w.length - 1)));
    if (w.split("").every((c, k) => !g[y + dir[1] * k][x + dir[0] * k] || g[y + dir[1] * k][x + dir[0] * k] === c)) { w.split("").forEach((c, k) => (g[y + dir[1] * k][x + dir[0] * k] = c)); placed.push({ w, cells: w.split("").map((_, k) => `${x + dir[0] * k},${y + dir[1] * k}`) }); break; } } });
  g.forEach((r) => r.forEach((c, i) => { if (!c) r[i] = String.fromCharCode(65 + Math.floor(Math.random() * 26)); }));
  let sel = [], found = [];
  const draw = () => {
    quizBox(`<div class="l-head"><span>🔎 SOPA DE LETRAS</span><span>${found.length}/${placed.length}</span></div>
      <p class="small">Tocá la primera y la última letra de cada palabra.</p><div class="ws">${g.map((r, y) => r.map((c, x) => { const k = `${x},${y}`; return `<button class="ws-c ${found.some((f) => f.cells.includes(k)) ? "got" : ""} ${sel.includes(k) ? "sel" : ""}" data-k="${k}">${c}</button>`; }).join("")).join("")}</div>
      <p>${placed.map((p) => `<span class="${found.includes(p) ? "done-w" : ""}">${p.w}${MG_ES[p.w] ? ` (${MG_ES[p.w]})` : ""}</span>`).join(" · ")}</p>
      ${found.length === placed.length ? `<p class="big-note">✅ ¡Encontraste todas!</p><button id="mg-again">Otra</button> ` : ""}<button id="qz-exit" class="link">Salir</button>`);
    QZ = { mode: "mg2" }; $("qz-exit").onclick = closeQuiz; if ($("mg-again")) $("mg-again").onclick = openSearch;
    $("quizbox").querySelectorAll(".ws-c").forEach((b) => (b.onclick = () => tap(b.dataset.k)));
  };
  const tap = (k) => {
    sel.push(k); if (sel.length < 2) return draw();
    const hit = placed.find((p) => !found.includes(p) && ((p.cells[0] === sel[0] && p.cells.at(-1) === sel[1]) || (p.cells[0] === sel[1] && p.cells.at(-1) === sel[0])));
    sel = []; if (hit) { found.push(hit); sfx.ok(); say(hit.w.toLowerCase()); if (found.length === placed.length) mgWin("la sopa de letras", 4); } else sfx.bad(); draw();
  };
  draw();
}
function openBingo() {
  const words = shuffle(MG_WORDS()).slice(0, 9); let calls = shuffle(words), marked = [], cur = null, miss = 0;
  const next = () => { cur = calls.shift(); if (cur) setTimeout(() => say(cur.toLowerCase()), 300); draw(); };
  const lines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  const bingo = () => lines.some((l) => l.every((i) => marked.includes(words[i])));
  const draw = () => {
    const win = bingo();
    quizBox(`<div class="l-head"><span>🎱 BINGO DE PALABRAS</span><span>Errores: ${miss}</span></div>
      <h2>${win ? "🎉 BINGO!" : `🔊 Escuchá y marcá la palabra <button class="mini" id="bg-rep">🔊 Otra vez</button>`}</h2>
      <div class="bingo">${words.map((w) => `<button class="bg-c ${marked.includes(w) ? "got" : ""}" data-w="${w}" ${win ? "disabled" : ""}>${w}</button>`).join("")}</div>
      ${win ? `<button id="mg-again">Otra</button> ` : ""}<button id="qz-exit" class="link">Salir</button>`);
    QZ = { mode: "mg3" }; $("qz-exit").onclick = closeQuiz; if ($("mg-again")) $("mg-again").onclick = openBingo; if ($("bg-rep")) $("bg-rep").onclick = () => say(cur.toLowerCase());
    $("quizbox").querySelectorAll(".bg-c").forEach((b) => (b.onclick = () => { if (b.dataset.w === cur) { marked.push(cur); sfx.ok(); if (bingo()) { mgWin("el bingo", 4); draw(); } else next(); } else { miss++; sfx.bad(); draw(); } }));
  };
  next();
}
npc4({ id: "gamer", map: "city", x: 17, y: 29, name: "Game Master Gabby", look: XL("girl"), voice: { pitch: 1.35, rate: 1.05 }, hasNew: (s) => !s.mgWins,
  start: () => "hi", nodes: { hi: { say: "Welcome to Game Corner! Which game do you want to play?", es: "¡Bienvenido al rincón de juegos! ¿A qué querés jugar?",
    options: [ok("Hangman, please!", "¡Al ahorcado!", null, () => setTimeout(openHangman, 50)), ok("Word search!", "¡Sopa de letras!", null, () => setTimeout(openSearch, 50)), ok("Bingo!", "¡Bingo!", null, () => setTimeout(openBingo, 50))] } } });

// ---------- 7. Día y noche ----------
const DAY_MIN = 24; // un día del juego = 24 minutos reales
function gameHour() { return ((Date.now() / 60000) % DAY_MIN) * (24 / DAY_MIN); }
const isNight = () => { const h = gameHour(); return h >= 20 || h < 6; };
const clockText = () => { const h = gameHour(), hh = Math.floor(h), mm = Math.floor((h % 1) * 60), ap = hh < 12 ? "AM" : "PM"; return `${((hh + 11) % 12) + 1}:${String(mm).padStart(2, "0")} ${ap}`; };
npc4({ id: "cinema", map: "city", x: 38, y: 31, name: "Movie Ticket Tom", look: XL("worker"), voice: { pitch: 0.95, rate: 1 }, hidden: () => !isNight(), hasNew: (s) => !s.movie,
  start: () => "hi", nodes: {
    hi: { say: "Good evening! Tonight's movie is “Space Cowboys”. Would you like a ticket? It's eight dollars.", es: "¡Buenas noches! La película de hoy es “Space Cowboys”. ¿Querés una entrada? Cuesta ocho dólares.",
      options: shuffle([ok("One ticket, please. And a large popcorn!", "Una entrada, por favor. ¡Y pochoclo grande!", "seat"), silly("I want to buy the movie.", "Quiero comprar la película.", "Ha ha, sorry, the movie isn't for sale!"), ok("No thanks, good night!", "No gracias, ¡buenas noches!")]) },
    seat: { say: "Here you go! Your seat is row F, number twelve. The movie starts in five minutes.", es: "¡Acá tenés! Tu asiento es fila F, número doce. La película empieza en cinco minutos.",
      options: shuffle([ok("Thanks! Row F, number twelve. Enjoy the show!", "¡Gracias! Fila F, número doce.", null, (s) => { if (s.money < 8) return toast("No te alcanza la plata 😅"); s.money -= 8; s.movie = (s.movie || 0) + 1; gainXP(15); popup(`<h2>🎬 Space Cowboys</h2><p>🍿 Viste la película. Palabras nuevas: <b>movie</b> (película), <b>seat</b> (asiento), <b>row</b> (fila), <b>popcorn</b> (pochoclo), <b>show</b> (función).</p>`); }),
        silly("Can I sit on the screen?", "¿Me puedo sentar en la pantalla?", "No, please! 😂")]) } } });
npc4({ id: "nightowl", map: "city", x: 37, y: 12, name: "Night Guard Nate", look: XL("police"), voice: { pitch: 0.8, rate: 0.9 }, hidden: () => !isNight(), hasNew: (s) => !s.nate,
  start: () => "hi", nodes: { hi: nodeQ("It's late! What are you doing out at this time of night?", "¡Es tarde! ¿Qué hacés afuera a esta hora de la noche?",
    ["I'm just going for a walk. I can't sleep.", "Estoy caminando un rato. No puedo dormir."], [["I am the moon.", "Soy la luna.", "Ha ha! Go home and get some sleep!"]], "tip", (s) => (s.nate = true)),
    tip: { say: "Be careful. Most stores are closed at night, but the movie theater is open until midnight.", es: "Cuidado. La mayoría de las tiendas cierran de noche, pero el cine abre hasta la medianoche.", options: [ok("Thanks for the tip! Good night!", "¡Gracias por el dato! ¡Buenas noches!")] } } });

// ---------- 8. Clima y pronóstico ----------
const WEATHERS = { sunny: ["☀️", "sunny", "soleado"], cloudy: ["☁️", "cloudy", "nublado"], rainy: ["🌧️", "rainy", "lluvioso"], snowy: ["❄️", "snowy", "nevando"], windy: ["💨", "windy", "ventoso"] };
function weather() {
  const dayN = Math.floor(Date.now() / 60000 / DAY_MIN);
  if (S.wDay !== dayN) { S.wDay = dayN; const opts = season() === "winter" ? ["snowy", "snowy", "cloudy", "sunny"] : season() === "summer" ? ["sunny", "sunny", "sunny", "rainy", "windy"] : ["sunny", "cloudy", "rainy", "rainy", "windy"]; S.weather = pick(opts); S.wQuiz = false; }
  return S.weather;
}
const DROPS = Array.from({ length: 140 }, (_, i) => [Math.random(), Math.random(), 0.5 + Math.random()]);
const _draw4 = draw;
draw = function () {
  _draw4();
  const W = canvas.width, H = canvas.height, t = performance.now(), wx = weather();
  if (S.map === "city") {
    if (wx === "rainy") { ctx.strokeStyle = "rgba(180,200,255,.55)"; ctx.lineWidth = 1.5; ctx.beginPath(); DROPS.forEach(([a, b, s]) => { const x = (a * W + t * 0.15 * s) % W, y = (b * H + t * 0.9 * s) % H; ctx.moveTo(x, y); ctx.lineTo(x - 3, y + 12); }); ctx.stroke(); ctx.fillStyle = "rgba(40,50,80,.15)"; ctx.fillRect(0, 0, W, H); }
    if (wx === "snowy") { ctx.fillStyle = "rgba(255,255,255,.85)"; DROPS.forEach(([a, b, s]) => { const x = (a * W + Math.sin(t / 900 + b * 9) * 20) % W, y = (b * H + t * 0.08 * s) % H; ctx.fillRect(x, y, 3, 3); }); }
    if (wx === "cloudy") { ctx.fillStyle = "rgba(60,70,90,.12)"; ctx.fillRect(0, 0, W, H); }
    if (wx === "windy") { ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = 2; DROPS.slice(0, 12).forEach(([a, b]) => { const x = (a * W + t * 0.6) % (W + 200) - 100, y = b * H; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 40, y - 8, x + 80, y); ctx.stroke(); }); }
    const h = gameHour(), dark = h >= 21 || h < 5 ? 0.55 : h >= 19 ? (h - 19) * 0.27 : h < 7 ? (7 - h) * 0.27 : 0;
    if (dark > 0) { ctx.fillStyle = `rgba(10,15,50,${dark})`; ctx.fillRect(0, 0, W, H); const g = ctx.createRadialGradient(W / 2, H / 2, 10, W / 2, H / 2, 170); g.addColorStop(0, `rgba(255,220,150,${dark * 0.5})`); g.addColorStop(1, "rgba(255,220,150,0)"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  }
  if (S.map === "h1" && S.pet) { ctx.setTransform(2, 0, 0, 2, 0, 0); dogDraw(Math.floor(performance.now() / 400) % 2, Math.round(PET_POS[0] * TS - camX4()), Math.round(PET_POS[1] * TS - camY4())); ctx.setTransform(1, 0, 0, 1, 0, 0); }
};
// cámara (misma cuenta que draw) para dibujar la mascota adentro de la casa
function camX4() { const m = MAPS[S.map]; return Math.round(m.w <= VW ? (m.w * TS - VW * TS) / 2 : Math.max(0, Math.min(S.x * TS - (VW * TS) / 2, m.w * TS - VW * TS))); }
function camY4() { const m = MAPS[S.map]; return Math.round(m.h <= VH ? (m.h * TS - VH * TS) / 2 : Math.max(0, Math.min(S.y * TS - (VH * TS) / 2, m.h * TS - VH * TS))); }
npc4({ id: "wendy", map: "city", x: 39, y: 25, name: "Weather Wendy", look: XL("sunhat"), voice: { pitch: 1.25, rate: 1.05 }, hasNew: (s) => !s.wQuiz,
  start: () => "fc", get nodes() {
    const w = WEATHERS[weather()], want = { sunny: "sunglasses", cloudy: "a jacket", rainy: "an umbrella", snowy: "a warm coat", windy: "a hat that stays on" }[weather()];
    const items = ["sunglasses", "an umbrella", "a warm coat"].filter((x) => x !== want).slice(0, 2);
    return { fc: { say: `Here's today's forecast: it's ${w[1]} ${w[0]}! What should you take with you today?`, es: `El pronóstico de hoy: está ${w[2]} ${w[0]}. ¿Qué deberías llevar hoy?`,
      options: shuffle([ok(`I should take ${want}.`, `Debería llevar ${want}.`, null, (s) => { if (!s.wQuiz) { s.wQuiz = true; s.money += 2; gainXP(10); toast("🌦️ ¡Bien pensado! +$2"); } }),
        ...items.map((x) => silly(`I should take ${x}.`, `Debería llevar ${x}.`, `Hmm, with ${w[1]} weather? I don't think so! 😄`))]) } };
  } });

// ---------- 9. Mascota ----------
const PET_POS = [9, 6.2];
npc4({ id: "paula", map: "city", x: 12, y: 10, name: "Pet Shelter Paula", look: XL("farmer"), voice: { pitch: 1.15, rate: 1 }, hasNew: (s) => !s.pet,
  start: (s) => (s.pet ? "visit" : "hi"), nodes: {
    hi: { say: "Hi! I run the animal shelter. This little puppy needs a home. Would you like to adopt him? It's fifteen dollars.", es: "¡Hola! Tengo el refugio de animales. Este cachorrito necesita un hogar. ¿Lo querés adoptar? Son quince dólares.",
      options: shuffle([ok("Yes! I'd love to adopt him!", "¡Sí! ¡Me encantaría adoptarlo!", "name"), silly("Can I eat him?", "¿Me lo puedo comer?", "WHAT?! No! 😱"), ok("Maybe later.", "Quizás más tarde.")]) },
    name: { say: "Wonderful! What's his name going to be?", es: "¡Genial! ¿Cómo se va a llamar?", options: ["Max", "Rocky", "Cookie"].map((nm) => ok(`His name is ${nm}!`, `¡Se llama ${nm}!`, null, (s) => {
      if (s.money < 15) return toast("Te faltan $ para adoptarlo 😅"); s.money -= 15; s.pet = nm; questDone(`🐶 ¡Adoptaste a ${nm}! Está esperándote en tu casa.`); })) },
    visit: { say: "How is your puppy doing? Remember to walk him every day!", es: "¿Cómo está tu cachorro? ¡Acordate de sacarlo a pasear todos los días!", options: [ok("He's doing great, thanks!", "¡Está genial, gracias!")] } } });
const PET_CMDS = [["Sit!", "¡Sentado!"], ["Stay!", "¡Quieto!"], ["Come here!", "¡Vení!"], ["Lie down!", "¡Echate!"], ["Shake!", "¡Dame la pata!"], ["Good boy!", "¡Buen chico!"], ["Fetch the ball!", "¡Traé la pelota!"]];
const petNpc = { id: "pet", map: "h1", x: PET_POS[0], y: PET_POS[1], dogSprite: true, name: "Mi perro", voice: { pitch: 1.6, rate: 1.2 }, hasNew: () => false, start: () => "hi",
  get nodes() { const [en, es] = pick(PET_CMDS), wr = shuffle(PET_CMDS.filter((c) => c[0] !== en)).slice(0, 2);
    return { hi: { say: `Woof woof! (${S.pet} te mira y mueve la cola. Decile: “${es}”)`, es: `${S.pet} quiere jugar. ¿Cómo se dice “${es}”?`,
      options: shuffle([ok(en, es, null, (s) => { s.petTricks = (s.petTricks || 0) + 1; gainXP(5); toast(`🐶 ¡${s.pet} lo hizo! (${s.petTricks} trucos)`); if (s.petTricks === 10) questDone(`🐶 ¡${s.pet} aprendió 10 trucos!`); }), ...wr.map(([e, x]) => silly(e, x, "Woof? 🐶 (no entendió…)"))]) } }; } };
const _interact4 = interact;
interact = function () {
  if (S.map === "h1" && S.pet && !busy && Math.hypot(S.x - (PET_POS[0] + 0.5), S.y - (PET_POS[1] + 0.5)) < 1.4) { petNpc.name = S.pet; return openDialog(petNpc, "hi"); }
  return _interact4();
};

// ---------- 10. Viaje a Nueva York ----------
const NY = [
  { who: "Airport Agent", look: XL("boss"), say: "Good morning! Can I see your passport and ticket, please?", es: "¡Buen día! ¿Me muestra su pasaporte y su pasaje, por favor?", good: ["Sure, here they are.", "Claro, acá están."], bad: ["I don't have a face.", "No tengo cara."] },
  { who: "Airport Agent", look: XL("boss"), say: "Would you like a window seat or an aisle seat?", es: "¿Prefiere ventanilla o pasillo?", good: ["A window seat, please.", "Ventanilla, por favor."], bad: ["I want to sit on the wing.", "Quiero ir sentado en el ala."] },
  { who: "Hotel Receptionist", look: XL("woman"), say: "Welcome to the Big Apple Hotel! Do you have a reservation?", es: "¡Bienvenido al Big Apple Hotel! ¿Tiene una reserva?", good: ["Yes, I have a reservation under my name.", "Sí, tengo una reserva a mi nombre."], bad: ["I am an apple.", "Soy una manzana."] },
  { who: "Subway Guy", look: XL("teen"), say: "You want to go to Times Square? Take the 1 train uptown, three stops.", es: "¿Querés ir a Times Square? Tomá el tren 1 hacia el norte, tres paradas.", good: ["Thanks! The 1 train, three stops.", "¡Gracias! El tren 1, tres paradas."], bad: ["I'll swim there.", "Voy nadando."] },
  { who: "Street Vendor", look: XL("chef"), say: "Hot dogs! Pretzels! What can I get you, buddy?", es: "¡Panchos! ¡Pretzels! ¿Qué te doy, amigo?", good: ["One hot dog with mustard, please.", "Un pancho con mostaza, por favor."], bad: ["Give me your cart.", "Dame tu carrito."] },
  { who: "Tourist Guide", look: XL("sunhat"), say: "That's the Statue of Liberty! Do you want me to take a picture of you?", es: "¡Esa es la Estatua de la Libertad! ¿Querés que te saque una foto?", good: ["Yes, please! Thank you so much!", "¡Sí, por favor! ¡Muchas gracias!"], bad: ["No, take a picture of the sea.", "No, sacale una foto al mar."] },
];
function nyScene(k) {
  const sc = NY[k]; if (!sc) { S.nyTrip = true; S.money += 10; questDone("🗽 ¡Volviste de Nueva York! Te traés un souvenir y +$10"); popup(`<h2>🗽 I ❤️ NY</h2><p>¡Sobreviviste a Nueva York hablando solo en inglés! Palabras del viaje: <b>passport, aisle, reservation, uptown, subway, pretzel</b>.</p>`); return; }
  const n = { id: "ny" + k, map: "city", x: 0, y: 0, name: `🗽 ${sc.who}`, look: sc.look, voice: { pitch: 1, rate: 1.05 }, hasNew: () => false,
    nodes: { s: { say: sc.say, es: sc.es, options: shuffle([ok(sc.good[0], sc.good[1], null, () => setTimeout(() => nyScene(k + 1), 300)), silly(sc.bad[0], sc.bad[1], "Excuse me?! 😳 Let's try that again.")]) } } };
  openDialog(n, "s");
}
npc4({ id: "agent", map: "city", x: 28, y: 31, name: "Travel Agent Tina", look: XL("woman"), voice: { pitch: 1.2, rate: 1 }, hasNew: (s) => s.diploma && !s.nyTrip,
  start: (s) => (!s.diploma ? "locked" : s.nyTrip ? "back" : "hi"), nodes: {
    locked: { say: "I sell trips to New York City! But first you need your English diploma from the mayor.", es: "¡Vendo viajes a Nueva York! Pero primero necesitás el diploma de inglés del alcalde.", options: [ok("Okay, I'll work on it!", "¡Bueno, me pongo a estudiar!")] },
    hi: { say: "Congratulations on your diploma! Are you ready for a trip to New York City? The ticket is thirty dollars.", es: "¡Felicitaciones por el diploma! ¿Listo para un viaje a Nueva York? El pasaje cuesta treinta dólares.",
      options: [ok("Yes! One ticket to New York, please!", "¡Sí! ¡Un pasaje a Nueva York, por favor!", null, (s) => { if (s.money < 30) return toast("Te faltan $ para el pasaje 😅"); s.money -= 30; setTimeout(() => nyScene(0), 400); }), ok("Not yet, thanks.", "Todavía no, gracias.")] },
    back: { say: "Welcome back! How was the Big Apple? Want to go again?", es: "¡Bienvenido! ¿Qué tal la Gran Manzana? ¿Querés volver?", options: [ok("It was amazing! Yes, let's go again!", "¡Increíble! ¡Sí, vamos otra vez!", null, (s) => { if (s.money < 30) return toast("Te faltan $ 😅"); s.money -= 30; setTimeout(() => nyScene(0), 400); }), ok("Maybe later!", "¡Más tarde!")] } } });

// ---------- 11. Informe semanal ----------
const CAT_NAME = (c) => (c === "chat" ? "Errores en el chat libre" : c === "otros" ? "Respuestas sin sentido / otros" : ERR_CATS.find((x) => x.id === c)?.name || c);
function openWeekly() {
  const days = [...Array(7)].map((_, k) => new Date(Date.now() - (6 - k) * 864e5).toDateString()), L = S.wlog || {};
  const rows = days.map((d) => ({ d, ...(L[d] || { ok: 0, bad: 0, words: 0, cats: {} }) })), tot = rows.reduce((a, r) => ({ ok: a.ok + r.ok, bad: a.bad + r.bad, words: a.words + r.words }), { ok: 0, bad: 0, words: 0 });
  const cats = {}; rows.forEach((r) => Object.entries(r.cats || {}).forEach(([c, n]) => (cats[c] = (cats[c] || 0) + n))); const top = Object.entries(cats).sort((a, b) => b[1] - a[1]).slice(0, 3);
  const max = Math.max(1, ...rows.map((r) => r.ok + r.bad)), pct = tot.ok + tot.bad ? Math.round((tot.ok / (tot.ok + tot.bad)) * 100) : 0;
  const DAYS = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
  quizBox(`<div class="l-head"><span>📊 INFORME SEMANAL</span><span>últimos 7 días</span></div>
    <div class="me-grid"><div><h2>Resumen</h2><p>✅ Respuestas bien: <b>${tot.ok}</b></p><p>✘ Errores: <b>${tot.bad}</b></p><p>🎯 Acierto: <b>${pct}%</b></p><p>📒 Palabras nuevas: <b>${tot.words}</b></p>
      <p>🔥 Racha: <b>${S.streak || 0}</b> días · Nivel <b>${cefr()}</b></p></div>
    <div><h2>Tus errores más comunes</h2>${top.length ? top.map(([c, n]) => `<div class="err"><b>${CAT_NAME(c)}</b> · ${n} vez/veces</div>`).join("") : "<p class='small'>¡Ningún error esta semana! 🌟</p>"}
      <p class="small">${top.length ? "💡 Repasalos con 🔁 Repasar (tecla R)." : ""}</p></div></div>
    <div class="week">${rows.map((r) => `<div class="wk"><div class="bar"><span class="b-ok" style="height:${(r.ok / max) * 100}%"></span><span class="b-bad" style="height:${(r.bad / max) * 100}%"></span></div><small>${DAYS[new Date(r.d).getDay()]}</small></div>`).join("")}</div>
    <p class="small">🟩 bien · 🟥 errores</p><button id="qz-exit" class="link">Cerrar</button>`);
  QZ = { mode: "week" }; $("qz-exit").onclick = closeQuiz;
}
const _openMyEnglish4 = openMyEnglish;
openMyEnglish = function () {
  _openMyEnglish4();
  const ex = $("me-exam"); if (!ex) return;
  ex.insertAdjacentHTML("afterend", ` <button id="me-week">📊 Informe semanal</button> <button id="me-dict">🎧 Dictado</button> <button id="me-verbs">🏋️ Verbos</button>`);
  $("me-week").onclick = () => { closeQuiz(); openWeekly(); }; $("me-dict").onclick = () => { closeQuiz(); openDictation(); }; $("me-verbs").onclick = () => { closeQuiz(); openVerbs(); };
};

// ---------- 12. Varias partidas guardadas ----------
const SLOT_KEY = "hc-slot", slotKey = (k) => (k === 1 ? SAVE_KEY : `${SAVE_KEY}-slot${k}`);
const curSlot = () => +(localStorage.getItem(SLOT_KEY) || 1);
function switchSlot(k) {
  const cur = curSlot(); if (k === cur) return;
  save(); localStorage.setItem(`${SAVE_KEY}-slot${cur}`, localStorage.getItem(SAVE_KEY) || "");
  const next = localStorage.getItem(`${SAVE_KEY}-slot${k}`); if (next) localStorage.setItem(SAVE_KEY, next); else localStorage.removeItem(SAVE_KEY);
  localStorage.setItem(SLOT_KEY, k); S.started = false; location.reload();
}
function slotLabel(k) { const raw = k === curSlot() ? localStorage.getItem(SAVE_KEY) : localStorage.getItem(`${SAVE_KEY}-slot${k}`); try { const d = JSON.parse(raw || "null"); return d && d.started ? `Nivel ${d.level || 1} · $${d.money ?? 0}${d.diploma ? " 🎓" : ""}` : "vacía"; } catch { return "vacía"; } }
(function slotUI() {
  const p = $("play"); if (!p) return;
  p.insertAdjacentHTML("beforebegin", `<p class="slots">💾 Partida: ${[1, 2, 3].map((k) => `<button class="slot ${k === curSlot() ? "on" : ""}" data-k="${k}">${k}<small>${slotLabel(k)}</small></button>`).join(" ")}</p>`);
  document.querySelectorAll(".slot").forEach((b) => (b.onclick = () => switchSlot(+b.dataset.k)));
})();

// ---------- HUD: reloj y clima ----------
const _hud4 = hud;
hud = function () {
  _hud4();
  let c = $("clock4"); if (!c) { c = document.createElement("span"); c.id = "clock4"; c.className = "clock4"; document.querySelector(".hud-right")?.prepend(c); }
  c.textContent = `${isNight() ? "🌙" : "🕐"} ${clockText()} ${WEATHERS[weather()][0]}`;
};
setInterval(() => { if (S.started && !busy) hud(); }, 5000);
addEventListener("keydown", (e) => { if (busy || !S.started) return; if (e.code === "KeyG") openDictation(); });

// ---------- El diploma pide las 10 lecciones ----------
{
  const mayor = NPCS.find((n) => n.id === "mayor"), st = mayor.start, hn = mayor.hasNew;
  const early = (s) => s.keysBack && s.tourist && !s.diploma && !lessonDone(s, "l10");
  mayor.start = (s) => (early(s) ? "study" : st(s));
  mayor.hasNew = (s) => !early(s) && hn(s);
  mayor.nodes.study = { say: "Thank you for helping our city! Your diploma is almost ready. First, finish all ten lessons with Ms. Johnson.", es: "¡Gracias por ayudar a la ciudad! Tu diploma está casi listo. Primero terminá las diez lecciones con la señora Johnson.",
    options: [ok("Okay, I'll finish my lessons!", "¡Bueno, voy a terminar mis lecciones!"), silly("I don't like lessons. Give me the diploma!", "No me gustan las lecciones. ¡Dame el diploma!", "Ha ha! Nice try! 😄 Study first!")] };
}
// ---------- Misiones extra (después del diploma) ----------
QUESTS.push(
  { text: "⭐ Extra: aprobá el examen de nivel A2 (📈 MI INGLÉS)", done: (s) => !!s.cert?.A2 },
  { text: "⭐ Extra: resolvé el misterio del trofeo (Detective Grey)", done: (s) => !!s.mystSolved },
  { text: "⭐ Extra: terminá la historia del banco (Reporter Rita, un capítulo por día)", done: (s) => (s.story || 0) >= CHAPTERS.length },
  { text: "⭐ Extra: adoptá un perro (Pet Shelter Paula)", done: (s) => !!s.pet },
  { text: "⭐ Extra: aprendé los modismos de Tex y Vinny", done: (s) => s.slang_tex && s.slang_vinny },
  { text: "⭐ Extra: ganá un minijuego (Game Master Gabby, en el parque)", done: (s) => (s.mgWins || 0) >= 1 },
  { text: "⭐ Extra: viajá a Nueva York (Travel Agent Tina)", done: (s) => !!s.nyTrip },
  { text: "⭐ Extra: aprobá el examen de nivel B1", done: (s) => !!s.cert?.B1 },
);
NPCS.push(...FUN_NPCS4);

// ---------- Voces más naturales ----------
// Prioriza las voces "Natural"/"Online" (Edge) y "Google" (Chrome); a cada personaje le toca una voz propia
// (de hombre o de mujer según su tono) en lugar de deformar una sola voz con pitch.
const VF = /Aria|Jenny|Michelle|Emma|Ava|Ana|Sonia|Libby|Zira|Samantha|Female|Google US English/i;
const VM = /Guy|Christopher|Eric|Roger|Steffan|Andrew|Brian|Ryan|David|Mark|Male|Daniel|Alex/i;
function voiceScore(v) { return (/Natural|Online|Neural/i.test(v.name) ? 100 : 0) + (/Google/i.test(v.name) ? 50 : 0) + (v.lang === "en-US" ? 10 : v.lang.startsWith("en") ? 5 : -999); }
function enVoices() { return speechSynthesis.getVoices().filter((v) => v.lang.startsWith("en")).sort((a, b) => voiceScore(b) - voiceScore(a)); }
pickVoice = function () { const vs = enVoices(); VOICE = vs.find((v) => v.name === S.voiceName) || vs[0] || null; };
if ("speechSynthesis" in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
const VCACHE = new Map();
function voiceFor(v) {
  const all = enVoices(); if (!all.length) return null;
  const best = voiceScore(all[0]), top = all.filter((x) => voiceScore(x) >= best - 10); // solo las de mejor calidad
  if (!v || v.pitch == null || S.voiceName) return VOICE;
  const key = `${v.pitch}|${v.rate}`; if (VCACHE.has(key)) return VCACHE.get(key);
  const female = v.pitch >= 1.1, pool = top.filter((x) => (female ? VF.test(x.name) : VM.test(x.name) && !VF.test(x.name)));
  const list = pool.length ? pool : top, h = [...key].reduce((a, c) => a * 31 + c.charCodeAt(0), 7) >>> 0;
  const out = list[h % list.length]; VCACHE.set(key, out); return out;
}
say = function (text, voice = {}, queue = false) {
  if (!("speechSynthesis" in window)) return;
  if (!queue) speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/[^\p{L}\p{N}\s.,!?'’$-]/gu, ""));
  u.lang = "en-US"; const vv = voiceFor(voice); if (vv) u.voice = vv;
  const natural = vv && /Natural|Online|Neural|Google/i.test(vv.name);
  u.pitch = natural ? 1 : Math.min(1.15, Math.max(0.9, voice.pitch || 1)); // casi sin deformar
  u.rate = Math.min(1.1, Math.max(0.8, (voice.rate || 1) * 0.95));
  speechSynthesis.speak(u);
};
function openVoices() {
  const vs = enVoices(), good = vs.some((v) => voiceScore(v) >= 100);
  quizBox(`<div class="l-head"><span>🔊 VOCES</span><span>${vs.length} voces en inglés</span></div>
    ${good ? "<p>✅ Tenés voces naturales instaladas.</p>" : "<p class='why'>⚠️ Este navegador solo tiene voces robóticas. Abrí el juego en <b>Microsoft Edge</b> para tener voces naturales gratis (Aria, Jenny, Guy…), o en <b>Chrome</b> para la voz de Google.</p>"}
    <p><label><input type="radio" name="vz" value="" ${!S.voiceName ? "checked" : ""}> 🎭 Automático: una voz distinta para cada personaje</label></p>
    ${vs.map((v) => `<p><label><input type="radio" name="vz" value="${v.name}" ${S.voiceName === v.name ? "checked" : ""}> ${v.name}${voiceScore(v) >= 100 ? " ⭐" : ""}</label> <button class="mini" data-v="${v.name}">▶</button></p>`).join("")}
    <button id="qz-exit">Listo</button>`);
  QZ = { mode: "voices" }; $("qz-exit").onclick = closeQuiz;
  $("quizbox").querySelectorAll("input[name=vz]").forEach((r) => (r.onchange = () => { S.voiceName = r.value || undefined; pickVoice(); VCACHE.clear(); save(); say("Hi! Welcome to Hello City. How are you today?"); }));
  $("quizbox").querySelectorAll("button[data-v]").forEach((b) => (b.onclick = () => { const u = new SpeechSynthesisUtterance("Hi! Welcome to Hello City. How are you today?"); u.voice = vs.find((v) => v.name === b.dataset.v); u.lang = "en-US"; speechSynthesis.cancel(); speechSynthesis.speak(u); }));
}
addHudButton("btn-voice", "🔊", "Voces", openVoices);

// ---------- Aula nueva (hoja assets/propio/aula.webp) ----------
const AULA = new Image(); AULA.src = "assets/propio/aula.webp";
const AU = { pillar: [16, 12, 104, 288], wall: [128, 12, 356, 296], wall2: [376, 12, 608, 296], doorw: [760, 112, 930, 296], wood: [128, 206, 356, 296],
  win: [32, 324, 192, 512], floor: [422, 334, 586, 502], rug: [616, 332, 788, 512], board: [808, 324, 1512, 540],
  flag: [28, 544, 148, 728], map: [180, 552, 360, 724], clock: [412, 572, 552, 708], plant1: [580, 572, 704, 716], plant2: [716, 572, 816, 728],
  shelf: [1312, 560, 1520, 948], tdesk: [812, 652, 1272, 936], sdesk: [488, 752, 664, 952] };
const au = (c, k, x, y, w, h) => { const [a, b, r, d] = AU[k]; c.drawImage(AULA, a, b, r - a, d - b, x, y, w, h); };
// muebles que pueden quedar delante del jugador: [pieza, x, y, w, h, fila de la base]
function aulaProps() {
  const P = [["tdesk", 5 * 16 - 2, 33, 52, 32, 4], ["shelf", 12 * 16 - 1, 4 * 16 + 6, 18, 42, 7], ["plant1", 16 + 1, 2 * 16 - 4, 15, 19, 3], ["plant2", 12 * 16 + 1, 2 * 16 - 5, 14, 20, 3], ["flag", 16 + 2, 7 * 16 - 6, 13, 22, 9]];
  [5, 7].forEach((r) => [2, 4, 6, 8, 10].forEach((c) => P.push(["sdesk", c * 16 - 1, r * 16 - 4, 18, 22, r + 1.4])));
  return P;
}
function paintAula(m) {
  const c = m.canvas.getContext("2d"); c.setTransform(2, 0, 0, 2, 0, 0); c.imageSmoothingQuality = "high";
  const W = m.w * 16, H = m.h * 16;
  c.fillStyle = "#2a2233"; c.fillRect(0, 0, W, H);
  for (let y = 32; y < H - 16; y += 24) for (let x = 16; x < W - 16; x += 24) au(c, "floor", x, y, 24, 24); // piso
  for (let x = 16; x < W - 16; x += 32) au(c, (x / 32) % 2 < 1 ? "wall" : "wall2", x, 0, 32, 32); // pared del fondo
  au(c, "board", 3 * 16 + 4, -1, 120, 34); // pizarrón
  au(c, "win", 19, 3, 22, 26); au(c, "win", W - 16 - 25, 3, 22, 26); au(c, "clock", 173, 5, 11, 11);
  for (let x = 16; x < W - 16; x += 40) au(c, "wood", x, H - 16, 40, 16); // pared de adelante
  au(c, "floor", 6 * 16, H - 16, 16, 16); au(c, "doorw", 6 * 16 - 3, H - 18, 22, 18); // puerta
  // paredes laterales
  [0, W - 16].forEach((x) => { c.fillStyle = "#e9d3c2"; c.fillRect(x, 0, 16, H); c.fillStyle = "#c7a58e"; c.fillRect(x === 0 ? 13 : x, 0, 3, H); au(c, "pillar", x, 0, 16, 34); });
  au(c, "rug", 5 * 16 + 2, 4 * 16 + 2, 44, 13); // alfombra frente al escritorio
  aulaProps().forEach(([k, x, y, w, h]) => au(c, k, x, y, w, h));
  // choques nuevos: biblioteca y bandera
  m.grid[5][12] = "q"; m.grid[6][12] = "q"; m.grid[8][1] = "q";
}
const _buildMaps4 = buildMaps;
buildMaps = function () { _buildMaps4(); if (AULA.complete && AULA.naturalWidth && MAPS.school) paintAula(MAPS.school); };
AULA.onload = () => { if (MAPS.school) buildMaps(); };
// los muebles que están más abajo que el jugador se vuelven a dibujar encima (así pasa por detrás)
const _draw4b = draw;
draw = function () {
  _draw4b();
  if (S.map !== "school" || !AULA.naturalWidth) return;
  const ox = camX4(), oy = camY4(), feet = S.y;
  ctx.setTransform(2, 0, 0, 2, 0, 0);
  aulaProps().forEach(([k, x, y, w, h, base]) => { if (base > feet + 0.2 && y / 16 < feet + 0.1 && Math.abs(x / 16 + w / 32 - S.x) < 1.6) au(ctx, k, x - ox, y - oy, w, h); });
  ctx.setTransform(1, 0, 0, 1, 0, 0);
};

// ---------- La profesora sentada detrás del escritorio ----------
{
  const t = NPCS.find((n) => n.id === "teacher"); if (t) { t.y = 2.2; t.x = 6; }
  const _draw4c = draw;
  draw = function () {
    _draw4c();
    if (S.map !== "school" || !AULA.naturalWidth) return;
    const ox = camX4(), oy = camY4(), [, x, y, w, h] = aulaProps()[0], sc = h / (936 - 652), top = (735 - 652) * sc;
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    // solo la parte de la mesa (sin la silla), así se ve la profe sentada detrás
    ctx.drawImage(AULA, 812, 735, 460, 936 - 735, x - ox, y + top - oy, w, h - top);
    // si el jugador está delante del escritorio, lo volvemos a dibujar encima
    if (!S.inCar && S.y >= 3.9 && S.y < 5.2 && Math.abs(S.x - 6.5) < 2.4) drawChar(charSpr(playerLook()), S.dir, moving ? 1 + (Math.floor(walkT / 140) % 2) : 0, Math.round(S.x * TS - 6 - ox), Math.round(S.y * TS - 15 - oy));
    ctx.setTransform(1, 0, 0, 1, 0, 0);
  };
  // se puede hablar con ella desde adelante del escritorio
  const _nearNpc4 = nearNpc;
  nearNpc = function () {
    const n = _nearNpc4(); if (n || S.map !== "school" || !t) return n;
    return S.y > 3.6 && S.y < 4.9 && S.x > 4.6 && S.x < 8.4 && S.dir === "up" ? t : null;
  };
}

// ---------- Botones de la barra: solo ícono, con nombre al pasar el mouse ----------
function iconizeHud() {
  document.querySelectorAll("#hud .hud-right button").forEach((b) => {
    if (b.dataset.iz === b.textContent) return;
    const txt = b.textContent.trim(), m = txt.match(/^(\S+)\s*(.*)$/) || [, txt, ""], icon = m[1], rest = m[2];
    const num = rest.match(/^\d+$/) ? rest : "", tag = !num && /^[ABC][12]/.test(rest) ? rest.split(" ")[0] : "";
    const tips = { "btn-quests": "Misiones (Q)", "btn-dict": "Frases (F)", "btn-medals": "Logros (L)", "btn-subs": rest || "Subtítulos (T)", "btn-eng": "Mi inglés (I)", "btn-phone": "Teléfono (P)", "btn-listen": "Modo escucha", "btn-voice": "Voces", "btn-album": "Álbum (B)" };
    b.innerHTML = `${icon}${num ? `<span class="cnt">${num}</span>` : ""}${tag ? `<span class="tag">${tag}</span>` : ""}<span class="lbl">${rest}</span>`;
    b.dataset.tip = tips[b.id] || rest || b.title; b.removeAttribute("title"); b.dataset.iz = b.textContent;
  });
}
const _hud4b = hud;
hud = function () { _hud4b(); iconizeHud(); };
iconizeHud();
new MutationObserver(() => iconizeHud()).observe(document.querySelector(".hud-right"), { childList: true });
addEventListener("load", iconizeHud);

// ---------- Tutorial guiado ----------
const TUT = [
  { sel: null, t: "👋 ¡Bienvenido a Hello City!", d: "Vas a vivir en una ciudad de Estados Unidos donde todos hablan inglés. Aprendés hablando con la gente, haciendo lecciones y ayudando a los vecinos. Te muestro cómo funciona en 1 minuto." },
  { sel: "#screen", t: "🚶 Caminar", d: "Usá las <b>flechas</b> o <b>W A S D</b> para caminar. Entrás a los edificios caminando hasta su puerta." },
  { sel: "#screen", t: "💬 Hablar con la gente", d: "Acercate a alguien y apretá <b>ESPACIO</b>. Elegí tu respuesta con <b>1, 2 o 3</b> (o con el mouse). Si respondés algo sin sentido… ¡pasan cosas graciosas! Las personas con <b>!</b> arriba tienen algo nuevo para vos." },
  { sel: ".hud-left", t: "💰 Plata y nivel", d: "Arriba a la izquierda ves tu <b>plata</b> (para comprar, viajar y pagar cosas) y tu <b>nivel</b>. Cada respuesta correcta te da experiencia. 🔥 es tu racha de respuestas seguidas bien." },
  { sel: "#goal", t: "🎯 Tu misión", d: "Acá siempre está <b>lo que tenés que hacer ahora</b>. Si no sabés qué hacer, mirá esta línea." },
  { sel: "#btn-quests", t: "📋 Misiones (Q)", d: "Tu historia, capítulo por capítulo: casa, compras, banco, trabajo, hospital, bar, taller y municipalidad. Cada capítulo abre un lugar nuevo." },
  { sel: "#btn-dict", t: "📖 Frases (F)", d: "Todas las frases en inglés que ya usaste, con su traducción. Es tu diccionario personal." },
  { sel: "#btn-medals", t: "🏅 Logros (L)", d: "Tus medallas y la <b>ropa</b> que vas desbloqueando para tu personaje." },
  { sel: "#btn-eng", t: "📈 Mi inglés (I)", d: "Tu nivel de inglés real (A1, A2, B1…), tu <b>cuaderno de errores</b>, el <b>repaso</b> de lo que te costó, exámenes, dictado, verbos y tu informe semanal." },
  { sel: "#btn-phone", t: "📱 Teléfono (P)", d: "Tus amigos te mandan mensajes en inglés. Cuando aparece un número rojo, tenés mensajes para contestar." },
  { sel: "#btn-listen", t: "👂 Modo escucha", d: "Para entrenar el oído: el texto aparece borroso y tenés que entender lo que dicen. Da XP extra." },
  { sel: "#btn-voice", t: "🔊 Voces", d: "Elegí cómo suenan los personajes. Las mejores voces son las de <b>Microsoft Edge</b>." },
  { sel: "#btn-album", t: "📒 Álbum (B)", d: "Las palabras nuevas se pegan en tu álbum. ¡Completá páginas para ganar premios!" },
  { sel: "#btn-subs", t: "💬 Subtítulos (T)", d: "Con subtítulos ves la traducción en español. Sin subtítulos es más difícil, pero ganás <b>x1.5 XP</b>." },
  { sel: ".clock4", t: "🕐 Hora y clima", d: "En la ciudad pasa el tiempo: de noche abren otros lugares (¡el cine!) y el clima cambia cada día." },
  { sel: null, t: "🎓 ¡A jugar!", d: "Empezá hablando con la profesora <b>Ms. Johnson</b>, que te va a dar tu primera lección. Si te olvidás de algo, tocá <b>❓</b> arriba para ver este tutorial otra vez. ¡Mucha suerte!" },
];
let TI = -1, TUT_END = null;
function tutEls() {
  let ov = $("tut-ov"); if (ov) return ov;
  ov = document.createElement("div"); ov.id = "tut-ov"; ov.innerHTML = `<div id="tut-hole"></div><div id="tut-card"></div>`; document.body.appendChild(ov); return ov;
}
function startTutorial(onEnd) { TUT_END = onEnd || null; TI = 0; busy = "tut"; tutEls().classList.remove("hidden"); showTut(); }
function endTutorial() { $("tut-ov")?.classList.add("hidden"); TI = -1; busy = null; S.tutDone = true; save(); const f = TUT_END; TUT_END = null; f?.(); }
function showTut() {
  const st = TUT[TI], hole = $("tut-hole"), card = $("tut-card"), el = st.sel && document.querySelector(st.sel);
  if (st.sel && !el) { TI++; return TI < TUT.length ? showTut() : endTutorial(); }
  if (el) { const r = el.getBoundingClientRect(), p = 6; Object.assign(hole.style, { display: "block", left: r.left - p + "px", top: r.top - p + "px", width: r.width + p * 2 + "px", height: r.height + p * 2 + "px" }); }
  else Object.assign(hole.style, { display: "block", left: innerWidth / 2 + "px", top: innerHeight / 2 + "px", width: "0px", height: "0px" });
  card.innerHTML = `<div class="tut-step">${TI + 1} / ${TUT.length}</div><h3>${st.t}</h3><p>${st.d}</p>
    <div class="tut-nav"><button id="tut-skip" class="link">Saltar tutorial</button><span>${TI ? `<button id="tut-prev" class="tut-sec">◀</button>` : ""}<button id="tut-next">${TI === TUT.length - 1 ? "¡Empezar!" : "Siguiente ▶"}</button></span></div>`;
  // ubicar la tarjeta: debajo del elemento, o centrada
  const cw = 380; card.style.width = cw + "px";
  if (el && st.sel !== "#screen") { const r = el.getBoundingClientRect(); card.style.left = Math.max(12, Math.min(innerWidth - cw - 12, r.left + r.width / 2 - cw / 2)) + "px"; card.style.top = r.bottom + 16 + "px"; card.style.transform = "none"; }
  else { card.style.left = "50%"; card.style.top = "50%"; card.style.transform = "translate(-50%,-50%)"; }
  $("tut-next").onclick = () => { TI++; TI < TUT.length ? showTut() : endTutorial(); };
  $("tut-skip").onclick = endTutorial; if ($("tut-prev")) $("tut-prev").onclick = () => { TI--; showTut(); };
  $("tut-next").focus();
}
addEventListener("keydown", (e) => {
  if (busy !== "tut") return; e.stopImmediatePropagation(); e.preventDefault();
  if (["Enter", "Space", "ArrowRight"].includes(e.code)) $("tut-next")?.click();
  if (e.code === "ArrowLeft") $("tut-prev")?.click();
  if (e.code === "Escape") endTutorial();
}, true);
addEventListener("resize", () => { if (TI >= 0) showTut(); });
// primera vez: el tutorial va antes de hablar con la profesora
$("play").onclick = () => {
  if (S.tutDone) return startGame();
  $("intro").classList.add("hidden"); hud(); setTimeout(() => startTutorial(startGame), 300);
};
addHudButton("btn-help", "❓", "Tutorial", () => startTutorial());
