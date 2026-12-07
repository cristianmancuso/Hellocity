// ---------- Estado guardado en el navegador ----------
const STORE_KEY = "habla-progress";
const state = Object.assign(
  { xp: 0, streak: 0, lastDay: null, done: {}, mistakes: [] },
  JSON.parse(localStorage.getItem(STORE_KEY) || "{}")
);
const save = () => localStorage.setItem(STORE_KEY, JSON.stringify(state));
const $app = document.getElementById("app");

function refreshStats() {
  document.getElementById("xp").textContent = state.xp;
  document.getElementById("streak").textContent = state.streak;
}

function touchStreak() {
  const today = new Date().toDateString();
  if (state.lastDay === today) return;
  const yesterday = new Date(Date.now() - 864e5).toDateString();
  state.streak = state.lastDay === yesterday ? state.streak + 1 : 1;
  state.lastDay = today;
}

// ---------- Utilidades ----------
const shuffle = (a) => [...a].sort(() => Math.random() - 0.5);
const pick = (a, n) => shuffle(a).slice(0, n);
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9 ]/g, "").replace(/\s+/g, " ").trim();
const h = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };

// ---------- Voz: escuchar ----------
let enVoice = null;
function loadVoices() {
  const voices = speechSynthesis.getVoices();
  enVoice = voices.find((v) => v.lang === "en-US" && /natural|google|aria|jenny/i.test(v.name))
    || voices.find((v) => v.lang.startsWith("en-US"))
    || voices.find((v) => v.lang.startsWith("en"));
}
if ("speechSynthesis" in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }

function say(text, slow = false) {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US"; if (enVoice) u.voice = enVoice;
  u.rate = slow ? 0.55 : 0.9;
  speechSynthesis.speak(u);
}
const speakButtons = (text) => `
  <button class="speak-btn" data-say="${text}">🔊</button>
  <button class="speak-btn slow" data-say="${text}" data-slow="1" title="Lento">🐢</button>`;
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-say]");
  if (b) { e.stopPropagation(); say(b.dataset.say, !!b.dataset.slow); }
});

// ---------- Voz: hablar ----------
const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;

// Compara palabra por palabra lo que se escuchó con lo esperado.
function scorePronunciation(expected, heard) {
  const exp = norm(expected).split(" ");
  const got = new Set(norm(heard).split(" "));
  const marks = exp.map((w) => ({ w, ok: got.has(w) }));
  return { marks, score: marks.filter((m) => m.ok).length / marks.length };
}

// ---------- Pantalla de inicio ----------
function renderHome() {
  speechSynthesis?.cancel();
  $app.innerHTML = "";
  const reviewCount = state.mistakes.length;
  $app.append(h(`<div>
    <h1>¡Aprendé inglés! 🇺🇸</h1>
    <p class="muted">Elegí una unidad. Cada lección tiene tarjetas, imágenes, frases para ordenar y práctica de pronunciación.</p>
    ${reviewCount ? `<button class="btn secondary" id="review">🔁 Repasar ${reviewCount} palabra(s) que fallaste</button>` : ""}
    ${Recognition ? "" : `<div class="warn">Tu navegador no tiene reconocimiento de voz: los ejercicios de pronunciación se saltean. Usá Chrome o Edge para tenerlos.</div>`}
    <h2 style="margin-top:24px">📖 Historietas</h2>
    <p class="muted">Elegí la palabra correcta para que siga la historia… ¡si te equivocás pasan cosas raras!</p>
    <div class="units stories"></div>
    <h2 style="margin-top:28px">🧩 Práctica por tema</h2>
    <div class="units"></div>
  </div>`));
  STORIES.forEach((s) => {
    const n = state.done["story-" + s.id] || 0;
    const el = h(`<button class="unit comic-card" style="background:${s.color}">
      <div class="icon">${s.cover}</div>
      <div class="info"><div class="title">${s.title}</div><div>${n ? "✔ Leída " + n + " vez/veces" : s.intro}</div></div>
    </button>`);
    el.onclick = () => renderStory(s);
    $app.querySelector(".stories").append(el);
  });
  const list = $app.querySelector(".units:not(.stories)");
  UNITS.forEach((u) => {
    const pct = Math.min(100, (state.done[u.id] || 0) * 34);
    const el = h(`<button class="unit" style="background:${u.color}">
      <div class="icon">${u.icon}</div>
      <div class="info"><div class="title">${u.title}</div>
        <div>${state.done[u.id] ? `Completada ${state.done[u.id]} vez/veces` : "Nueva"}</div>
        <div class="bar"><div style="width:${pct}%"></div></div></div>
    </button>`);
    el.onclick = () => startLesson(buildLesson(u), u);
    list.append(el);
  });
  $app.querySelector("#review")?.addEventListener("click", startReview);
}

