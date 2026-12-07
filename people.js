// =============== Personajes nuevos (assets/personajes/nuevos): cada uno con su propia cara ===============
// g{fila}_{col}: hoja de 60 personas · o{fila}_{col}: hoja de oficios. Solo tienen el cuadro de frente.
const NUEVOS = {
  fire: "g2_8", cinema: "g1_2", ch_tow: "o1_0",
  ch_bartender: "g2_0", paula: "g3_9", ch_grocer: "g3_10",
  wendy: "g2_3", ch_secretary: "o1_4", ch_landlady: "o0_4",
  nightowl: "g3_8", ch_doctor: "o0_2", gamer: "g1_3",
  vinny: "g2_4", charlie: "g1_4", coachv: "g1_8", ch_teller: "g3_5",
  tex: "o1_1", agent: "g3_4", ch_manager: "g2_1",
  coach: "g0_11", pumpjob: "g2_2",
};
Object.entries(NUEVOS).forEach(([id, f]) => {
  const key = "n_" + f, file = "nuevos/" + f;
  if (!WALK_IMG[file]) { const im = new Image(); im.onload = () => delete CHAR[JSON.stringify({ ai: key })]; im.src = `assets/personajes/${file}.png`; WALK_IMG[file] = im; }
  WALK_FILE[key] = file;
  const n = NPCS.find((x) => x.id === id); if (n) n.look = { ai: key };
});
