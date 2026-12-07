// =============== Interiores con arte propio: clínica (PHARMACY) y bar (DINER) ===============
// Cada hoja tiene a la izquierda la habitación completa (x 10..830, y 10..1000): la estiramos sobre una grilla de 12x14.
const ROOM_ART = {
  pharmacy: { src: "assets/propio/hospital.webp", name: "CLINIC", es: "clínica",
    grid: ["XXXXXXXXXXXX", "XXXXXXXXXXXX", "XXXXXXXXXXXX", "XXXXXXXXXXXX", "XXXXXXXXXXXX",
      "Xqqqqqqqqqqq", "Xqqqq..qqqqX", "Xqqqq......X", "Xqqqq......X", "X......qqqqX", "Xqqqq..qqqqX", "Xqqqq..qqqqX", "XXXXX.XXXXXX", "XXXXXEXXXXXX"] },
  diner: { src: "assets/propio/bar.webp", name: "BAR", es: "bar",
    grid: ["XXXXXXXXXXXX", "XXXXXXXXXXXX", "XXXXXXXXXXXX", "XXXXXXXXXXXX", "Xqqqqqqqqqqq", "X...qqqqqqqX", "X..........X",
      "X..qqq.qqq.X", "X..qqq.qqq.X", "X..........X", "X.qqq...qqqX", "X.qqq...qqqX", "XXXXX.XXXXXX", "XXXXXEXXXXXX"] },
};
const RA_BOX = [10, 10, 830, 1000]; // la habitación dentro de cada hoja
for (const [id, r] of Object.entries(ROOM_ART)) {
  r.img = new Image(); r.img.src = r.src; r.img.onload = () => MAPS.city && buildMaps();
  ROOMS[id] = { name: r.name, es: r.es, floor: "tile", wall: "#9fc3e0", door: id, grid: r.grid };
}
// puertas en la ciudad
Object.assign(BUILDINGS.find((b) => b.id === "pharmacy"), { door: [45, 28], label: "CLINIC" });
Object.assign(BUILDINGS.find((b) => b.id === "diner"), { door: [53, 29] });

function paintRoomArt(id) {
  const r = ROOM_ART[id], m = MAPS[id]; if (!m || !r.img.naturalWidth) return;
  const c = m.canvas.getContext("2d"); c.setTransform(2, 0, 0, 2, 0, 0); c.imageSmoothingQuality = "high";
  const [a, b, x2, y2] = RA_BOX; c.drawImage(r.img, a, b, x2 - a, y2 - b, 0, 0, m.w * TS, m.h * TS);
}
const _bmRooms = buildMaps;
buildMaps = function () { _bmRooms(); Object.keys(ROOM_ART).forEach(paintRoomArt); };
// el cartel al entrar
const _goToRooms = goTo;
goTo = function (map, x, y, dir) { _goToRooms(map, x, y, dir); if (ROOM_ART[map]) setTimeout(() => toast(`📍 ${ROOM_ART[map].name} · ${ROOM_ART[map].es}`), 300); };

// el Dr. Patel y Joe pasan adentro
{
  const doc = NPCS.find((n) => n.id === "ch_doctor"), bar = NPCS.find((n) => n.id === "ch_bartender");
  if (doc) Object.assign(doc, { map: "pharmacy", x: 8, y: 7, dir: "down" });
  if (bar) Object.assign(bar, { map: "diner", x: 7, y: 6, dir: "down" });
  if (typeof CAPS !== "undefined") {
    CAPS.find((c) => c.id === "hospital").where = "la CLINIC (el edificio de la farmacia, zona East)";
    CAPS.find((c) => c.id === "hospital").tip = "Uy… parece que te enfermaste. Entrá a la CLINIC (el edificio de la farmacia): el Dr. Patel te va a atender.";
    CAPS.find((c) => c.id === "bar").where = "adentro del DINER, en la zona East";
    CAPS.find((c) => c.id === "bar").tip = "¡Ya tenés amigos! Esta noche salen al bar: entrá al DINER y Joe, el barman, te enseña a pedir.";
  }
}
QUESTS.forEach((q) => { q.text = q.text.replace("la CLINIC, en la zona East (al lado de la farmacia)", "la CLINIC (el edificio de la farmacia, zona East)").replace("el bar del DINER, en la zona East", "adentro del DINER, en la zona East"); });

// ---------- Pasar por detrás de los muebles ----------
// recortes [x1, y1, x2, y2] en la hoja; si los pies del jugador quedan más arriba que la base del mueble, el mueble se redibuja encima
const ROOM_PROPS = {
  pharmacy: [[75, 115, 230, 380], [245, 220, 325, 385], [360, 250, 475, 375], [505, 245, 780, 465], [65, 400, 185, 650], [180, 550, 245, 640], [200, 430, 325, 615], [50, 725, 315, 870], [485, 640, 785, 840]],
  diner: [[115, 195, 235, 345], [235, 255, 300, 345], [295, 280, 735, 445], [195, 495, 395, 670], [480, 495, 685, 670], [105, 660, 325, 840], [545, 660, 765, 840], [50, 735, 125, 845]],
};
{
  const _drawRooms = draw;
  draw = function () {
    _drawRooms();
    const r = ROOM_ART[S.map], m = MAPS[S.map]; if (!r || !m || !r.img.naturalWidth || S.inCar) return;
    const [a, b, x2, y2] = RA_BOX, kx = (m.w * TS) / (x2 - a), ky = (m.h * TS) / (y2 - b);
    const ox = camX4(), oy = camY4(), feet = S.y * TS, px = S.x * TS;
    ctx.setTransform(2, 0, 0, 2, 0, 0); ctx.imageSmoothingQuality = "high";
    ROOM_PROPS[S.map].forEach(([u1, v1, u2, v2]) => {
      const X1 = (u1 - a) * kx, Y1 = (v1 - b) * ky, X2 = (u2 - a) * kx, Y2 = (v2 - b) * ky;
      // el personaje ocupa ~1 tile de ancho y ~2 de alto por encima de sus pies
      if (feet < Y2 && feet > Y1 && px + TS * 0.6 > X1 && px - TS * 0.6 < X2)
        ctx.drawImage(r.img, u1, v1, u2 - u1, v2 - v1, X1 - ox, Y1 - oy, X2 - X1, Y2 - Y1);
    });
    ctx.setTransform(1, 0, 0, 1, 0, 0);
  };
}
