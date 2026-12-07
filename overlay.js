// =============== Capa nítida: los textos del mapa se dibujan en alta resolución (sin pixelar) ===============
const OV = document.createElement("canvas");
OV.id = "overlay";
$("canvas").after(OV);
const OVC = OV.getContext("2d");
let ovFresh = false;
// devuelve el contexto listo para dibujar en las mismas coordenadas del juego (VW*TS x VH*TS)
function ovCtx() {
  const r = $("canvas").getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
  const w = Math.round(r.width * dpr), h = Math.round(r.height * dpr);
  if (OV.width !== w || OV.height !== h) { OV.width = w; OV.height = h; }
  if (!ovFresh) { OVC.setTransform(1, 0, 0, 1, 0, 0); OVC.clearRect(0, 0, w, h); ovFresh = true; requestAnimationFrame(() => (ovFresh = false)); }
  OVC.setTransform(w / (VW * TS), 0, 0, h / (VH * TS), 0, 0);
  return OVC;
}
