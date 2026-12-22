// Jingle Bells, 16 bars. Each character lasts one beat, dots let a note ring.
const melody = [
  "EEE.", "EEE.", "EGC.", "D.E.",
  "FFFF", "FEEE", "EDDE", "D.G.",
  "EEE.", "EEE.", "EGC.", "D.E.",
  "FFFF", "FEEE", "GGFD", "C...",
];
const chords = ["CEG","CEG","CEG","CEG","FAC","CEG","GBD","GBD",
  "CEG","CEG","CEG","CEG","FAC","CEG","GBD","CEG"];
const pitch: Record<string, number> = { C:0, D:2, E:4, F:5, G:7, A:9, B:11 };

export function musicBox(context: AudioContext) {
  const rate = 24000;
  const beat = 0.31;
  const buffer = context.createBuffer(1, rate * beat * 64, rate);
  const samples = buffer.getChannelData(0);

  function chime(note: string, start: number, backing = false) {
    if (note === ".") return;
    const hz = (backing ? 130.813 : 523.251) * 2 ** (pitch[note] / 12);
    const offset = Math.round(start * beat * rate);
    for (let i = 0; i < rate * 1.8; i++) {
      const t = i / rate;
      const phase = 2 * Math.PI * hz * t;
      const envelope = Math.min(t * 150, 1) * Math.exp(-4 * t);
      const tone = Math.sin(phase) + .24 * Math.sin(phase * 2.003)
        + .12 * Math.sin(phase * 4.16) * Math.exp(-8 * t);
      samples[(offset + i) % samples.length] += (backing ? .045 : .085) * envelope * tone;
    }
  }

  melody.forEach((bar, index) => {
    for (let i = 0; i < 4; i++) {
      chime(bar[i], index * 4 + i);
      chime(chords[index][[0, 2, 1, 2][i]], index * 4 + i, true);
    }
  });
  const player = context.createBufferSource();
  player.buffer = buffer;
  player.loop = true;
  player.connect(context.destination);
  player.start();
}
