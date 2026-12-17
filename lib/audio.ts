let ctx: AudioContext | null = null;

// open-string frequencies, low E to high E
export const OPEN_STRINGS = [82.41, 110.0, 146.83, 196.0, 246.94, 329.63];

export async function getAudio() {
  if (!ctx) ctx = new AudioContext();
  if (ctx.state !== "running") await ctx.resume();
  return ctx;
}

function pluck(
  audio: AudioContext,
  freq: number,
  velocity: number,
  delay: number,
) {
  const now = audio.currentTime + delay;
  const osc = audio.createOscillator();
  osc.type = "triangle";
  osc.frequency.value = freq;

  const filter = audio.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(3200, now);
  filter.frequency.exponentialRampToValueAtTime(380, now + 0.8);

  const gain = audio.createGain();
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.11 * velocity, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.6);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(audio.destination);
  osc.start(now);
  osc.stop(now + 1.7);
}

// plays one chord as a quick downstrum, low string first
export async function strumChord(frets: (number | "x")[]) {
  const audio = await getAudio();
  frets.forEach((fret, i) => {
    if (fret === "x") return;
    const freq = OPEN_STRINGS[i] * 2 ** (fret / 12);
    pluck(audio, freq, 0.9 - i * 0.05, i * 0.045);
  });
}
