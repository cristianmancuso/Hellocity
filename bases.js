// =============== Campamento de bases: 8 pasos con la profe antes de salir a la ciudad ===============
// Cada paso: tarjeta que explica (palabra, cómo suena, para qué sirve) → práctica cortita → siguiente paso.
const BASES = [
  { icon: "👋", title: "Saludar y despedirse",
    intro: "Lo primero en cualquier charla es saludar. <b>Hi</b> y <b>Hello</b> son \"hola\". Con <b>Good morning</b> saludás a la mañana. Al irte, decís <b>Bye</b>.",
    items: [["Hi!", "¡Hola!", "jái"], ["Hello!", "¡Hola!", "jeló"], ["Good morning!", "¡Buen día!", "gud mórning"], ["Bye!", "¡Chau!", "bái"]] },
  { icon: "🙋", title: "Presentarte",
    intro: "Para decir tu nombre: <b>My name is</b> + tu nombre. Cuando conocés a alguien, se dice <b>Nice to meet you</b> (\"encantado\").",
    items: [["My name is Alex.", "Me llamo Alex.", "mái néim is Alex"], ["Nice to meet you!", "¡Encantado de conocerte!", "náis tu mít iú"], ["What's your name?", "¿Cómo te llamás?", "uáts iór néim"]] },
  { icon: "🧍", title: "Yo y vos: el verbo \"to be\"",
    intro: "El verbo <b>to be</b> es \"ser\" y \"estar\" a la vez. Yo soy/estoy = <b>I am</b> (o <b>I'm</b>). Vos sos/estás = <b>you are</b>. Con eso ya armás un montón de frases.",
    items: [["I am Alex.", "Yo soy Alex.", "ái am Alex"], ["I'm tired.", "Estoy cansado.", "áim táierd"], ["You are my teacher.", "Vos sos mi profesora.", "iú ar mái tícher"], ["Are you OK?", "¿Estás bien?", "ar iú okéi"]] },
  { icon: "✨", title: "Las palabras mágicas",
    intro: "Cinco palabras que usás todo el día: <b>please</b> (por favor), <b>thank you</b> (gracias), <b>sorry</b> (perdón), <b>yes</b> (sí) y <b>no</b> (no).",
    items: [["Please", "Por favor", "plís"], ["Thank you!", "¡Gracias!", "zénk iú"], ["Sorry!", "¡Perdón!", "sóri"], ["Yes", "Sí", "iés"], ["No", "No", "nóu"]] },
  { icon: "🛟", title: "Frases salvavidas",
    intro: "Las más importantes: si no entendés, no pasa nada. Decí <b>Sorry, I don't understand</b> y pedí <b>Slowly, please</b>. En el juego tenés el botón 🆘 para usarlas cuando quieras.",
    items: [["Sorry, I don't understand.", "Perdón, no entiendo.", "sóri, ái dóunt anderstánd"], ["Slowly, please.", "Más despacio, por favor.", "slóuli, plís"], ["Can you repeat, please?", "¿Podés repetir, por favor?", "can iú ripít, plís"]] },
  { icon: "❓", title: "Las preguntas clave",
    intro: "Tres palabras para preguntar casi todo: <b>What?</b> (¿qué?), <b>Where?</b> (¿dónde?) y <b>How much?</b> (¿cuánto cuesta?).",
    items: [["What is this?", "¿Qué es esto?", "uát is dis"], ["Where is the bank?", "¿Dónde está el banco?", "uér is de bank"], ["How much is it?", "¿Cuánto cuesta?", "jáu mach is it"]] },
  { icon: "🔢", title: "Números del 1 al 10",
    intro: "Los vas a usar para precios, horarios y direcciones: <b>one, two, three, four, five, six, seven, eight, nine, ten</b>.",
    items: [["one", "uno", "uán"], ["two", "dos", "tú"], ["three", "tres", "zrí"], ["five", "cinco", "fáiv"], ["seven", "siete", "séven"], ["ten", "diez", "ten"]] },
  { icon: "🎓", title: "Repaso final", review: true,
    intro: "¡Ya tenés las bases! Ahora un repaso mezclado de todo. Después salís a la ciudad a usarlo de verdad." },
];
const basesAll = () => BASES.filter((b) => b.items).flatMap((b) => b.items);
const basesStep = () => Math.max(0, Math.min(BASES.length, S.basesStep | 0));
// ¿la profe tiene que dar el campamento? solo al principio (antes de la lección 1) y según el nivel
function basesNeeded() {
  if (S.basesDone || S.basesSkip || lessonDone(S, "l1") || (typeof juniorMode === "function" && juniorMode())) return false;
  return modeNow() === "cero" || modeNow() === "poco";
}
function basesFinish() {
  S.basesDone = true; basesAll().forEach(([en, es]) => (S.phrases[en] = es)); save(); hud();
  quizBox(`<div class="center bases-end"><p class="medal">🎓</p><h2>¡Terminaste el campamento de bases!</h2>
    <p>Ya sabés saludar, presentarte, usar <b>I am / you are</b>, las palabras mágicas, las frases salvavidas, preguntar y contar hasta 10.</p>
    <p>Ahora la profe te da tu primera lección y después salís a la ciudad. Si te trabás, tocá <b>🆘</b> en cualquier charla.</p>
    <button id="bases-ok">¡Vamos! ▶</button></div>`);
  $("bases-ok").onclick = () => { closeQuiz(); const t = NPCS.find((n) => n.id === "teacher"); if (t) _openDialogBases(t, t.start(S)); };
  $("bases-ok").focus();
}
function openBases() {
  const k = basesStep(), b = BASES[k]; if (!b) return basesFinish();
  const items = b.review ? shuffle(basesAll()).slice(0, 8) : b.items;
  const rows = b.review ? "" : items.map(([en, es, snd], i) => `<div class="bases-row"><button class="mini bases-say" data-i="${i}">🔊</button><div><b>${en}</b><span class="bases-es">${es}</span><span class="bases-snd">Suena como: <i>"${snd}"</i></span></div></div>`).join("");
  quizBox(`<div class="bases"><div class="l-head"><span>🎒 Campamento de bases · paso ${k + 1} de ${BASES.length}</span><span>con Ms. Johnson</span></div>
    <div class="bases-dots">${BASES.map((_, i) => `<i class="${i < k ? "done" : i === k ? "now" : ""}"></i>`).join("")}</div>
    <h2>${b.icon} ${b.title}</h2><p class="bases-intro">${b.intro}</p><div class="bases-list">${rows}</div>
    <button id="bases-go">${b.review ? "Empezar el repaso ▶" : "¡Entendido! Practicar ▶"}</button>
    <button id="bases-later" class="link">Salir a la ciudad y seguir después</button></div>`);
  $("bases-later").onclick = () => {
    closeQuiz();
    toast("Hablá con Ms. Johnson en la escuela para continuar.", 4000);
  };
  $("quizbox").querySelectorAll(".bases-say").forEach((x) => (x.onclick = () => say(items[+x.dataset.i][0], { rate: 0.75 })));
  if (!b.review) say(items.map((i) => i[0]).join(". "), { rate: 0.8 });
  $("bases-go").focus();
  $("bases-go").onclick = () => {
    const pool = b.review ? basesAll() : b.items.concat(k ? BASES[k - 1].items || [] : []);
    const ens = [...new Set(pool.map((v) => v[0]))], ess = [...new Set(pool.map((v) => v[1]))];
    const qs = shuffle(items).map(([en, es], i) => i % 2
      ? { q: `¿Cómo se dice “${es}”?`, a: en, wrong: shuffle(ens.filter((e) => e !== en)).slice(0, 2), mode: "pick" }
      : { q: en, qes: "¿Qué significa?", a: es, wrong: shuffle(ess.filter((e) => e !== es)).slice(0, 2), mode: "pick" });
    runQuiz(`🎒 ${b.title}`, qs, (ok, n) => {
      const pass = ok >= Math.ceil(n * 0.6);
      if (pass) { S.basesStep = k + 1; items.forEach(([en, es]) => (S.phrases[en] = es)); save(); hud(); }
      setTimeout(() => { const c = $("qz-close"); if (!c) return; c.textContent = pass ? (k + 1 < BASES.length ? "Siguiente paso ▶" : "Terminar 🎓") : "Ver la tarjeta otra vez"; c.onclick = () => { closeQuiz(); setTimeout(openBases, 50); }; c.focus(); }, 0);
      return pass ? `<p>✅ ¡Muy bien! Paso ${k + 1} de ${BASES.length} listo.</p>` : `<p>Casi 🙂 Volvé a mirar la tarjeta y probá de nuevo. ¡Es normal!</p>`;
    });
  };
}
// la profe: si te falta el campamento, arranca por ahí (en modo "poco" te deja elegir)
const _openDialogBases = openDialog;
openDialog = function (npc, node) {
  if (npc?.id === "teacher" && basesNeeded()) {
    if (modeNow() === "poco" && !S.basesAsked) {
      S.basesAsked = true; save();
      quizBox(`<div class="center"><p class="medal">🎒</p><h2>¿Querés repasar las bases primero?</h2>
        <p>Son 8 pasos cortos: saludar, presentarte, <b>I am / you are</b>, palabras mágicas, frases salvavidas, preguntas y números.</p>
        <button id="bases-yes">Sí, repasar ▶</button> <button id="bases-no" class="link">No, ya las sé</button></div>`);
      $("bases-yes").onclick = () => { closeQuiz(); setTimeout(openBases, 50); };
      $("bases-no").onclick = () => { S.basesSkip = true; closeQuiz(); _openDialogBases(npc, node); };
      return;
    }
    return openBases();
  }
  return _openDialogBases(npc, node);
};
// el objetivo de arriba muestra el paso del campamento
const _hudBases = hud;
hud = function () {
  const r = _hudBases.apply(this, arguments);
  if (basesNeeded() && S.tutDone && $("goal")) { const t = `🎒 Campamento de bases con Ms. Johnson en la SCHOOL (paso ${basesStep() + 1} de ${BASES.length})`; if ($("goal").textContent.indexOf("Campamento") < 0 || !$("goal").textContent.includes(`paso ${basesStep() + 1} `)) $("goal").textContent = t; }
  return r;
};

