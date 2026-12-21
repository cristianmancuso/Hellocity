// Desde la raíz del proyecto con Playwright instalado: node tools/check-course.cjs
// El navegador usa almacenamiento efímero. Simulamos viajes, esperas, días y recompensas.
const { chromium } = require("playwright");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
async function main() {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
  try {
    const page = await browser.newPage({ reducedMotion: "reduce" });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.route("**/*", (route) => {
      const url = new URL(route.request().url());
      if (url.origin !== "http://localhost:5189") return route.abort();
      const file = path.resolve(root, decodeURIComponent(url.pathname.slice(1)));
      if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile())
        return route.fulfill({ status: 404 });
      return route.fulfill({ path: file });
    });
    await page.goto("http://localhost:5189/index.html", { waitUntil: "domcontentloaded" });
    await page.waitForSelector("#play:enabled");
    const summary = await page.evaluate(async () => {
      const assert = (v, msg) => {
        if (!v) throw Error(msg + " / " + busy + " / " + $("goal").textContent);
      };
      const report = [];
      showTitle(false);
      S.started = true;
      S.firstSteps = true;
      S.tutDone = true;
      gainXP = () => {};
      say = () => {};
      celebrate = () => {};
      questDone = () => {};
      showDiploma = () => {};
      const timeout = window.setTimeout;
      window.setTimeout = (f, ms, ...a) => timeout(f, Math.min(ms, 3), ...a);
      const wait = () => new Promise((r) => timeout(r, 32));
      const until = async (f) => {
        for (let i = 0; i < 20 && !f(); i++) await wait();
      };
      const npc = (id) => NPCS.find((n) => n.id === id);
      const routes = new Set();
      function route(n) {
        const saved = { map: S.map, x: S.x, y: S.y };
        const reach = (map, x, y, extra = {}) => {
          const grid = MAPS[map].grid;
          Object.assign(
            S,
            map === "city"
              ? { map, x: 21.5, y: 19.5 }
              : { map, x: grid.at(-1).indexOf("E") + 0.5, y: grid.length - 1.4 },
          );
          if (!walkingRoute({ x, y, ...extra }).length && Math.hypot(S.x - x, S.y - y) > 1.4)
            routes.add(n.id + " " + map);
        };
        if (n.map !== "city") {
          const door = BUILDINGS.find((b) => b.id === n.map)?.door;
          if (door) reach("city", door[0] + 0.5, door[1] + 0.5, { door: true });
          else routes.add("door " + n.map);
        }
        reach(n.map, n.x + 0.5, n.y + 0.5, { teacherDesk: n.id === "teacher" });
        Object.assign(S, saved);
      }
      const speakTo = (id) => {
        const n = npc(id);
        assert(n && MAPS[n.map] && !n.hidden?.(S), "absent " + id);
        assert(npcsOn(n.map).includes(n), "invisible " + id);
        route(n);
        openDialog(n, n.start(S));
      };
      const answerAll = async () => {
        for (let i = 0; DLG && i < 14; i++) {
          const idx = DLG.opts.findIndex((o) => o.ok && (o.do || o.next));
          const j = idx < 0 ? DLG.opts.findIndex((o) => o.ok) : idx;
          assert(j >= 0, "sin respuesta " + DLG.npc.id);
          choose(j);
          await wait();
        }
        assert(!DLG, "dialogo " + DLG?.npc.id);
      };
      const quiz = async () => {
        assert(QZ?.items?.length, "quiz vacío");
        for (const q of QZ.items) {
          assert(q.a && QZ.opts.includes(q.a), "opciones " + q.q);
          $("quizbox").querySelectorAll(".opt")[QZ.opts.indexOf(q.a)].click();
          $("qz-next").click();
        }
        await wait();
        await wait();
        $("qz-close").click();
        await wait();
      };
      const lesson = async (id) => {
        speakTo("teacher");
        await answerAll();
        await until(() => LES);
        assert(LES?.l.id === id, "esperaba " + id + " recibí " + LES?.l.id);
        while (!LES.quiz) lessonNext();
        for (let i = 0; i < 25 && !LES.passed; i++) {
          let q = LES.quiz;
          quizPick(q.opts.indexOf(q.queue[0].options[0]));
          await wait();
        }
        assert(lessonDone(S, id), "lesson " + id);
        $("l-close").click();
        await wait();
        report.push(id);
      };
      const vocab = async (id, key) => {
        speakTo(id);
        await answerAll();
        await until(() => $("voc-go"));
        for (let j = 0; j < 6 && !S.hist["voc_" + key]; j++) {
          assert($("voc-go") && busy === "quiz", "vocab " + id);
          $("voc-go").click();
          await quiz();
        }
        assert(S.hist["voc_" + key], key);
      };
      const exam = async (id) => {
        assert(levelReady(levelTarget()), "locked " + id);
        openMyEnglish();
        $("me-exam").click();
        assert(QZ.items.length === 12, "examen incompleto " + id);
        await quiz();
        assert(cefr() === id, "exam " + id);
        report.push(id);
      };
      openBases();
      for (let i = 0; i < BASES.length; i++) {
        $("bases-go").click();
        await quiz();
      }
      assert(S.basesDone, "bases");
      $("bases-ok").click();
      closeDialog();
      await lesson("l1");
      for (const c of CAPS) {
        if (lessonDue()) await lesson(lessonDue().id);
        if (cefr() === "Pre-A1" && levelReady(levelTarget())) await exam("A1");
        const id = "ch_" + c.host;
        await vocab(id, c.id);
        for (const who of MEET[c.id]) {
          speakTo(who);
          assert(S.hist.met[who], "met " + who);
          closeDialog();
        }
        const talk = async (id) => {
          speakTo(id);
          await answerAll();
        };
        if (c.id === "compras") {
          await talk("barista");
          for (const item of S.list) {
            assert(shelfOf(item), item);
            openShelf(item);
            await answerAll();
          }
          await talk("cashier");
        }
        if (c.id === "taller") {
          await talk("mike");
          await talk("rosa");
        }
        if (c.id === "muni") {
          await talk("mayor");
          assert(S.askedKeys, "keys");
          Object.assign(S, { map: "city", x: 19.5, y: 5.6 });
          interact();
          assert(S.keysFound, "llaves");
          await talk("mayor");
          await talk("tourist");
          while (lessonDue()) await lesson(lessonDue().id);
          await talk("mayor");
        }
        await talk(id);
        assert(chDone(S, c), c.id + " " + c.extra.filter((e) => !e.done(S)).map((e) => e.text));
        report.push(c.id);
      }
      await exam("A2");
      for (const [level, next, missions] of [
        ["B1", b1Next, B1_MISSIONS],
        ["B2", b2Next, B2_MISSIONS],
        ["C1", c1Next, C1_MISSIONS],
      ]) {
        for (let j = 0; j < 14; j++) {
          const step = next();
          if (!step || step.kind === "exam") break;
          if (step.kind === "lesson") {
            await lesson(step.id);
            continue;
          }
          const m = step.m,
            k = level.toLowerCase();
          assert(guideTarget()?.map === npc(m.npc)?.map, "guide " + m.id);
          await vocab(m.npc, k + "_" + m.id);
          speakTo(m.npc);
          await answerAll();
          assert(S[k]?.[m.id], "mission " + m.id);
          report.push(m.id);
        }
        assert(
          missions.every((m) => S[level.toLowerCase()]?.[m.id]),
          "missing " + level,
        );
        await exam(level);
      }
      const doTalk = async (id) => {
        speakTo(id);
        await answerAll();
        await wait();
      };
      for (const who of ["grey", ...Object.keys(CLUES), "grey", "paula", "vinny", "tex"])
        await doTalk(who);
      for (let i = 0; i < CHAPTERS.length; i++) {
        S.storyDay = "";
        await doTalk("rita");
      }
      await doTalk("agent");
      await until(() => S.nyTrip || DLG);
      if (DLG) await answerAll();
      if (busy === "popup") closePopup();
      speakTo("gamer");
      const random = Math.random;
      Math.random = () => 0;
      choose(DLG.opts.findIndex((o) => o.en.includes("Hangman")));
      await until(() => document.querySelector("[data-c]"));
      Math.random = random;
      for (const c of new Set(MG_WORDS()[0])) document.querySelector('[data-c="' + c + '"]').click();
      $("qz-exit").click();
      sitBuild();
      for (const n of SIT_NPCS) await doTalk(n.id);
      const missing = QUESTS.filter((q) => !q.done(S)).map((q) => q.text);
      assert(!missing.length, missing.join(" "));
      assert(!routes.size, "Sin ruta " + [...routes].join(", "));
      assert(cefr() === "C1" && LESSONS.every((l) => lessonDone(S, l.id)), "Curso incompleto");
      assert(JSON.parse(localStorage.getItem(SAVE_KEY)).cert.C1, "C1 no se guardó");
      openPanel("quests");
      assert($("panel").innerText.includes("C1"), "panel");
      return { steps: report, quests: QUESTS.length, level: cefr() };
    });
    if (errors.length) throw Error(errors.join("\n"));
    console.log(summary);
  } finally {
    await browser.close();
  }
}
main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
