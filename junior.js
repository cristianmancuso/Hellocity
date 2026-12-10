// Una aventura corta con las mismas calles y controles del juego.
// Cada parada enseña una base: primero una tarjeta que explica (palabra, cómo suena, para qué sirve) y después el juego de elegir.
const JUNIOR_STOPS = [
  { npc: "teacher", topic: "Saludar", goal: "👋 Saludá a la profe", cue: "Seguí los puntos hasta la profe y tocá Hablar.", scene: "La profe te saluda.", guide: "Hola se dice", en: "Hi!", es: "¡Hola!", icon: "👋", other: "Bye!", otherIcon: "🚪",
    sound: "jái", explain: "Cuando ves a alguien, lo primero es saludar. En inglés se dice <b>Hi</b>. Es corto y sirve para todos: amigos, la profe, tu familia." },
  { npc: "teacher", topic: "Presentarte", goal: "🧒 Decile a la profe cómo te llamás", cue: "Hablá otra vez con la profe.", scene: "La profe quiere saber tu nombre.", guide: "Me llamo se dice", en: "My name is…", es: "Me llamo…", icon: "🧒", other: "Good night!", otherIcon: "🌙",
    sound: "mái néim is", explain: "Para decir tu nombre usás <b>My name is</b> y después tu nombre. Por ejemplo: <i>My name is Sofi</i> quiere decir <i>Me llamo Sofi</i>." },
  { npc: "emma", topic: "Agradecer", goal: "🍎 Buscá a Emma", cue: "Salí de la escuela y seguí los puntos hasta Emma.", scene: "Emma te regala una manzana.", guide: "Gracias se dice", en: "Thank you!", es: "¡Gracias!", icon: "🍎", other: "No!", otherIcon: "🙅",
    sound: "zénk iú", explain: "Cuando alguien te da algo o te ayuda, decís <b>Thank you</b>. Es como decir <i>gracias</i>. ¡A la gente le encanta escucharlo!" },
  { npc: "emma", topic: "Pedir", goal: "🙏 Pedile agua a Emma", cue: "Hablá otra vez con Emma.", scene: "Tenés sed y querés agua.", guide: "Por favor se dice", en: "Water, please!", es: "¡Agua, por favor!", icon: "💧", other: "Bye!", otherIcon: "👋",
    sound: "uóter, plís", explain: "Para pedir algo con buena onda, agregás <b>please</b> al final. <b>Water</b> es agua, así que <i>Water, please</i> es <i>Agua, por favor</i>." },
  { npc: "carlos", topic: "Animales", goal: "🐶 Buscá a Carlos", cue: "Seguí los puntos hasta Carlos.", scene: "Carlos te muestra un perro.", guide: "Perro se dice", en: "Dog!", es: "¡Perro!", icon: "🐶", other: "Cat!", otherIcon: "🐱",
    sound: "dog", explain: "Los animales tienen nombre en inglés. El perro es <b>dog</b>. Suena casi igual a como se escribe." },
  { npc: "paula", topic: "Animales", goal: "🐱 Buscá a Paula, la del refugio", cue: "Seguí los puntos hasta Paula, que cuida mascotas.", scene: "Paula te muestra un gatito.", guide: "Gato se dice", en: "Cat!", es: "¡Gato!", icon: "🐱", other: "Dog!", otherIcon: "🐶",
    sound: "kát", explain: "El gato es <b>cat</b>. Ya sabés dos animales: <b>dog</b> es perro y <b>cat</b> es gato. ¡No los mezcles!" },
  { npc: "holly", topic: "Colores", goal: "🎈 Buscá a Holly", cue: "Seguí los puntos hasta Holly, que tiene globos.", scene: "Holly te da un globo rojo.", guide: "Rojo se dice", en: "Red!", es: "¡Rojo!", icon: "🔴", other: "Blue!", otherIcon: "🔵",
    sound: "red", explain: "Los colores también cambian. Rojo es <b>red</b> y azul es <b>blue</b>. Mirá el color y elegí la palabra." },
  { npc: "holly", topic: "Colores", goal: "🔵 Hablá otra vez con Holly", cue: "Hablá otra vez con Holly.", scene: "Ahora te da un globo azul.", guide: "Azul se dice", en: "Blue!", es: "¡Azul!", icon: "🔵", other: "Red!", otherIcon: "🔴",
    sound: "blú", explain: "Azul es <b>blue</b>, como el cielo. Rojo era <b>red</b>, ¿te acordás?" },
  { npc: "coach", topic: "Números", goal: "⚽ Buscá al entrenador Jordan", cue: "Seguí los puntos hasta el entrenador.", scene: "El entrenador cuenta pelotas: una, dos, tres.", guide: "Tres se dice", en: "Three!", es: "¡Tres!", icon: "3️⃣", other: "Five!", otherIcon: "5️⃣",
    sound: "zrí", explain: "Los números en inglés empiezan así: <b>one</b> (uno), <b>two</b> (dos), <b>three</b> (tres). ¡Contá con los dedos!" },
  { npc: "lisa", topic: "Sentimientos", goal: "🙂 Buscá a Lisa, la vecina", cue: "Seguí los puntos hasta Lisa.", scene: "Lisa te pregunta cómo estás.", guide: "Estoy bien se dice", en: "I'm happy!", es: "¡Estoy contento!", icon: "😄", other: "I'm sad.", otherIcon: "😢",
    sound: "áim jápi", explain: "Para decir cómo te sentís usás <b>I'm</b> (yo estoy). <b>Happy</b> es contento y <b>sad</b> es triste." },
  { npc: "jake", topic: "Sí y no", goal: "🍦 Buscá a Jake", cue: "Seguí los puntos hasta Jake.", scene: "Jake te pregunta si querés helado.", guide: "Sí se dice", en: "Yes!", es: "¡Sí!", icon: "👍", other: "No!", otherIcon: "👎",
    sound: "iés", explain: "Para contestar usás <b>yes</b> (sí) o <b>no</b> (no). <b>No</b> se dice igual que en castellano, ¡qué fácil!" },
  { npc: "teacher", topic: "Despedirse", goal: "👋 Volvé con la profe", cue: "Volvé a la escuela y hablá con la profe.", scene: "Es hora de despedirse.", guide: "Chau se dice", en: "Bye!", es: "¡Chau!", icon: "👋", other: "Hi!", otherIcon: "☀️",
    sound: "bái", explain: "Cuando te vas, decís <b>Bye</b>. Ya aprendiste a saludar, presentarte, agradecer, pedir, animales, colores, números, sentimientos y decir sí o no. ¡Sos un genio!" },
];
const juniorStep = () => Math.min(JUNIOR_STOPS.length, Math.max(0, Math.floor(Number(S.kidStep) || 0)));
const juniorStop = () => JUNIOR_STOPS[juniorStep()];

