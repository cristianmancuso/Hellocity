// =============== Voces de los personajes (audios generados con ElevenLabs) ===============
// Los audios viven en assets/voces/ con un índice (index.json: frase → archivo).
// Si una frase no tiene audio, se usa la voz del navegador como antes y se anota para generarla después.
// Generador: abrí el juego con ?voces en la dirección (ej. http://localhost:5173/?voces).
const VOZ_DIR = "assets/voces/";
const vozNorm = (t) => String(t || "").replace(/[^\p{L}\p{N}\s.,!?'’$-]/gu, "").replace(/’/g, "'").replace(/\s+/g, " ").trim();
const vozHash = (t) => { let h = 5381; for (let i = 0; i < t.length; i++) h = ((h << 5) + h + t.charCodeAt(i)) >>> 0; return h.toString(36) + t.length.toString(36); };
let VOZ_INDEX = {};
fetch(VOZ_DIR + "index.json").then((r) => (r.ok ? r.json() : {})).then((j) => (VOZ_INDEX = j || {})).catch(() => {});

let vozAudio = null, vozQueue = [];
function vozStop() { vozQueue = []; if (vozAudio) { vozAudio.onended = null; vozAudio.pause(); vozAudio = null; } }
function vozPlay(file, rate) {
  const a = new Audio(VOZ_DIR + file); a.playbackRate = rate; vozAudio = a;
  a.onended = () => { vozAudio = null; const n = vozQueue.shift(); if (n) vozPlay(n.file, n.rate); };
  a.play().catch(() => { vozAudio = null; });
}
function vozMiss(t) {
  try { const m = JSON.parse(localStorage.getItem("hc-voz-faltan") || "[]"); if (!m.includes(t) && m.length < 800) { m.push(t); localStorage.setItem("hc-voz-faltan", JSON.stringify(m)); } } catch {}
}
const _sayVoces = say;
say = function (text, voice = {}, queue = false) {
  const t = vozNorm(text), file = VOZ_INDEX[t];
  if (!file) { if (t && Object.keys(VOZ_INDEX).length) vozMiss(t); if (!queue) vozStop(); return _sayVoces.apply(this, arguments); }
  speechSynthesis?.cancel();
  const rate = S.eng === "cero" ? 0.88 : 1;
  if (queue && vozAudio) vozQueue.push({ file, rate });
  else { vozStop(); vozPlay(file, rate); }
};

// ---------- Elenco: qué voz de ElevenLabs usa cada personaje ----------
// Son voces de la biblioteca básica de ElevenLabs. Si alguna no está en tu cuenta, se elige otra parecida.
const VOZ_CAST = {
  teacher: "Sarah", player: "River", narrator: "River",
  emma: "Jessica", carlos: "Chris", lee: "Bill", lisa: "Laura", jake: "Liam", dog: "Liam", barista: "Eric", cashier: "Matilda",
  mike: "Roger", rosa: "Matilda", tourist: "Laura", mayor: "Brian", taxi: "Callum", bus: "Matilda", chef: "Callum",
  pumpjob: "Bill", dana: "Jessica", ev_tourist: "Laura", ev_grandma: "Alice", ev_police: "Sarah", pharma: "Matilda",
  shop: "Jessica", fire: "Eric", books: "George", holly: "Jessica", grey: "George", coach: "Eric", rita: "Laura",
  coachv: "Roger", tex: "Bill", vinny: "Callum", gamer: "Jessica", cinema: "Will", nightowl: "Will", wendy: "Charlotte",
  paula: "Laura", agent: "Sarah", charlie: "Will",
  ch_landlady: "Alice", ch_grocer: "Eric", ch_teller: "Laura", ch_manager: "Brian", ch_doctor: "Daniel", ch_bartender: "Liam", ch_tow: "Roger", ch_secretary: "Jessica",
  talk_t_hello: "Eric", talk_t_shop: "Charlotte", talk_t_way: "Liam", talk_t_doctor: "Daniel", talk_t_plans: "Laura",
  talk_t_complain: "Sarah", talk_t_interview: "Alice", talk_t_debate: "Brian",
};

// ---------- Todas las frases del juego, con quién las dice ----------
function vozLines() {
  const M = new Map(), es = /[áéíóúñ¿¡]/i, GEN = ["teacher", "player"];
  const ok = (t) => typeof t === "string" && t.length > 1 && t.length < 400 && /[a-z]/i.test(t) && !es.test(t) && !/[<>{}]|\$\{/.test(t);
  const add = (t, who) => { if (!ok(t)) return; t = vozNorm(t); if (!t || !/[a-z]/i.test(t)) return; const c = M.get(t); if (!c || (GEN.includes(c) && !GEN.includes(who))) M.set(t, who); };
  const seen = new WeakSet();
  const walk = (o, who, key, npc, d = 0) => {
    if (d > 10 || o == null) return;
    if (typeof o === "string") { if (["say", "reaction", "re"].includes(key)) add(o, who); else if (["en", "good"].includes(key)) add(o, npc ? "player" : who); return; }
    if (typeof o !== "object" || seen.has(o)) return; seen.add(o);
    if (Array.isArray(o)) {
      if (o.length >= 2 && typeof o[0] === "string" && typeof o[1] === "string" && !es.test(o[0]) && (es.test(o[1]) || /\b(el|la|los|que|de|un|una|es|y)\b/i.test(o[1]))) add(o[0], key === "good" || key === "bad" || npc ? "player" : who);
      o.forEach((x) => walk(x, who, key === "bad" || key === "good" ? key : "", npc, d + 1)); return;
    }
    for (const k of Object.keys(o)) { let v; try { v = o[k]; } catch { continue; } if (typeof v !== "function") walk(v, typeof o.npc === "string" ? o.npc : who, k, npc, d + 1); }
  };
  for (const n of NPCS) { let nodes; try { nodes = n.nodes; } catch {} walk(nodes, n.id, "nodes", true); }
  if (typeof TALKS !== "undefined") for (const t of TALKS) t.turns.forEach((x) => { add(x.say, "talk_" + t.id); add(x.re, "talk_" + t.id); x.hint.forEach((h) => add(h, "player")); });
  Object.entries(SHORT_INTRO).forEach(([id, v]) => add(v[0], id));
  Object.entries(SIMPLE).forEach(([k, v]) => { add(v[0], M.get(vozNorm(k)) || "teacher"); if (v[2]) add(v[2], "player"); });
  for (const k of Object.getOwnPropertyNames(window)) {
    if (!/^[A-Z][A-Z0-9_]+$/.test(k) || ["NPCS", "TALKS", "SIMPLE", "SHORT_INTRO", "VOZ_CAST", "VOZ_INDEX"].includes(k)) continue;
    let v; try { v = window.eval(k); } catch { continue; } if (v && typeof v === "object") walk(v, "teacher", k, false);
  }
  ALL_WORDS.forEach((w) => add(w, "teacher"));
  try { JSON.parse(localStorage.getItem("hc-voz-faltan") || "[]").forEach((t) => add(t, "narrator")); } catch {}
  return [...M].map(([text, who]) => ({ who, text }));
}

// ---------- Generador (solo con ?voces) ----------
function openVoiceStudio() {
  const lines = vozLines(), chars = lines.reduce((s, l) => s + l.text.length, 0);
  const done = lines.filter((l) => VOZ_INDEX[l.text]).length;
  const box = document.createElement("div"); box.className = "aichat"; box.id = "voz-studio";
  box.innerHTML = `<div class="ai-card">
    <div class="ai-head"><b>🎙️ Generador de voces</b><button class="mini" id="vz-x">Cerrar</button></div>
    <p class="small">El juego tiene <b>${lines.length}</b> frases (<b>${chars.toLocaleString("es-AR")}</b> caracteres). Ya tienen audio: <b>${done}</b>.</p>
    <ol class="small">
      <li>Creá una cuenta en <b>elevenlabs.io</b> y copiá tu clave de API (Perfil → API Keys).</li>
      <li>Pegala acá abajo. Se usa solo en este navegador y no se guarda.</li>
      <li>Tocá <b>Generar</b> y elegí la carpeta <code>assets/voces</code> del juego (creala si no existe).</li>
    </ol>
    <input id="vz-key" type="password" placeholder="Clave de ElevenLabs" autocomplete="off">
    <label class="small">Calidad: <select id="vz-model"><option value="eleven_flash_v2_5">Rápida y más barata (flash)</option><option value="eleven_multilingual_v2">Máxima calidad (cuesta el doble)</option></select></label>
    <button id="vz-go">Generar las que faltan</button>
    <div id="vz-log" class="ai-log" style="min-height:120px"></div></div>`;
  document.body.appendChild(box); busy = "voces";
  const log = (t) => { const d = document.createElement("div"); d.className = "ai-msg bot"; d.textContent = t; $("vz-log").appendChild(d); $("vz-log").scrollTop = 1e9; return d; };
  $("vz-x").onclick = () => { box.remove(); busy = null; };
  $("vz-key").onkeydown = (e) => e.stopPropagation();
  $("vz-go").onclick = async () => {
    const key = $("vz-key").value.trim(); if (!key) return log("Falta la clave.");
    if (!window.showDirectoryPicker) return log("Este navegador no permite guardar en carpetas. Usá Chrome o Edge en la computadora.");
    let dir; try { dir = await showDirectoryPicker({ mode: "readwrite" }); } catch { return; }
    const H = { "xi-api-key": key };
    let voices;
    try { const r = await fetch("https://api.elevenlabs.io/v1/voices", { headers: H }); if (r.status === 401) return log("La clave no es válida."); voices = (await r.json()).voices || []; }
    catch { return log("No se pudo conectar con ElevenLabs. Revisá tu conexión."); }
    if (!voices.length) return log("Tu cuenta no tiene voces disponibles.");
    const byName = (n) => voices.find((v) => v.name.split(/\s|-/)[0].toLowerCase() === String(n).toLowerCase());
    const pickId = (who) => (byName(VOZ_CAST[who]) || byName(VOZ_CAST.narrator) || voices[vozHash(who).charCodeAt(0) % voices.length]).voice_id;
    let index = {};
    try { index = JSON.parse(await (await (await dir.getFileHandle("index.json")).getFile()).text()); } catch {}
    const saveIndex = async () => { const w = await (await dir.getFileHandle("index.json", { create: true })).createWritable(); await w.write(JSON.stringify(index)); await w.close(); };
    const todo = lines.filter((l) => !index[l.text]);
    const model = $("vz-model").value;
    const prog = log(`Generando ${todo.length} audios…`);
    let n = 0, stop = false;
    const one = async (l) => {
      for (let tries = 0; tries < 4 && !stop; tries++) {
        const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${pickId(l.who)}?output_format=mp3_22050_32`, {
          method: "POST", headers: { ...H, "Content-Type": "application/json" }, body: JSON.stringify({ text: l.text, model_id: model }),
        }).catch(() => null);
        if (r?.ok) {
          const file = vozHash(l.text) + ".mp3", w = await (await dir.getFileHandle(file, { create: true })).createWritable();
          await w.write(await r.blob()); await w.close(); index[l.text] = file; n++;
          prog.textContent = `Generando… ${n} de ${todo.length}`; if (n % 20 === 0) await saveIndex(); return;
        }
        const body = r ? await r.text().catch(() => "") : "";
        if (r?.status === 401 || /quota|credits/i.test(body)) { stop = true; log(r?.status === 401 ? "La clave no es válida." : "Se terminaron los créditos de tu plan. Lo hecho quedó guardado; podés seguir después."); return; }
        await new Promise((res) => setTimeout(res, 2000 * (tries + 1)));
      }
    };
    const queue = [...todo];
    await Promise.all([0, 1, 2].map(async () => { while (queue.length && !stop) await one(queue.shift()); }));
    await saveIndex(); VOZ_INDEX = index;
    if (!stop) localStorage.removeItem("hc-voz-faltan");
    log(`Listo: ${n} audios nuevos. Recargá el juego para escucharlos.`);
  };
}
if (/[?&]voces\b/.test(location.search)) setTimeout(openVoiceStudio, 1200);
