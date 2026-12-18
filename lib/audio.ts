let ctx: AudioContext | null = null;
let master: AudioNode | null = null;

// open-string frequencies, low E to high E
export const OPEN_STRINGS = [82.41, 110.0, 146.83, 196.0, 246.94, 329.63];

export async function getAudio() {
  if (!ctx) ctx = new AudioContext();
  if (ctx.state !== "running") await ctx.resume();
  return ctx;
}

// one compressor and gain stage shared by every note, so chords stay loud without distorting
function getMaster(audio: AudioContext) {
  if (!master) {
    const comp = audio.createDynamicsCompressor();
    comp.threshold.value = -20;
    comp.ratio.value = 6;
    const out = audio.createGain();
    out.gain.value = 1.6;
    comp.connect(out);
    out.connect(audio.destination);
    master = comp;
  }
  return master;
}

// plays one plucked string at an exact audio-clock time
function pluck(
  audio: AudioContext,
  freq: number,
  velocity: number,
  when: number,
) {
  const body = audio.createOscillator();
  body.type = "triangle";
  body.frequency.value = freq;
  const buzz = audio.createOscillator();
  buzz.type = "sawtooth";
  buzz.frequency.value = freq;
  const buzzGain = audio.createGain();
  buzzGain.gain.value = 0.35;

  const filter = audio.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(3600, when);
  filter.frequency.exponentialRampToValueAtTime(420, when + 0.9);

  const gain = audio.createGain();
  gain.gain.setValueAtTime(0.0001, when);
  gain.gain.exponentialRampToValueAtTime(0.2 * velocity, when + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + 1.7);

  body.connect(filter);
  buzz.connect(buzzGain);
  buzzGain.connect(filter);
  filter.connect(gain);
  gain.connect(getMaster(audio));
  body.start(when);
  buzz.start(when);
  body.stop(when + 1.8);
  buzz.stop(when + 1.8);
}

// a strum at an exact time. "down" goes low string to high, "up" is lighter and uses the top strings
export function strumAt(
  audio: AudioContext,
  frets: (number | "x")[],
  when: number,
  direction: "down" | "up" = "down",
  spread = 0.018,
) {
  const played: { i: number; fret: number }[] = [];
  frets.forEach((fret, i) => {
    if (fret !== "x") played.push({ i, fret });
  });
  const list =
    direction === "down" ? played : played.slice().reverse().slice(0, 4);
  list.forEach((s, n) => {
    const freq = OPEN_STRINGS[s.i] * 2 ** (s.fret / 12);
    const velocity = (direction === "down" ? 0.9 : 0.6) - n * 0.03;
    pluck(audio, freq, velocity, when + n * spread);
  });
}

// plays one chord as a quick downstrum right now, low string first
export async function strumChord(frets: (number | "x")[]) {
  const audio = await getAudio();
  strumAt(audio, frets, audio.currentTime, "down", 0.045);
}

// a short metronome tick at an exact time; the first beat of a bar is higher
export function click(
  audio: AudioContext,
  when: number,
  accent: boolean,
  volume = 0.6,
) {
  const osc = audio.createOscillator();
  osc.type = "sine";
  osc.frequency.value = accent ? 1500 : 1000;
  const gain = audio.createGain();
  gain.gain.setValueAtTime(0.0001, when);
  gain.gain.exponentialRampToValueAtTime(volume, when + 0.003);
  gain.gain.exponentialRampToValueAtTime(0.001, when + 0.07);
  osc.connect(gain);
  gain.connect(audio.destination);
  osc.start(when);
  osc.stop(when + 0.08);
}