function speakJunior(text, english) {
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return;
  const u = new SpeechSynthesisUtterance(text);
  const voices = speechSynthesis.getVoices().filter((voice) => voice.lang.startsWith("es"));
  const voice = voices.find((v) => v.localService && ["es-AR", "es-MX", "es-US"].includes(v.lang)) || voices.find((v) => v.localService) || voices[0];
  u.lang = voice?.lang || "es-AR";
  if (voice) u.voice = voice;
  u.rate = 0.9;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
  if (english) say(english, { rate: 0.85 }, true);
}

function sayJuniorGoal() {
  const stop = juniorStop();
  if (!stop) return speakJunior(`¡Ganaste las ${JUNIOR_STOPS.length} estrellas!`);
  const move = juniorStep() === 0 ? (compactView.matches ? "Arrastrá el círculo para caminar. " : "Usá las flechas para caminar. ") : "";
  speakJunior(move + stop.cue);
}

// Paso 1: la tarjeta que explica la base antes de jugar
function openJuniorActivity(npc) {
  const stop = juniorStop();
  if (!stop || stop.npc !== npc.id) return sayJuniorGoal();
  const plain = stop.explain.replace(/<[^>]+>/g, "");
  quizBox(`<section class="junior-activity junior-learn" aria-labelledby="junior-learn-title">
    <header class="junior-lesson-head"><img src="${portraitOf(npc)}" alt=""><div><p class="junior-topic">📚 Aprendemos: ${stop.topic}</p><h2 id="junior-learn-title">${stop.scene}</h2></div></header>
    <div class="junior-card"><span class="junior-big" aria-hidden="true">${stop.icon}</span><div><b class="junior-word">${stop.en}</b><span class="junior-es">= ${stop.es}</span><span class="junior-sound-hint">Suena como: <i>"${stop.sound}"</i></span></div></div>
    <p class="junior-explain">${stop.explain}</p>
    <button class="junior-sound" id="junior-learn-hear" type="button">🔊 Escuchar otra vez</button>
    <button id="junior-learn-go" type="button">¡Ya entendí! A jugar →</button>
    <button id="junior-map" class="link" type="button">Volver al mapa</button>
  </section>`);
  const talk = () => speakJunior(`${stop.scene} ${plain}`, stop.en);
  $("junior-learn-hear").onclick = talk;
  $("junior-map").onclick = closeQuiz;
  $("junior-learn-go").onclick = () => openJuniorChoice(npc);
  $("junior-learn-go").focus({ preventScroll: true });
  talk();
}

