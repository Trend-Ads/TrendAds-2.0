// Auld Lang Syne, gentle celebratory music-box arrangement for New Year.
// Notes use standard note names + optional octave marker (e.g. G4, C5, D5).
const melody: (string | null)[] = [
  "G4", "C5", "C5", "C5", "E5", "D5", "C5", "D5",
  "E5", "C5", "C5", "E5", "G5", "A5", null, "A5",
  "G5", "E5", "E5", "C5", "D5", "C5", "D5", "E5",
  "C5", "A4", "A4", "G4", "C5", null, null, null,
];

const chords: string[] = [
  "CEG", "CEG", "CEG", "CEG", "GBD", "GBD", "CEG", "GBD",
  "CEG", "CEG", "CEG", "CEG", "CEG", "FAC", "FAC", "FAC",
  "CEG", "CEG", "CEG", "CEG", "GBD", "GBD", "GBD", "CEG",
  "FAC", "FAC", "FAC", "GBD", "CEG", "CEG", "CEG", "CEG",
];

const semitones: Record<string, number> = {
  C: 0,
  D: 2,
  E: 4,
  F: 5,
  G: 7,
  A: 9,
  B: 11,
};

function noteToHz(note: string): number {
  const letter = note[0];
  const octave = Number(note.slice(1));
  const midi = (octave + 1) * 12 + semitones[letter];
  return 440 * 2 ** ((midi - 69) / 12);
}

export function newYearMusicBox(context: AudioContext) {
  const rate = 24000;
  const beat = 0.42;
  const totalBeats = melody.length;
  const buffer = context.createBuffer(1, Math.round(rate * beat * totalBeats), rate);
  const samples = buffer.getChannelData(0);

  function chime(hz: number, startBeat: number, backing = false) {
    const offset = Math.round(startBeat * beat * rate);
    const durationSamples = Math.round(rate * 1.9);
    for (let i = 0; i < durationSamples; i++) {
      const t = i / rate;
      const phase = 2 * Math.PI * hz * t;
      const envelope = Math.min(t * 120, 1) * Math.exp(-3.4 * t);
      const tone =
        Math.sin(phase) +
        0.22 * Math.sin(phase * 2.002) +
        0.1 * Math.sin(phase * 3.98) * Math.exp(-7 * t);
      samples[(offset + i) % samples.length] +=
        (backing ? 0.032 : 0.075) * envelope * tone;
    }
  }

  melody.forEach((note, idx) => {
    if (note) {
      chime(noteToHz(note), idx, false);
    }
    const chord = chords[idx];
    const chordNote = chord[idx % 3];
    chime(noteToHz(`${chordNote}3`), idx, true);
  });

  const player = context.createBufferSource();
  player.buffer = buffer;
  player.loop = true;
  player.connect(context.destination);
  player.start();
}
