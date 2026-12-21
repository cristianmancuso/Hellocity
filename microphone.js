// Una sola captura por página. El medidor usa únicamente audio local.
const microphone = (() => {
  let cancel = null;
  const stop = () => cancel?.();
  const message = (code) =>
    ({
      "not-allowed": "Permití el micrófono en el navegador y en Windows.",
      "service-not-allowed": "El navegador bloqueó el reconocimiento de voz.",
      "audio-capture": "Revisá la entrada de micrófono en Windows.",
      network: "Falló el servicio de voz. Revisá la conexión.",
      unsupported: "El navegador no admite dictado. Probá con Edge o Chrome.",
    })[code] || "No te escuché. Acercate al micrófono y probá otra vez.";

  function listen(button, result, error) {
    stop();
    const R = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!R) return error(message("unsupported"));
    window.speechSynthesis?.cancel();
    window.vozStop?.();
    let rec, timer;
    const label = button.textContent;
    const finish = () => {
      if (cancel !== abort) return false;
      cancel = null;
      clearTimeout(timer);
      button.textContent = label;
      button.classList.remove("listening");
      return button.isConnected && !button.closest(".hidden");
    };
    const abort = () => {
      finish();
      rec?.abort();
    };
    cancel = abort;
    button.textContent = button.id === "d-mic" ? "🎙️ Escuchando… Tocá para cancelar" : "🎙️ Escuchando…";
    button.classList.add("listening");
    try {
      rec = new R();
      rec.lang = "en-US";
      rec.maxAlternatives = 5;
      rec.onresult = (e) => {
        if (!finish()) return;
        const texts = Array.from(e.results[0], (a) => a.transcript.trim()).filter(Boolean);
        if (texts.length) result(texts);
        else error(message());
      };
      rec.onerror = (e) => {
        if (finish()) error(message(e.error));
      };
      rec.onend = () => {
        if (finish()) error(message());
      };
      timer = setTimeout(() => {
        const visible = finish();
        rec.abort();
        if (visible) error(message());
      }, 15000);
      rec.start();
    } catch {
      if (finish()) error(message("audio-capture"));
    }
  }

  async function check(button, meter, status) {
    stop();
    let stream,
      ctx,
      frame,
      timeout,
      peak = 0;
    const close = () => {
      if (cancel === close) cancel = null;
      clearTimeout(timeout);
      cancelAnimationFrame(frame);
      stream?.getTracks().forEach((t) => t.stop());
      ctx?.close();
      button.disabled = false;
    };
    cancel = close;
    button.disabled = true;
    meter.value = 0;
    status.textContent = "Permití el acceso y hablá durante cinco segundos.";
    try {
      window.vozStop?.();
      window.speechSynthesis?.cancel();
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (cancel !== close || !button.isConnected) return close();
      const device = stream.getAudioTracks()[0].label || "Micrófono";
      ctx = new AudioContext();
      await ctx.resume();
      if (cancel !== close) return;
      const analyser = ctx.createAnalyser();
      ctx.createMediaStreamSource(stream).connect(analyser);
      const data = new Float32Array(analyser.fftSize);
      status.textContent = device + " · Hablá ahora.";
      function read() {
        if (!button.isConnected || button.closest(".hidden")) return close();
        analyser.getFloatTimeDomainData(data);
        const rms = Math.sqrt(data.reduce((sum, x) => sum + x * x, 0) / data.length);
        peak = Math.max(peak, rms);
        meter.value = Math.min(1, rms * 10);
        frame = requestAnimationFrame(read);
      }
      read();
      timeout = setTimeout(() => {
        close();
        status.textContent =
          device +
          (peak > 0.002
            ? " · Se detectó sonido."
            : " · Sin señal clara. Revisá el silencio y la entrada predeterminada en Windows.");
      }, 5000);
    } catch (e) {
      close();
      status.textContent = message(e.name === "NotAllowedError" ? "not-allowed" : "audio-capture");
    }
  }
  addEventListener("pagehide", stop);
  return { stop, listen, check, message };
})();
