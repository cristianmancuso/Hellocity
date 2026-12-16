// Genera las voces de los personajes con VoiceStudio (local y gratis) en assets/voces/.
// Uso: node tools/voces-voicestudio.mjs <lines.json>
//   lines.json = [{ who, text }] — se obtiene en el juego con vozLines() (ver voces.js).
// Necesita VoiceStudio abierto (http://localhost:3900) y ffmpeg para achicar los mp3.
// Se puede cortar y volver a correr: salta los audios que ya existen.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const API = process.env.VOICESTUDIO_URL || "http://localhost:3900";
const OUT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, "$1")), "../assets/voces");
const lines = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));

// Igual que vozHash en voces.js
const vozHash = (t) => { let h = 5381; for (let i = 0; i < t.length; i++) h = ((h << 5) + h + t.charCodeAt(i)) >>> 0; return h.toString(36) + t.length.toString(36); };

// Elenco: [género, edad, tono, acento]. Edad: child, teenager, young adult, middle-aged, elderly. Tono: low pitch, high pitch o Auto.
const F = "female", M = "male", US = "american accent", UK = "british accent";
const CAST = {
  teacher: [F, "middle-aged", "Auto", US], player: [M, "young adult", "Auto", US], narrator: [F, "young adult", "Auto", US],
  emma: [F, "teenager", "high pitch", US], carlos: [M, "young adult", "Auto", US], lee: [M, "elderly", "low pitch", US],
  lisa: [F, "young adult", "Auto", US], jake: [M, "teenager", "Auto", US], dog: [M, "teenager", "Auto", US],
  barista: [M, "young adult", "high pitch", US], cashier: [F, "young adult", "high pitch", US], mike: [M, "middle-aged", "low pitch", US],
  rosa: [F, "middle-aged", "Auto", US], tourist: [F, "young adult", "high pitch", UK], mayor: [M, "middle-aged", "low pitch", US],
  taxi: [M, "middle-aged", "Auto", US], bus: [F, "middle-aged", "low pitch", US], chef: [M, "middle-aged", "high pitch", US],
  pumpjob: [M, "elderly", "Auto", US], dana: [F, "young adult", "Auto", US], ev_tourist: [F, "young adult", "high pitch", UK],
  ev_grandma: [F, "elderly", "high pitch", US], ev_police: [F, "middle-aged", "Auto", US], pharma: [F, "middle-aged", "high pitch", US],
  shop: [F, "young adult", "high pitch", US], fire: [M, "young adult", "low pitch", US], books: [M, "elderly", "Auto", UK],
  holly: [F, "teenager", "high pitch", US], grey: [M, "middle-aged", "low pitch", UK], coach: [M, "young adult", "Auto", US],
  rita: [F, "middle-aged", "Auto", US], coachv: [M, "young adult", "low pitch", US], tex: [M, "middle-aged", "low pitch", US],
  vinny: [M, "middle-aged", "Auto", US], gamer: [F, "teenager", "Auto", US], cinema: [M, "teenager", "Auto", US],
  nightowl: [M, "young adult", "low pitch", US], wendy: [F, "young adult", "Auto", US], paula: [F, "young adult", "low pitch", US],
  agent: [F, "middle-aged", "high pitch", US], charlie: [M, "teenager", "high pitch", US],
  ch_landlady: [F, "elderly", "Auto", US], ch_grocer: [M, "middle-aged", "high pitch", US], ch_teller: [F, "young adult", "Auto", US],
  ch_manager: [M, "middle-aged", "Auto", US], ch_doctor: [M, "middle-aged", "Auto", "indian accent"], ch_bartender: [M, "young adult", "low pitch", US],
  ch_tow: [M, "middle-aged", "low pitch", US], ch_secretary: [F, "young adult", "high pitch", US],
};
// Las charlas usan la voz del personaje que las da
Object.assign(CAST, { talk_t_hello: CAST.barista, talk_t_shop: CAST.wendy, talk_t_way: CAST.jake, talk_t_doctor: CAST.ch_doctor,
  talk_t_plans: CAST.rita, talk_t_complain: CAST.ch_teller, talk_t_interview: CAST.agent, talk_t_debate: CAST.mayor });
