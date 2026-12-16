let audioContext;
let audioModem;

function tocarModem() {
  if (!document.getElementById("somModem").checked) {
    return;
  }

  pararModem();

  audioContext = audioContext || new AudioContext();
  audioContext.resume();

  const inicio = audioContext.currentTime;

  audioModem = audioContext.createGain();
  audioModem.gain.value = 0.08;
  audioModem.connect(audioContext.destination);

  function emitirTom(frequencia, atraso, duracao, tipo) {
    const oscilador = audioContext.createOscillator();

    oscilador.type = tipo;
    oscilador.frequency.value = frequencia;

    oscilador.connect(audioModem);

    oscilador.start(inicio + atraso);
    oscilador.stop(inicio + atraso + duracao);
  }

  // Tom de linha telefônica
  emitirTom(425, 0, 0.8, "sine");

  // Discagem
  for (let i = 0; i < 7; i++) {
    emitirTom(697, 1 + i * 0.18, 0.12, "sine");
    emitirTom(1209 + (i % 3) * 127, 1 + i * 0.18, 0.12, "sine");
  }

  // Resposta do modem remoto
  emitirTom(2100, 2.7, 0.9, "sine");

  // Negociação de conexão
  for (let i = 0; i < 30; i++) {
    const frequencia = 600 + Math.random() * 2400;

    emitirTom(frequencia, 3.8 + i * 0.1, 0.09, "triangle");
  }

  emitirTom(1800, 6.9, 0.5, "sine");
}

function pararModem() {
  if (audioModem) {
    audioModem.disconnect();
    audioModem = null;
  }
}