// Paso 2: elegir la palabra correcta
function openJuniorChoice(npc) {
  const step = juniorStep(), stop = JUNIOR_STOPS[step];
  if (!stop || stop.npc !== npc.id) return sayJuniorGoal();
  const options = Math.random() < 0.5
    ? [[stop.en, stop.icon], [stop.other, stop.otherIcon]]
    : [[stop.other, stop.otherIcon], [stop.en, stop.icon]];
  const prompt = `${stop.scene} ${stop.guide}`;
  quizBox(`<section class="junior-activity" aria-labelledby="junior-question">
    <header class="junior-lesson-head"><img src="${portraitOf(npc)}" alt=""><div><h2 id="junior-question">${stop.scene}</h2><p>${stop.guide} <strong>${stop.en}</strong></p></div></header>
    <button class="junior-sound" id="junior-example" type="button">🔊 Escuchar</button>
    <div class="junior-options">${options.map(([word, icon], i) => `<button class="junior-option" type="button" data-answer="${i}"><span aria-hidden="true">${icon}</span>${word}</button>`).join("")}</div>
    <p id="junior-feedback" role="status"></p>
    <button id="junior-continue" type="button" class="hidden">Seguir →</button>
    <button id="junior-map" class="link" type="button">Volver al mapa</button>
  </section>`);
  $("junior-example").onclick = () => speakJunior(prompt, stop.en);
  $("junior-example").focus({ preventScroll: true });
  $("junior-map").onclick = closeQuiz;
  $("junior-continue").onclick = () => {
    closeQuiz();
    sayJuniorGoal();
  };
  const buttons = [...$("quizbox").querySelectorAll(".junior-option")];
  buttons.forEach((button, i) => {
    button.onclick = () => {
      if (juniorStep() !== step) return;
      const right = options[i][0] === stop.en;
      const feedback = $("junior-feedback");
      if (!right) {
        feedback.textContent = "Escuchá una vez más y probá con la otra.";
        speakJunior(`Probá con la otra. ${stop.guide}`, stop.en);
        return;
      }
      S.kidStep = step + 1;
      S.phrases[stop.en] = stop.es;
      buttons.forEach((b) => (b.disabled = true));
      button.classList.add("correct");
      feedback.textContent = `⭐ ¡Bien! ${stop.en} = ${stop.es}`;
      $("junior-map").classList.add("hidden");
      $("junior-continue").classList.remove("hidden");
      $("junior-continue").focus({ preventScroll: true });
      save();
      hud();
      sfx.ok();
      speakJunior(`¡Bien! Ganaste una estrella. ${stop.guide}`, stop.en);
    };
  });
  speakJunior(prompt, stop.en);
}

const adultHud = hud;
hud = function () {
  if (!juniorMode()) return adultHud();
  const goal = juniorStop()?.goal || `🏆 ¡Ganaste las ${JUNIOR_STOPS.length} estrellas!`;
  if ($("goal").textContent !== goal) $("goal").textContent = goal;
  $("junior-stars").textContent = `⭐ ${juniorStep()}/${JUNIOR_STOPS.length}`;
  $("junior-repeat").hidden = !!juniorStop();
};
const adultGuideTarget = guideTarget;
guideTarget = function () {
  if (!juniorMode()) return adultGuideTarget();
  const npc = NPCS.find((n) => n.id === juniorStop()?.npc);
  if (!npc) return null;
  return { map: npc.map, x: npc.x + 0.5, y: npc.y + 0.5, label: npc.name };
};

$("play-junior").onclick = () => {
  activeSaveKey = JUNIOR_SAVE_KEY;
  S = loadSave(JUNIOR_SAVE_KEY);
  if (!S.started) { S.x = 7.5; S.y = 6.5; }
  Object.assign(S, { started: true, tutDone: true, learningStyle: "junior", guide: true, eng: "cero", subs: true });
  $("game").classList.add("is-junior");
  buildMaps();
  showTitle(false);
  busy = null;
  hud();
  save();
  sayJuniorGoal();
};
$("junior-hear").onclick = sayJuniorGoal;
$("junior-home").onclick = () => { save(); location.reload(); };
$("junior-repeat").onclick = () => {
  if (busy || juniorStop()) return;
  S.kidStep = 0;
  goTo("school", 7.5, 6.5, "up");
  hud();
  sayJuniorGoal();
};
