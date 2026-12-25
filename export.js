// src/export.js
import { Muxer, ArrayBufferTarget } from "./vendor/mp4-muxer.mjs";
import { soundtrack } from "./sound.js";

// H.264 plays everywhere. VP9 is for browsers that can't encode it.
const CODECS = [["avc", "avc1.640033"], ["avc", "avc1.4d0033"], ["avc", "avc1.42e033"], ["vp9", "vp09.00.51.08"]];
const SOUND_CODECS = [["aac", "mp4a.40.2"], ["opus", "opus"]];
const RATE = 48000, BLOCK = 1024;

async function soundConfig() {
  if (!("AudioEncoder" in window)) return null;
  for (const [kind, codec] of SOUND_CODECS) {
    const config = { codec, sampleRate: RATE, numberOfChannels: 2, bitrate: 192000 };
    if ((await AudioEncoder.isConfigSupported(config).catch(() => ({}))).supported) return { kind, config };
  }
  return null;
}

export async function encode(film, width, height, progress, fps = 60) {
  if (!("VideoEncoder" in window)) throw new Error("encoder");
  let chosen;
  for (const [kind, codec] of CODECS) {
    const config = { codec, width, height, framerate: fps, bitrate: 14e6, ...(kind === "avc" && { avc: { format: "avc" } }) };
    if ((await VideoEncoder.isConfigSupported(config).catch(() => ({}))).supported) { chosen = { kind, config }; break; }
  }
  if (!chosen) throw new Error("This browser has no video encoder for this size. Try Chrome or Edge.");
  const sound = await soundConfig();
  const samples = sound && await soundtrack(film, RATE);
  const muxer = new Muxer({
    target: new ArrayBufferTarget(),
    video: { codec: chosen.kind, width, height, frameRate: fps },
    ...(sound && { audio: { codec: sound.kind, numberOfChannels: 2, sampleRate: RATE } }),
    fastStart: "in-memory",
    firstTimestampBehavior: "offset",
  });
  let failure, encoder, voice, sent = 0;
  const error = (e) => { failure = e; };

  // Sends audio blocks up to the given time, so sound and picture stay close together in the file.
  function feed(until) {
    while (voice && sent < samples.length && sent < until * RATE) {
      if (failure) throw failure;
      const count = Math.min(BLOCK, samples.length - sent), planes = new Float32Array(count * 2);
      for (let c = 0; c < 2; c++) planes.set(samples.getChannelData(c).subarray(sent, sent + count), c * count);
      const block = new AudioData({ format: "f32-planar", sampleRate: RATE, numberOfFrames: count, numberOfChannels: 2, timestamp: Math.round((sent * 1e6) / RATE), data: planes });
      try { voice.encode(block); } finally { block.close(); }
      sent += count;
    }
  }

  try {
    encoder = new VideoEncoder({ output: (chunk, meta) => muxer.addVideoChunk(chunk, meta), error });
    encoder.configure(chosen.config);
    if (sound) {
      voice = new AudioEncoder({ output: (chunk, meta) => muxer.addAudioChunk(chunk, meta), error });
      voice.configure(sound.config);
    }
    const canvas = new OffscreenCanvas(width, height), ctx = canvas.getContext("2d", { alpha: false }), frames = Math.round(film.seconds * fps);
    for (let i = 0; i < frames; i++) {
      if (failure) throw failure;
      film.draw(ctx, i / fps);
      const frame = new VideoFrame(canvas, { timestamp: (i * 1e6) / fps, duration: 1e6 / fps });
      try { encoder.encode(frame, { keyFrame: i % (fps * 2) === 0 }); } finally { frame.close(); }
      feed((i + 1) / fps);
      while (encoder.encodeQueueSize > 8) await new Promise((r) => setTimeout(r, 2));
      if (i % 15 === 0) { progress(i / frames); await new Promise((r) => setTimeout(r)); }
    }
    feed(Infinity);
    await encoder.flush();
    await voice?.flush();
    if (failure) throw failure;
    muxer.finalize();
    return new Blob([muxer.target.buffer], { type: "video/mp4" });
  } catch (e) {
    throw failure || e;
  } finally {
    for (const each of [encoder, voice]) if (each && each.state !== "closed") each.close();
  }
}