const castKey = (who) => (CAST[who] ? Object.entries(CAST).find(([, v]) => v === CAST[who])[0] : "narrator");

async function profiles() {
  const r = await fetch(`${API}/profiles`); const j = await r.json();
  return Array.isArray(j) ? j : j.profiles || j.items || [];
}
async function ensureProfile(key, have) {
  const name = `HC · ${key}`, found = have.find((p) => p.name === name);
  if (found) return found.id;
  const [g, a, p, acc] = CAST[key];
  let seed = 11; for (const c of key) seed = (seed * 31 + c.charCodeAt(0)) % 100000;
  const vd = { Gender: g, Age: a, Pitch: p, Style: "Auto", EnglishAccent: acc };
  const instruct = [g, a, p, acc].filter((x) => x !== "Auto").join(", ");
  const fd = new FormData();
  Object.entries({ name, kind: "design", seed: String(seed), language: "English", vd_states: JSON.stringify(vd), instruct }).forEach(([k, v]) => fd.append(k, v));
  const r = await fetch(`${API}/profiles`, { method: "POST", body: fd });
  if (!r.ok) throw new Error(`No se pudo crear la voz ${key}: ${await r.text()}`);
  const j = await r.json(); have.push(j); console.log(`🎭 Voz creada: ${name} (${instruct})`); return j.id;
}

const health = await fetch(`${API}/health`).then((r) => r.json()).catch(() => null);
if (!health) { console.error("VoiceStudio no responde en " + API + ". Abrí la app y probá de nuevo."); process.exit(1); }
fs.mkdirSync(OUT, { recursive: true });
const idxPath = path.join(OUT, "index.json");
const index = fs.existsSync(idxPath) ? JSON.parse(fs.readFileSync(idxPath, "utf8")) : {};
const have = await profiles(), ids = {};
const todo = lines.filter((l) => !index[l.text] || !fs.existsSync(path.join(OUT, index[l.text])));
console.log(`${lines.length} frases, faltan ${todo.length}.`);
let n = 0; const t0 = Date.now();
for (const l of todo) {
  const key = castKey(l.who);
  ids[key] ??= await ensureProfile(key, have);
  const file = vozHash(l.text) + ".mp3", tmp = path.join(OUT, "_tmp.mp3");
  let ok = false;
  for (let tries = 0; tries < 3 && !ok; tries++) {
    const r = await fetch(`${API}/v1/audio/speech`, { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model: "omnivoice", voice: ids[key], input: l.text, response_format: "mp3", language: "en" }) }).catch(() => null);
    if (r?.ok) {
      fs.writeFileSync(tmp, Buffer.from(await r.arrayBuffer()));
      try { execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", tmp, "-ac", "1", "-b:a", "40k", path.join(OUT, file)]); fs.unlinkSync(tmp); }
      catch { fs.renameSync(tmp, path.join(OUT, file)); }
      ok = true;
    } else { console.warn(`  reintento (${r?.status}) ${l.text.slice(0, 50)}`); await new Promise((s) => setTimeout(s, 3000)); }
  }
  if (!ok) { console.warn(`✗ Falló: ${l.text}`); continue; }
  index[l.text] = file; n++;
  if (n % 20 === 0 || n === todo.length) {
    fs.writeFileSync(idxPath, JSON.stringify(index));
    const eta = ((Date.now() - t0) / n) * (todo.length - n) / 60000;
    console.log(`${n}/${todo.length} · faltan ~${Math.ceil(eta)} min`);
  }
}
fs.writeFileSync(idxPath, JSON.stringify(index));
console.log(`Listo: ${n} audios nuevos en ${OUT}`);
