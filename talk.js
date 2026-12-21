// =============== Charlas sin IA ===============
// Conversaciones guionadas: el personaje habla, el jugador contesta con sus palabras (o por micrófono)
// y se reconoce la respuesta por palabras clave. Si no se entiende, se muestran ejemplos para tocar.
const TALK_ORDER = ["Pre-A1", "A1", "A2", "B1", "B2", "C1"];
const TALKS = [
  { id: "t_hello", lvl: "Pre-A1", who: "☕ Sam (barista)", title: "Saludar y presentarte", turns: [
    { say: "Hi there! Welcome to the coffee shop. How are you today?", ok: [/\b(fine|good|great|ok|okay|well|not bad|tired|happy)\b/], hint: ["I'm fine, thanks.", "I'm good, and you?"], re: "Glad to hear it!" },
    { say: "I'm Sam. What's your name?", ok: [/\b(my name is|i'm|i am|call me)\b/, /^[a-z]+$/], hint: ["My name is Ana.", "I'm Leo."], re: "Nice to meet you!" },
    { say: "Where are you from?", ok: [/\b(from|argentina|mexico|spain|chile|uruguay|colombia|peru)\b/], hint: ["I'm from Argentina.", "I'm from Buenos Aires."], re: "Oh, cool! Welcome to Hello City." },
    { say: "What would you like to drink?", ok: [/\b(coffee|tea|latte|water|juice|cappuccino|espresso|hot chocolate|milk)\b/], hint: ["A coffee, please.", "I'd like a tea, please."], re: "Coming right up!" },
    { say: "Here you go. Have a nice day!", ok: [/\b(thank|thanks|bye|you too|see you)\b/], hint: ["Thank you! You too.", "Thanks, bye!"], re: "Bye! 👋" },
  ] },
  { id: "t_shop", lvl: "A1", who: "🛒 Wendy (tienda)", title: "Comprar en la tienda", turns: [
    { say: "Hello! Can I help you?", ok: [/\b(yes|looking for|i need|i want|i'd like|do you have)\b/], hint: ["Yes, I'm looking for apples.", "Do you have bread?"], re: "Sure, let me see." },
    { say: "How many do you need?", ok: [/\b(one|two|three|four|five|six|ten|a dozen|\d+|some|a few)\b/], hint: ["Three, please.", "Two, please."], re: "Okay, here they are." },
    { say: "Anything else?", ok: [/\b(no|yes|that's all|that's it|and|also|milk|water)\b/], hint: ["No, that's all.", "Yes, a bottle of water."], re: "Alright." },
    { say: "That's five dollars. Cash or card?", ok: [/\b(cash|card|credit|debit)\b/], hint: ["Card, please.", "Cash."], re: "Perfect, thank you." },
    { say: "Here's your receipt. Have a good one!", ok: [/\b(thank|thanks|bye|you too)\b/], hint: ["Thanks! You too.", "Thank you, bye!"], re: "See you! 👋" },
  ] },
  { id: "t_way", lvl: "A2", who: "🧭 Jake (en la calle)", title: "Pedir y entender direcciones", turns: [
    { say: "Hey, you look lost. Can I help?", ok: [/\b(where is|where's|how (do|can) i get|looking for|find)\b/], hint: ["Where is the library?", "How do I get to the park?"], re: "Oh, that's easy." },
    { say: "Go straight two blocks and turn left. Did you get that?", ok: [/\b(yes|yeah|got it|straight|left|repeat|again|sorry|slowly)\b/], hint: ["Yes, straight and then left.", "Sorry, can you repeat that?"], re: "Straight two blocks, then left. You can't miss it." },
    { say: "Are you new in town?", ok: [/\b(yes|no|i (just )?(arrived|moved|came)|i've been|weeks?|days?|months?)\b/], hint: ["Yes, I arrived last week.", "No, I've been here for a month."], re: "Welcome! It's a nice place." },
    { say: "What did you do yesterday?", ok: [/\b(went|visited|saw|watched|played|stayed|worked|studied|had|ate|walked|met)\b/], hint: ["I went to the beach.", "I stayed home and watched a movie."], re: "Sounds fun!" },
    { say: "Well, good luck finding it!", ok: [/\b(thank|thanks|appreciate|bye)\b/], hint: ["Thanks a lot for your help!", "Thank you, bye!"], re: "Anytime! 👋" },
  ] },
  { id: "t_doctor", lvl: "A2", who: "🩺 Dr. Lee (consultorio)", title: "Ir al médico", turns: [
    { say: "Good morning. What seems to be the problem?", ok: [/\b(i have|i've got|hurts?|pain|ache|sick|fever|cough|cold|feel)\b/], hint: ["I have a headache.", "My stomach hurts."], re: "I see." },
    { say: "How long have you felt like this?", ok: [/\b(since|for|days?|weeks?|yesterday|hours?|morning|two|three)\b/], hint: ["For two days.", "Since yesterday."], re: "Okay." },
    { say: "Are you taking any medicine?", ok: [/\b(no|yes|aspirin|ibuprofen|nothing|pills?|medicine)\b/], hint: ["No, I'm not.", "Yes, I took an aspirin."], re: "Good to know." },
    { say: "You should rest and drink a lot of water. Any questions?", ok: [/\b(no|yes|should|can i|how (often|many)|when|work|school)\b/], hint: ["Can I go to work?", "No, thank you, doctor."], re: "Take it easy for a couple of days." },
  ] },
  { id: "t_plans", lvl: "B1", who: "🏠 Rita (vecina)", title: "Hacer planes y opinar", turns: [
    { say: "Hi! Got any plans for the weekend?", ok: [/\b(going to|gonna|will|i'll|planning|might|maybe|i'm (visiting|meeting|staying|working))\b/], hint: ["I'm going to visit my family.", "I might go to the movies."], re: "Nice!" },
    { say: "Do you want to come to the park with us on Sunday?", ok: [/\b(sure|yes|i'd love|sounds good|great|sorry|can't|maybe|what time)\b/], hint: ["Sure, I'd love to!", "Sorry, I can't. Maybe next time."], re: "Okay, I'll let you know the time." },
    { say: "What do you think of Hello City so far?", ok: [/\b(i think|i like|i love|i don't|it's|in my opinion|nice|beautiful|quiet|friendly|boring)\b/], hint: ["I think it's really nice.", "I like it, but it's a bit quiet."], re: "I agree, it grows on you." },
    { say: "If you could live anywhere, where would you live?", ok: [/\b(i would|i'd|would live|by the|near the)\b/], hint: ["I'd live near the beach.", "I would live in New York."], re: "Good choice!" },
    { say: "Anyway, I have to go. See you!", ok: [/\b(see you|bye|take care|later|have a)\b/], hint: ["See you, take care!", "Bye, have a good one!"], re: "Bye! 👋" },
  ] },
  { id: "t_complain", lvl: "B1", who: "🏨 Recepción del hotel", title: "Quejarte con educación", turns: [
    { say: "Good evening. How can I help you?", ok: [/\b(problem|issue|doesn't work|isn't working|broken|not working|complain|wrong)\b/], hint: ["There's a problem with my room.", "The air conditioning isn't working."], re: "Oh, I'm so sorry to hear that." },
    { say: "Could you tell me what exactly happened?", ok: [/\b(when i|it|the|was|is|didn't|doesn't|there (is|was))\b/], hint: ["When I arrived, the room wasn't clean.", "The shower doesn't have hot water."], re: "I understand. That shouldn't happen." },
    { say: "We can move you to another room or give you a discount. Which would you prefer?", ok: [/\b(prefer|rather|another room|discount|move|change)\b/], hint: ["I'd prefer another room, please.", "I'd rather have a discount."], re: "No problem, I'll take care of it right away." },
    { say: "Is there anything else I can do for you?", ok: [/\b(no|yes|that's all|thank|could you|can you)\b/], hint: ["No, that's all. Thank you.", "Could you send someone to help with my bags?"], re: "Have a pleasant stay." },
  ] },
  { id: "t_interview", lvl: "B2", who: "💼 Ms. Carter (entrevista)", title: "Entrevista de trabajo", turns: [
    { say: "Thanks for coming in. Could you tell me a little about yourself?", ok: [/\b(i've|i have|i'm|i am|worked|experience|studied|years?)\b/], hint: ["I've worked in marketing for three years.", "I'm a designer and I've studied communication."], re: "Interesting." },
    { say: "Why do you want to work with us?", ok: [/\b(because|i'd like|i would|interested|opportunity|grow|learn|company|team)\b/], hint: ["Because I'd like to grow in a creative team.", "I'm interested in your projects and I'd love to learn."], re: "That's a good reason." },
    { say: "Tell me about a time you had a problem at work. How did you deal with it?", ok: [/\b(once|when|had to|managed|solved|decided|realized|so i|in the end)\b/], hint: ["Once we missed a deadline, so I organized the team and we managed to finish.", "When a client was unhappy, I listened and solved the problem."], re: "Great example." },
    { say: "If you were offered the job, when could you start?", ok: [/\b(could|would|start|next|week|month|immediately|right away|two weeks)\b/], hint: ["I could start next month.", "I would be able to start in two weeks."], re: "Perfect." },
    { say: "Do you have any questions for me?", ok: [/\b(what|how|when|is there|are there|could you|yes|no)\b/], hint: ["What would a typical day look like?", "When will I hear back from you?"], re: "We'll be in touch soon. Thank you!" },
  ] },
  { id: "t_debate", lvl: "C1", who: "🎙️ Mayor Brown", title: "Debatir con matices", turns: [
    { say: "Some people say we should close Main Street to cars. Where do you stand?", ok: [/\b(i'd say|i think|i believe|in my view|personally|i'm (all )?for|against|on the fence|it depends)\b/], hint: ["Personally, I'm all for it, as long as there's good public transport.", "I'm on the fence, to be honest."], re: "Hmm, fair enough." },
    { say: "But the shop owners are worried they'll lose customers.", ok: [/\b(although|however|that said|on the other hand|might|could|worth|admittedly|while)\b/], hint: ["That said, it might actually bring more people walking by.", "Admittedly, it could be risky at first."], re: "That's a thoughtful point." },
    { say: "What would you have done differently with the last city budget?", ok: [/\b(would have|i'd have|should have|could have|if i had)\b/], hint: ["I would have invested more in parks.", "If I had been in charge, I'd have spent more on schools."], re: "Hindsight is twenty-twenty, isn't it?" },
    { say: "Not only do you have opinions, you explain them well. Ever thought of running for office?", ok: [/\b(never|not really|maybe|who knows|i might|no way|haha|definitely|thanks?)\b/], hint: ["Not really, but thanks for the compliment!", "Who knows? Never say never."], re: "Ha! Well, my door is always open. 🎩" },
  ] },
];

const talkNorm = (t) => " " + t.toLowerCase().replace(/[’`]/g, "'").replace(/[^a-z0-9' ]+/g, " ").replace(/\s+/g, " ").trim() + " ";
const talkLevelOk = (lvl) => TALK_ORDER.indexOf(cefr()) >= TALK_ORDER.indexOf(lvl);
let TK = null;

function openTalk() {
  closePanel?.(); busy = "talk";
  const done = S.talks || (S.talks = {});
  const box = document.createElement("div"); box.id = "talk"; box.className = "aichat";
  box.innerHTML = `<div class="ai-card">
    <div class="ai-head"><b>🗣️ Charlas</b><button class="mini" id="tk-x">Cerrar</button></div>
    <div id="tk-list" class="tk-list">${TALKS.map((t) => {
      const open = talkLevelOk(t.lvl);
      return `<button class="tk-item" data-id="${t.id}" ${open ? "" : "disabled"}>${done[t.id] ? "✅" : open ? "💬" : "🔒"} <b>${t.title}</b><br><span class="small">${t.who} · ${t.lvl === "Pre-A1" ? "Inicio" : t.lvl}</span></button>`;
    }).join("")}</div>
    <div id="tk-main" style="display:none">
      <div class="small" id="tk-who"></div>
      <div id="ai-log" class="ai-log"></div>
      <div id="tk-sug" class="tk-sug"></div>
      <div class="ai-row"><input id="ai-in" placeholder="Answer in English…" autocomplete="off"><button id="ai-mic" title="Hablar">🎤</button><button id="ai-send">Enviar</button></div>
      <button class="mini" id="tk-back">← Otras charlas</button>
    </div></div>`;
  document.body.appendChild(box);
  const escape = e => {
    if (e.key !== "Escape") return;
    e.stopPropagation();
    close();
  };
  const close = () => {
    removeEventListener("keydown", escape, true);
    microphone.stop(); box.remove(); busy = null; TK = null; window.speechSynthesis?.cancel();
    $("btn-menu").focus();
  };
  addEventListener("keydown", escape, true);
  $("tk-x").onclick = close;
  box.querySelectorAll(".tk-item").forEach((b) => b.onclick = () => talkStart(b.dataset.id));
  $("tk-back").onclick = () => { close(); openTalk(); };
  $("ai-send").onclick = () => talkAnswer($("ai-in").value);
  $("ai-in").onkeydown = (e) => { if (e.key === "Enter") talkAnswer($("ai-in").value); e.stopPropagation(); };
  $("ai-mic").onclick = () => microphone.listen($("ai-mic"), ([text]) => {
    talkAnswer(text);
  }, msg => { $("ai-in").placeholder = msg; aiLine("fix", msg); });
}
function talkSpeak(t) { if (typeof say === "function") say(t); else { const u = new SpeechSynthesisUtterance(t); u.lang = "en-US"; speechSynthesis.speak(u); } }
function talkStart(id) {
  const t = TALKS.find((x) => x.id === id); if (!t) return;
  TK = { t, i: 0, miss: 0 };
  $("tk-list").style.display = "none"; $("tk-main").style.display = "";
  $("tk-who").textContent = `${t.who} — ${t.title}. Contestá con tus palabras.`;
  $("ai-log").innerHTML = ""; talkTurn();
}
function talkTurn() {
  const turn = TK.t.turns[TK.i]; TK.miss = 0; $("tk-sug").innerHTML = "";
  aiLine("bot", aiEsc(turn.say)); talkSpeak(turn.say);
  $("ai-in").value = ""; $("ai-in").focus();
}
function talkSuggest(turn) {
  $("tk-sug").innerHTML = `<span class="small">Podés decir:</span> ` + turn.hint.map((h) => `<button class="mini tk-s">${aiEsc(h)}</button>`).join(" ");
  $("tk-sug").querySelectorAll(".tk-s").forEach((b) => b.onclick = () => talkAnswer(b.textContent));
}
function talkAnswer(raw) {
  if (!TK || !raw.trim()) return;
  microphone.stop();
  const turn = TK.t.turns[TK.i]; $("ai-in").value = "";
  aiLine("me", aiEsc(raw.trim()));
  const n = talkNorm(raw);
  if (/[áéíóúñ¿¡]/i.test(raw) || /\b(hola|gracias|quiero|tengo|bien|soy)\b/.test(n)) {
    aiLine("fix", "🇺🇸 ¡En inglés! Probá de nuevo."); return talkSuggest(turn);
  }
  if (!turn.ok.some((r) => r.test(n.trim()) || r.test(n))) {
    TK.miss++;
    const msg = TK.miss === 1 ? "Sorry, I didn't quite get that. Could you say it another way?" : "Hmm… try one of these. 🙂";
    aiLine("bot", aiEsc(msg)); talkSpeak(msg); return talkSuggest(turn);
  }
  $("tk-sug").innerHTML = "";
  S.texts = (S.texts || 0) + 1;
  setTimeout(() => {
    if (!TK) return;
    TK.i++;
    if (TK.i >= TK.t.turns.length) {
      aiLine("bot", aiEsc(turn.re)); talkSpeak(turn.re);
      const first = !S.talks[TK.t.id]; S.talks[TK.t.id] = 1;
      if (first && typeof gainXP === "function") gainXP(20);
      aiLine("fix", `🎉 ¡Charla completa!${first ? " +20 XP" : ""}`); save(); TK = null; return;
    }
    if (turn.re) aiLine("bot", aiEsc(turn.re));
    setTimeout(() => TK && talkTurn(), turn.re ? 700 : 0);
  }, 350);
}
addHudButton("btn-talk", "🗣️", "Charlas", openTalk);