// ---------- Armado de la lección ----------
function buildLesson(unit) {
  const steps = [];
  pick(unit.words, 3).forEach((w) => steps.push({ type: "flash", w }));
  pick(unit.words, 3).forEach((w) => steps.push({ type: "choose", w, pool: unit.words }));
  pick(unit.sentences, 2).forEach((s) => steps.push({ type: "order", s, pool: unit.words }));
  if (Recognition) {
    pick(unit.words, 1).forEach((w) => steps.push({ type: "speak", text: w.en, es: w.es, img: w.img }));
    pick(unit.sentences, 1).forEach((s) => steps.push({ type: "speak", text: s.en, es: s.es }));
  }
  return steps;
}

function startReview() {
  const all = UNITS.flatMap((u) => u.words);
  const words = state.mistakes.map((en) => all.find((w) => w.en === en)).filter(Boolean);
  const steps = [];
  words.forEach((w) => {
    steps.push({ type: "choose", w, pool: all });
    if (Recognition) steps.push({ type: "speak", text: w.en, es: w.es, img: w.img });
  });
  startLesson(steps, null);
}

// ---------- Motor de la lección ----------
function startLesson(steps, unit) {
  let i = 0, correct = 0, graded = 0;
  const queue = [...steps];

  const next = () => {
    if (i >= queue.length) return finish();
    const step = queue[i];
    $app.innerHTML = "";
    const top = h(`<div class="lesson-top">
      <button class="close" title="Salir">✕</button>
      <div class="progress"><div style="width:${(i / queue.length) * 100}%"></div></div>
    </div>`);
    top.querySelector(".close").onclick = renderHome;
    $app.append(top);
    RENDER[step.type](step, onResult);
  };

  // ok: true/false/null (null = sin calificar, ej: tarjeta)
  function onResult(ok, feedback) {
    const step = queue[i];
    const word = step.w?.en || (step.type === "speak" && !step.text.includes(" ") ? step.text : null);
    if (ok !== null) {
      graded++;
      if (ok) {
        correct++; state.xp += 10;
        if (word) state.mistakes = state.mistakes.filter((m) => m !== word);
      } else {
        if (word && !state.mistakes.includes(word)) state.mistakes.push(word);
        if (unit) queue.push(step); // volver a preguntarlo al final
      }
      save(); refreshStats();
    }
    showFooter(ok, feedback, () => { i++; next(); });
  }

  function finish() {
    touchStreak();
    if (unit) state.done[unit.id] = (state.done[unit.id] || 0) + 1;
    state.xp += 20; save(); refreshStats();
    const pct = graded ? Math.round((correct / graded) * 100) : 100;
    $app.innerHTML = "";
    $app.append(h(`<div class="center card">
      <div style="font-size:100px">🏆</div>
      <h1>¡Lección completa!</h1>
      <p class="muted">Precisión: <b>${pct}%</b> · +${correct * 10 + 20} ⭐ · Racha: 🔥 ${state.streak}</p>
      <button class="btn" id="back">Continuar</button>
    </div>`));
    $app.querySelector("#back").onclick = renderHome;
    say(pct >= 80 ? "Great job!" : "Good work! Keep practicing!");
  }
  next();
}

function showFooter(ok, feedback, onContinue) {
  document.querySelector(".footer")?.remove();
  const cls = ok === true ? "good" : ok === false ? "bad" : "";
  const msg = ok === true ? "¡Excelente! 🎉" : ok === false ? (feedback || "Casi…") : "";
  const f = h(`<div class="footer ${cls}"><div class="msg">${msg}</div><button class="btn">Continuar</button></div>`);
  f.querySelector("button").onclick = () => { f.remove(); onContinue(); };
  document.body.append(f);
  f.querySelector("button").focus();
}

function checkFooter(getAnswer) {
  document.querySelector(".footer")?.remove();
  const f = h(`<div class="footer"><div class="msg"></div><button class="btn" disabled>Comprobar</button></div>`);
  document.body.append(f);
  const btn = f.querySelector("button");
  return {
    enable: (on = true) => (btn.disabled = !on),
    onCheck: (fn) => (btn.onclick = () => { f.remove(); fn(); }),
  };
}

