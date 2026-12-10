// =============== Al empezar: tu nivel de inglés, "Primeros pasos" para quien arranca de cero, 🔊 en cada respuesta y cuaderno automático ===============

// ---------- Perfil y nivel ----------
const ENG_LEVELS = [
  { id: "cero", icon: "🌱", t: "Nada o casi nada", d: "Empezamos de cero, con una introducción y todo traducido." },
  { id: "poco", icon: "🌿", t: "Un poco", d: "Sé algunas palabras y frases básicas." },
  { id: "bien", icon: "🌳", t: "Bastante", d: "Me defiendo. Quiero practicar sin traducción (ganás x1.5 XP)." },
];
function askLevel(then) {
  const juniorDescriptions = ["Empezá con saludos fáciles.", "Practicá las frases que ya conocés.", "Explorá la ciudad y probá conversaciones más largas."];
  quizBox(`<div class="center lvl-ask"><div class="name-emoji">🗣️</div><h2>¿Cuánto inglés sabés?</h2><p class="small">Así adaptamos el juego para vos. Lo podés cambiar después.</p>
    <div class="lvl-opts">${ENG_LEVELS.map((l, k) => `<button class="lvl-opt" data-k="${k}"><span class="lvl-i">${l.icon}</span><b>${l.t}</b><span class="small">${juniorMode() ? juniorDescriptions[k] : l.d}</span></button>`).join("")}</div></div>`);
  $("quizbox").querySelectorAll(".lvl-opt").forEach((b) => (b.onclick = () => {
    const l = ENG_LEVELS[+b.dataset.k]; S.eng = l.id;
    S.subs = juniorMode() || l.id !== "bien"; save(); hud();
    _closeQuizOnb();
    if (l.id === "cero") firstSteps(then);
    else then?.();
  }));
  $("quizbox").querySelector(".lvl-opt").focus();
}

// ---------- 2. Primeros pasos (para quien no sabe nada) ----------
const FIRST = [
  { title: "👋 ¡Bienvenido!", html: `<p>No sabés nada de inglés? <b>No pasa nada.</b> Este juego está hecho para aprender de a poco.</p>
    <ul class="fs-list"><li>La gente de la ciudad te habla en <b>inglés</b>.</li><li>Abajo de cada frase vas a ver la <b>traducción en español</b>.</li>
    <li>Tocá <b>🔊</b> para escuchar cómo se dice. ¡Repetilo en voz alta!</li><li>Para responder, elegí una opción con el <b>número</b> (1, 2 o 3).</li>
    <li>Si te equivocás, no pasa nada: te explicamos y probás otra vez.</li></ul>` },
  { title: "✨ Las palabras mágicas", words: [["Hello! / Hi!", "¡Hola!"], ["Goodbye! / Bye!", "¡Chau!"], ["Yes", "Sí"], ["No", "No"], ["Please", "Por favor"], ["Thank you! / Thanks!", "¡Gracias!"], ["Sorry", "Perdón"], ["Excuse me", "Disculpe / Permiso"]] },
  { title: "🙋 Presentarte", words: [["I'm Alex.", "Soy Alex."], ["My name is Alex.", "Me llamo Alex."], ["What's your name?", "¿Cómo te llamás?"], ["Nice to meet you!", "¡Encantado de conocerte!"], ["How are you?", "¿Cómo estás?"], ["I'm fine, thanks.", "Estoy bien, gracias."]] },
  { title: "🆘 Cuando no entendés", words: [["I don't understand.", "No entiendo."], ["Can you repeat, please?", "¿Podés repetir, por favor?"], ["Slowly, please.", "Más despacio, por favor."], ["What does it mean?", "¿Qué significa?"], ["How do you say … in English?", "¿Cómo se dice … en inglés?"]] },
  { title: "💡 Un truco", html: `<p>En inglés, casi siempre va <b>quién</b> + <b>qué hace</b>:</p>
    <p class="fs-ex"><b>I</b> <i>am</i> Alex. · <b>You</b> <i>are</i> my friend. · <b>She</b> <i>likes</i> coffee.</p>
    <p>Y las preguntas suelen empezar con: <b>What</b> (qué) · <b>Where</b> (dónde) · <b>When</b> (cuándo) · <b>Who</b> (quién) · <b>How</b> (cómo).</p>
    <p>Ahora practicamos un poquito y ¡a la ciudad! 🏙️</p>` },
];
function firstSteps(then) {
  let i = 0;
  const all = FIRST.flatMap((c) => c.words || []);
  const show = () => {
    const c = FIRST[i];
    const body = c.words ? `<div class="voc-list">${c.words.map(([en, es], k) => `<div class="voc-row"><button class="mini fs-say" data-k="${k}">🔊</button><b>${en}</b><span>${es}</span></div>`).join("")}</div>` : (juniorMode() && i === 0 ? "<p>¡Hola! Cuando veas 🔊, tocá para escuchar. Después elegí qué dirías vos.</p><p>Si te trabás, podés volver a escuchar.</p>" : c.html);
    quizBox(`<div class="fs"><div class="l-head"><span>🌱 Primeros pasos</span><span>${i + 1}/${FIRST.length}</span></div><h2>${c.title}</h2>${body}
      <div class="fs-nav">${i ? `<button class="mini" id="fs-prev">◀</button>` : ""}<button id="fs-next">${i < FIRST.length - 1 ? "Siguiente ▶" : "Practicar ▶"}</button></div></div>`);
    $("quizbox").querySelectorAll(".fs-say").forEach((b) => (b.onclick = () => say(c.words[+b.dataset.k][0].replace(/ \/.*/, ""), { rate: 0.8 })));
    if (c.words) c.words.forEach(([en, es]) => (S.phrases[en] = es));
    $("fs-prev") && ($("fs-prev").onclick = () => { i--; show(); });
    $("fs-next").onclick = () => { if (i < FIRST.length - 1) { i++; show(); } else practice(); };
    $("fs-next").focus();
  };
  const practice = () => {
    const ens = all.map((w) => w[0]);
    const items = shuffle(all).slice(0, 6).map(([en, es]) => ({ q: `¿Cómo se dice “${es}”?`, a: en, wrong: shuffle(ens.filter((e) => e !== en)).slice(0, 2), mode: "pick" }));
    runQuiz("🌱 Primeros pasos: práctica", items, (ok, n) => { S.firstSteps = true; save(); QZ_AFTER = then; return `<p>${ok >= n / 2 ? "¡Muy bien! Ya sabés lo básico para empezar." : "¡Buen comienzo! Estas frases quedan en tu cuaderno 📖 (tecla F) para repasar."}</p>`; });
  };
  show();
}
// cuando se cierra la práctica de Primeros pasos, seguimos con el juego
let QZ_AFTER = null;
let onboardingActive = false;
const _closeQuizOnb = closeQuiz;
closeQuiz = function () {
  _closeQuizOnb();
  const next = QZ_AFTER; QZ_AFTER = null;
  if (next) next();
  else if (onboardingActive) {
    onboardingActive = false;
    showTitle(true);
    $("play").focus();
  }
};