// 🆘 Frases salvavidas en cualquier charla (modo cero y poco): la persona repite despacio y ves la traducción
const _showNodeBases = showNode;
showNode = function (id) {
  const r = _showNodeBases(id);
  const foot = document.querySelector("#dialog .d-foot");
  if (foot && DLG && (modeNow() === "cero" || modeNow() === "poco") && !foot.querySelector("#d-sos")) {
    const b = document.createElement("button"); b.className = "mini"; b.id = "d-sos"; b.textContent = "🆘 Sorry, I don't understand";
    b.title = "Perdón, no entiendo. Más despacio, por favor.";
    b.onclick = () => {
      const node = DLG.node, npc = DLG.npc;
      say("Sorry, I don't understand. Slowly, please.", { rate: 0.9 });
      setTimeout(() => say(node.say, { ...(npc.voice || {}), rate: 0.65 }, true), 50);
      document.querySelectorAll("#dialog .es").forEach((e) => { e.classList.remove("blur"); e.style.visibility = "visible"; e.style.height = "auto"; });
      toast(`🛟 Dijiste <b>"Sorry, I don't understand. Slowly, please."</b> → te lo repite más despacio.`, 3500);
    };
    foot.insertBefore(b, foot.firstChild);
  }
  return r;
};

// Capítulos más livianos en modo cero: las palabras de cada lugar van de a 4 (tarjeta + práctica), no todas juntas
const _openVocabBases = openVocab;
openVocab = function (c, onPass) {
  if (modeNow() !== "cero" || c.vocab.length <= 4) return _openVocabBases(c, onPass);
  const parts = []; for (let i = 0; i < c.vocab.length; i += 4) parts.push(c.vocab.slice(i, i + 4));
  const done = (S.vocPart && S.vocPart[c.id]) | 0;
  const fixHead = (n) => { const h = document.querySelector("#quizbox .l-head span"); if (h) h.textContent = `${c.icon} Capítulo ${CAPS.indexOf(c) + 1}: ${c.place} · palabras ${n} de ${parts.length}`; };
  if (done >= parts.length - 1) { _openVocabBases({ ...c, vocab: parts[parts.length - 1] }, () => { c.vocab.forEach(([en, es]) => (S.phrases[en] = es)); onPass?.(); }); return fixHead(parts.length); }
  // parte intermedia: practica estas 4 y queda guardado; al hablar otra vez sigue con las próximas
  const tmp = { ...c, id: c.id + "_p" + done, vocab: parts[done] };
  _openVocabBases(tmp, () => { S.vocPart = S.vocPart || {}; S.vocPart[c.id] = done + 1; save(); setTimeout(() => { const cl = $("qz-close"); if (cl) { cl.textContent = "Siguientes palabras ▶"; cl.onclick = () => { closeQuiz(); setTimeout(() => openVocab(c, onPass), 50); }; } }, 0); });
  fixHead(done + 1);
};

// 🎧 Preguntas de escucha en los exámenes: suena la frase (sin mostrarla) y elegís qué significa
const _showQBases = showQ;
showQ = function () {
  const r = _showQBases.apply(this, arguments);
  const it = QZ?.items?.[QZ.i];
  if (it?.listen) {
    const h = document.querySelector("#quizbox h2");
    if (h && !document.getElementById("qz-listen")) h.insertAdjacentHTML("afterend", `<button class="mini" id="qz-listen">🔊 Escuchar otra vez</button> <button class="mini" id="qz-slow">🐢 Más lento</button>`);
    $("qz-listen").onclick = () => say(it.listen); $("qz-slow").onclick = () => say(it.listen, { rate: 0.65 });
    setTimeout(() => say(it.listen), 200);
  }
  return r;
};