// ---------- Tipos de ejercicio ----------
const RENDER = {
  // 1. Tarjeta con imagen que se da vuelta
  flash({ w }, done) {
    const el = h(`<div class="card center">
      <h2>Palabra nueva</h2><p class="muted">Tocá la tarjeta para ver la traducción</p>
      <div class="flip"><div class="flip-inner">
        <div class="face"><div class="big">${w.img}</div><div class="word">${w.en}</div><div>${speakButtons(w.en)}</div></div>
        <div class="face back"><div class="big">${w.img}</div><div class="word">${w.es}</div></div>
      </div></div></div>`);
    el.querySelector(".flip").onclick = (e) => e.currentTarget.classList.toggle("flipped");
    $app.append(el);
    say(w.en);
    done(null); // sin calificar: solo muestra "Continuar"
  },

  // 2. Escuchar y elegir la imagen correcta
  choose({ w, pool }, done) {
    const opts = shuffle([w, ...pick(pool.filter((p) => p.en !== w.en), 3)]);
    const el = h(`<div class="card center">
      <h2>¿Qué escuchaste?</h2><div>${speakButtons(w.en)}</div>
      <div class="options"></div></div>`);
    let chosen = null;
    const ctl = checkFooter();
    opts.forEach((o) => {
      const b = h(`<button class="opt"><div class="big">${o.img}</div><div>${o.es}</div></button>`);
      b.onclick = () => {
        el.querySelectorAll(".opt").forEach((x) => x.style.borderColor = "");
        b.style.borderColor = "#1cb0f6"; chosen = { o, b }; ctl.enable();
      };
      el.querySelector(".options").append(b);
    });
    $app.append(el);
    setTimeout(() => say(w.en), 300);
    ctl.onCheck(() => {
      const ok = chosen.o.en === w.en;
      chosen.b.classList.add(ok ? "right" : "wrong");
      if (!ok) { el.classList.add("shake"); [...el.querySelectorAll(".opt")][opts.indexOf(w)].classList.add("right"); }
      done(ok, `Era: ${w.en} = ${w.es}`);
    });
  },

  // 3. Ordenar las palabras de la frase
  order({ s, pool }, done) {
    const target = s.en.split(" ");
    const distractors = pick(pool.map((p) => p.en).filter((x) => !x.includes(" ") && !target.includes(x)), 2);
    const chips = shuffle([...target, ...distractors]);
    const el = h(`<div class="card">
      <h2>Traducí esta frase</h2>
      <p style="font-size:20px">💬 ${s.es}</p>
      <div class="answer-line"></div><div class="bank"></div></div>`);
    const line = el.querySelector(".answer-line"), bank = el.querySelector(".bank");
    const ctl = checkFooter();
    const answer = [];
    chips.forEach((word) => {
      const c = h(`<button class="chip">${word}</button>`);
      c.onclick = () => {
        say(word); c.classList.add("used");
        const placed = h(`<button class="chip">${word}</button>`);
        placed.onclick = () => { placed.remove(); c.classList.remove("used"); answer.splice(answer.indexOf(placed), 1); ctl.enable(answer.length > 0); };
        answer.push(placed); line.append(placed); ctl.enable(true);
      };
      bank.append(c);
    });
    $app.append(el);
    ctl.onCheck(() => {
      const given = [...line.children].map((c) => c.textContent).join(" ");
      const ok = norm(given) === norm(s.en);
      if (!ok) el.classList.add("shake");
      say(s.en);
      done(ok, `Correcto: ${s.en}`);
    });
  },

  // 4. Pronunciar en voz alta
  speak({ text, es, img }, done) {
    const el = h(`<div class="card center">
      <h2>Decilo en voz alta 🎤</h2>
      ${img ? `<div style="font-size:70px">${img}</div>` : ""}
      <p style="font-size:26px;font-weight:800;margin:6px">${text}</p>
      <p class="muted">${es}</p><div>${speakButtons(text)}</div>
      <button class="mic">🎤</button>
      <div class="heard muted">Tocá el micrófono y hablá</div>
      <p><button class="btn secondary" id="skip">No puedo hablar ahora</button></p></div>`);
    $app.append(el);
    const mic = el.querySelector(".mic"), heard = el.querySelector(".heard");
    let tries = 0;
    el.querySelector("#skip").onclick = () => done(null);

    mic.onclick = () => {
      const rec = new Recognition();
      rec.lang = "en-US"; rec.maxAlternatives = 5; rec.interimResults = false;
      mic.classList.add("listening"); heard.textContent = "Escuchando…";
      rec.onresult = (e) => {
        // tomamos la alternativa que mejor coincide
        const alts = [...e.results[0]].map((a) => a.transcript);
        const best = alts.map((a) => ({ a, ...scorePronunciation(text, a) })).sort((x, y) => y.score - x.score)[0];
        tries++;
        heard.innerHTML = best.marks.map((m) => `<span class="${m.ok ? "ok" : "bad"}">${m.w}</span>`).join(" ")
          + `<div class="muted" style="font-size:15px">Entendí: "${best.a}" · ${Math.round(best.score * 100)}%</div>`;
        if (best.score >= 0.75 || tries >= 3) mic.disabled = true;
        if (best.score >= 0.75) done(true);
        else if (tries >= 3) done(false,"Seguí practicando esta, la vamos a repasar 💪");
        else { el.classList.add("shake"); setTimeout(() => el.classList.remove("shake"), 400); }
      };
      rec.onerror = (e) => { heard.textContent = e.error === "not-allowed" ? "Permití el micrófono en el navegador 🙏" : "No te escuché, probá de nuevo"; };
      rec.onend = () => mic.classList.remove("listening");
      rec.start();
    };
  },
};

document.getElementById("home-btn").onclick = renderHome;
refreshStats();
