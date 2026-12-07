// ---------- Modo historieta ----------
function renderStory(story) {
  speechSynthesis?.cancel();
  document.querySelector(".footer")?.remove();
  $app.innerHTML = "";
  const top = h(`<div class="lesson-top">
    <button class="close" title="Salir">✕</button>
    <div class="progress"><div style="width:0%"></div></div></div>`);
  top.querySelector(".close").onclick = renderHome;
  const strip = h(`<div class="strip">
    <div class="comic-title" style="background:${story.color}">${story.cover} ${story.title}</div>
    <div class="caption intro">${story.intro}</div></div>`);
  $app.append(top, strip);
  const bar = top.querySelector(".progress > div");
  let idx = 0, firstTry = 0;

  const showPanel = () => {
    bar.style.width = `${(idx / story.panels.length) * 100}%`;
    if (idx >= story.panels.length) return finish();
    const p = story.panels[idx];
    let tries = 0;
    const [before, after] = p.line.split("___");
    const el = h(`<div class="panel">
      <div class="caption">${p.narration}</div>
      <div class="stage" style="background:${p.bg}">
        ${p.hint ? `<div class="hint">${p.hint}</div>` : ""}
        <div class="actors">${p.scene.map((a) => `<span>${a}</span>`).join("")}</div>
      </div>
      <div class="bubble"><b>${p.speaker}:</b> ${before}<span class="blank">?</span>${after}</div>
      <div class="explain"></div>
      <div class="choices"></div>
    </div>`);
    strip.append(el);
    el.scrollIntoView({ behavior: "smooth", block: "start" });

    const stage = el.querySelector(".stage"), actors = el.querySelector(".actors");
    const blank = el.querySelector(".blank"), explain = el.querySelector(".explain");
    const choices = el.querySelector(".choices");

    shuffle(p.options).forEach((o) => {
      const b = h(`<button class="choice">${o.word} <span data-say="${o.word}" class="mini">🔊</span></button>`);
      b.onclick = () => choose(o, b);
      choices.append(b);
    });

    function setScene(list, fx) {
      actors.className = "actors";
      actors.innerHTML = list.map((a) => `<span>${a}</span>`).join("");
      void actors.offsetWidth; // reinicia la animación
      if (fx) actors.classList.add("fx-" + fx);
    }

    function choose(o, btn) {
      say(o.word);
      if (o.ok) {
        if (tries === 0) firstTry++;
        state.xp += tries === 0 ? 10 : 5; save(); refreshStats();
        blank.textContent = o.word; blank.classList.add("filled");
        setScene(p.scene, "pop");
        choices.innerHTML = "";
        explain.className = "explain good";
        explain.innerHTML = `✅ <b>${o.word}</b> = ${o.es}<div class="trad">“${p.line.replace("___", o.word)}” → ${p.es}</div>
          <div class="row">
            <button class="speak-btn" data-say="${p.line.replace("___", o.word)}">🔊</button>
            <button class="speak-btn slow" data-say="${p.line.replace("___", o.word)}" data-slow="1">🐢</button>
            ${Recognition ? `<button class="speak-btn mic-mini">🎤 Decilo vos</button>` : ""}
            <button class="btn next">Seguir ▶</button>
          </div><div class="heard"></div>`;
        setTimeout(() => say(p.line.replace("___", o.word)), 500);
        explain.querySelector(".mic-mini")?.addEventListener("click", (e) =>
          listen(p.line.replace("___", o.word), e.currentTarget, explain.querySelector(".heard")));
        explain.querySelector(".next").onclick = (e) => { e.target.closest(".row").remove(); idx++; showPanel(); };
      } else {
        tries++;
        btn.disabled = true; btn.classList.add("crossed");
        stage.classList.add("weird");
        setScene(o.sceneWrong || ["❓"], o.fx);
        blank.textContent = o.word; blank.classList.add("wrongword");
        explain.className = "explain bad";
        explain.innerHTML = `<div class="reaction">💥 ${o.reaction}</div>
          ❌ Elegiste <b>“${o.word}”</b>, que significa <b>“${o.es}”</b>. No tiene sentido acá.
          <div class="trad">Pista: la frase quiere decir “${p.es}”</div>
          <button class="btn secondary retry">↩ Probar otra palabra</button>`;
        explain.querySelector(".retry").onclick = () => {
          stage.classList.remove("weird"); setScene(p.scene);
          blank.textContent = "?"; blank.classList.remove("wrongword");
          explain.className = "explain"; explain.innerHTML = "";
        };
        if (!state.mistakes.includes(o.word)) { /* solo registramos palabras del vocabulario */ }
      }
    }
  };

  function listen(text, btn, out) {
    const rec = new Recognition();
    rec.lang = "en-US"; rec.maxAlternatives = 5;
    btn.classList.add("listening"); out.textContent = "Escuchando…";
    rec.onresult = (e) => {
      const alts = [...e.results[0]].map((a) => a.transcript);
      const best = alts.map((a) => ({ a, ...scorePronunciation(text, a) })).sort((x, y) => y.score - x.score)[0];
      out.innerHTML = best.marks.map((m) => `<span class="${m.ok ? "ok" : "bad"}">${m.w}</span>`).join(" ")
        + ` · ${Math.round(best.score * 100)}% ${best.score >= 0.75 ? "🎉" : "— probá de nuevo"}`;
      if (best.score >= 0.75) { state.xp += 5; save(); refreshStats(); }
    };
    rec.onerror = (e) => (out.textContent = e.error === "not-allowed" ? "Permití el micrófono 🙏" : "No te escuché, probá de nuevo");
    rec.onend = () => btn.classList.remove("listening");
    rec.start();
  }

  function finish() {
    touchStreak();
    state.done["story-" + story.id] = (state.done["story-" + story.id] || 0) + 1;
    state.xp += 20; save(); refreshStats();
    const end = h(`<div class="panel center">
      <div class="stage" style="background:linear-gradient(#fff6b8,#ffd93d)"><div class="actors fx-pop"><span>🏆</span></div></div>
      <div class="caption">${story.ending}</div>
      <p class="muted">Acertaste ${firstTry} de ${story.panels.length} al primer intento · +20 ⭐</p>
      <button class="btn">Volver al inicio</button></div>`);
    end.querySelector("button").onclick = renderHome;
    strip.append(end);
    end.scrollIntoView({ behavior: "smooth" });
    say("The end! Great job!");
  }

  showPanel();
}
