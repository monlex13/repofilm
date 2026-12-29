// src/sound.js
// Original music for the film. Every scene holds a whole number of beats, so each cut lands on a downbeat.
// Needs movie.cuts: film.js has to return cuts: scenes.map((s) => s.start). Without it the film plays as one scene.
const TEMPO = 116;
const CHORDS = [
  { bass: 33, notes: [60, 64, 67, 71] }, // Am9
  { bass: 41, notes: [57, 60, 64, 67] }, // Fmaj9
  { bass: 36, notes: [55, 60, 64, 67] }, // C
  { bass: 31, notes: [59, 62, 64, 67] }, // G6
];
const LAG = 0.006; // the compressor's look-ahead, trimmed off after rendering

const hertz = (midi) => 440 * 2 ** ((midi - 69) / 12);

function seeded(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let x = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

function beatsIn(seconds) {
  const exact = (seconds * TEMPO) / 60, low = Math.max(1, Math.floor(exact)), high = Math.max(1, Math.ceil(exact));
  const miss = (n) => Math.abs((n * 60) / seconds - TEMPO);
  return miss(low) <= miss(high) ? low : high;
}

export async function soundtrack(movie, sampleRate = 48000) {
  const length = Math.max(1, Math.round(movie.seconds * sampleRate)), lag = Math.round(LAG * sampleRate);
  const audio = new OfflineAudioContext(2, length + lag, sampleRate);
  const random = seeded(1729);
  const noise = audio.createBuffer(1, sampleRate * 2, sampleRate);
  const grain = noise.getChannelData(0);
  for (let i = 0; i < grain.length; i++) grain[i] = random() * 2 - 1;

  const squeeze = new DynamicsCompressorNode(audio, { threshold: -16, knee: 12, ratio: 2.5, attack: 0.01, release: 0.2 });
  const bus = new BiquadFilterNode(audio, { type: "highpass", frequency: 30, Q: -3 });
  bus.connect(squeeze).connect(audio.destination);

  const panned = (pan) => {
    const node = new StereoPannerNode(audio, { pan });
    node.connect(bus);
    return node;
  };
  const gainInto = (out) => {
    const node = new GainNode(audio, { gain: 0 });
    node.connect(out);
    return node;
  };
  const envelope = (param, t, peak, attack, hold, tail = 0.001) => {
    param.setValueAtTime(0, t);
    param.linearRampToValueAtTime(peak, t + attack);
    param.exponentialRampToValueAtTime(peak * tail, t + Math.max(hold, attack + 0.01));
    param.linearRampToValueAtTime(0, t + Math.max(hold, attack + 0.01) + 0.01);
    return t + Math.max(hold, attack + 0.01) + 0.02;
  };
  const oscillator = (type, frequency, t, end) => {
    const node = new OscillatorNode(audio, { type, frequency });
    node.start(t);
    node.stop(end);
    return node;
  };
  const hiss = (t, end) => {
    const node = new AudioBufferSourceNode(audio, { buffer: noise, loop: true });
    node.start(t, random() * 1.5);
    node.stop(end);
    return node;
  };

  const middle = panned(0), right = panned(0.22), keys = [-0.32, -0.12, 0.12, 0.32].map(panned);

  function kick(t) {
    const amp = gainInto(middle), end = envelope(amp.gain, t, 0.75, 0.004, 0.3);
    const body = oscillator("sine", 115, t, end);
    body.frequency.setValueAtTime(115, t);
    body.frequency.exponentialRampToValueAtTime(47, t + 0.11);
    body.connect(amp);
  }
  function clap(t) {
    const tone = new BiquadFilterNode(audio, { type: "bandpass", frequency: 1700, Q: 1.1 });
    tone.connect(middle);
    [0, 0.011, 0.022].forEach((offset, i) => {
      const amp = gainInto(tone), end = envelope(amp.gain, t + offset, 0.42, 0.001, i < 2 ? 0.011 : 0.11);
      hiss(t + offset, end).connect(amp);
    });
  }
  function burst(t, cutoff, peak, seconds, out) {
    const tone = new BiquadFilterNode(audio, { type: "highpass", frequency: cutoff }), amp = gainInto(out);
    const end = envelope(amp.gain, t, peak, 0.002, seconds);
    hiss(t, end).connect(tone).connect(amp);
  }
  function bass(t, midi, hold, tail) {
    const tone = new BiquadFilterNode(audio, { type: "lowpass", frequency: 420 }), amp = gainInto(middle);
    const end = envelope(amp.gain, t, 0.32, 0.012, hold, tail);
    oscillator("triangle", hertz(midi), t, end).connect(tone).connect(amp);
  }
  // Two-operator FM, close to an electric piano.
  function chord(t, notes, hold, tail) {
    notes.forEach((midi, i) => {
      const f = hertz(midi), amp = gainInto(keys[i]), end = envelope(amp.gain, t, 0.13, 0.007, hold, tail);
      const carrier = oscillator("sine", f, t, end), depth = new GainNode(audio, { gain: f });
      depth.gain.setValueAtTime(f * 1.1, t);
      depth.gain.exponentialRampToValueAtTime(f * 0.08, t + Math.min(0.5, hold));
      oscillator("sine", f, t, end).connect(depth).connect(carrier.frequency);
      carrier.connect(amp);
    });
  }
  function sweep(cut, seconds) {
    const from = cut - seconds, amp = gainInto(middle);
    const tone = new BiquadFilterNode(audio, { type: "bandpass", frequency: 160, Q: 1.4 });
    tone.frequency.setValueAtTime(160, from);
    tone.frequency.exponentialRampToValueAtTime(1300, cut);
    amp.gain.setValueAtTime(0, from);
    amp.gain.linearRampToValueAtTime(0.06, from + seconds * 0.6);
    amp.gain.linearRampToValueAtTime(0.28, cut - 0.01);
    amp.gain.linearRampToValueAtTime(0, cut + 0.03);
    hiss(from, cut + 0.04).connect(tone).connect(amp);
  }

  const cuts = movie.cuts?.length ? movie.cuts : [0];
  cuts.forEach((start, i) => {
    const seconds = (cuts[i + 1] ?? movie.seconds) - start, beats = beatsIn(seconds), beat = seconds / beats;
    const first = i === 0, last = i > 0 && i === cuts.length - 1, { bass: root, notes } = CHORDS[i % CHORDS.length];
    const at = (position) => start + position * beat;

    if (i) {
      sweep(start, Math.min(0.65, (start - cuts[i - 1]) * 0.5));
      burst(start, 5200, 0.2, 0.24, middle);
    }

    if (first || last) {
      const hold = seconds - 0.02;
      chord(start, notes, hold, last ? 0.12 : 0.2);
      bass(start, root, hold, last ? 0.15 : 0.25);
      kick(start);
      if (last) burst(at(0.5), 8000, 0.09, 0.045, right);
      return;
    }

    for (let k = 0; k < beats; k++) {
      kick(at(k));
      if (k % 2) clap(at(k));
      burst(at(k + 0.5), 8000, 0.09, 0.045, right);
      if (k % 2) bass(at(k + 0.5), k % 4 === 3 ? root + 12 : root, beat * 0.42, 0.2);
      else bass(at(k), root, beat * 0.85, 0.2);
    }
    for (let bar = 0; bar < beats; bar += 4) {
      for (const step of [0, 1.5, 2.5]) if (bar + step < beats) chord(at(bar + step), notes, Math.min(beat * 0.8, (beats - bar - step) * beat - 0.02), 0.02);
    }
  });

  const rendered = await audio.startRendering();
  const out = new AudioBuffer({ length, numberOfChannels: 2, sampleRate });
  const channels = [0, 1].map((c) => rendered.getChannelData(c).slice(lag, lag + length));
  const rise = 0.002 * sampleRate, fall = 0.6 * sampleRate;
  let peak = 0;
  for (const data of channels) {
    for (let i = 0; i < length; i++) {
      data[i] *= Math.min(1, i / rise, (length - 1 - i) / fall);
      peak = Math.max(peak, Math.abs(data[i]));
    }
  }
  channels.forEach((data, c) => {
    if (peak) for (let i = 0; i < length; i++) data[i] *= 0.89 / peak;
    out.copyToChannel(data, c);
  });
  return out;
}
