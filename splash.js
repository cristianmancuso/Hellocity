// ---------- Pantalla de presentación: Mancuso Digital Game ----------
(() => {
  const sp = document.createElement("div"); sp.id = "splash";
  sp.innerHTML = `<div class="sp-in"><img class="sp-mark" src="assets/propio/mancuso-logo.svg" alt="Mancuso"><div class="sp-name">MANCUSO</div><div class="sp-sub">DIGITAL GAME</div><div class="sp-line"></div><div class="sp-pres">presenta</div></div><div class="sp-skip">Tocá o apretá una tecla para saltar</div>`;
  document.body.appendChild(sp);
  let gone = false;
  const close = () => { if (gone) return; gone = true; sp.classList.add("out"); setTimeout(() => sp.remove(), 700); removeEventListener("keydown", key, true); };
  const key = (e) => { e.stopPropagation(); e.preventDefault(); close(); };
  addEventListener("keydown", key, true); sp.onclick = close;
  setTimeout(close, 3600);
})();