// voz un poco más lenta para quien arranca de cero
const _sayOnb = say;
say = function (text, voice = {}, ...rest) { if (S.eng === "cero" && voice && typeof voice === "object" && voice.rate == null) voice = { ...voice, rate: 0.85 }; else if (S.eng === "cero" && voice?.rate) voice = { ...voice, rate: voice.rate * 0.9 }; return _sayOnb(text, voice, ...rest); };

// Inicio del modo adulto: nombre, nivel y tutorial.
const onboardingTutorial = () => { onboardingActive = false; startTutorial(startGame); };
$("play").onclick = () => {
  S.learningStyle = "standard";
  if (S.tutDone) return startGame();
  onboardingActive = true;
  showTitle(false); hud();
  const lvl = () => {
    if (!S.eng) return askLevel(onboardingTutorial);
    if (S.eng === "cero" && !S.firstSteps) return firstSteps(onboardingTutorial);
    onboardingTutorial();
  };
  S.pname ? lvl() : askName(lvl);
};
// botón para cambiar el nivel (y repetir Primeros pasos)
addHudButton("btn-level", "🗣️", "Mi nivel de inglés", () => askLevel(() => {}));

// ---------- Cuaderno automático ----------
const _showNodeOnb = showNode;
showNode = function (id) {
  const r = _showNodeOnb(id);
  const d = DLG; if (!d) return r;
  notebook(d.node?.say, d.node?.es, d.npc?.id);
  d.opts.filter((o) => o.ok).forEach((o) => notebook(o.en, o.es));
  return r;
};
let nbNew = 0, nbTimer = null;
function notebook(en, es, who) {
  if (!en || !es || typeof en !== "string" || en.length > 140) return;
  en = withName ? withName(en) : en; es = withName ? withName(es) : es;
  if (!S.phrases[en]) { S.phrases[en] = es; nbNew++; }
  if (typeof ALL_WORDS !== "undefined") ALL_WORDS.forEach((w) => { if (!S.album?.[w] && new RegExp(`\\b${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(en)) addWord(w); });
  clearTimeout(nbTimer);
  nbTimer = setTimeout(() => { if (nbNew) { toast(`📖 +${nbNew} ${nbNew === 1 ? "frase nueva" : "frases nuevas"} en tu cuaderno (F)`, 2200); nbNew = 0; save(); } }, 1500);
}
