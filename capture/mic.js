// capture/mic.js — the sensor layer — ISA-95 L0
// getUserMedia → AnalyserNode

const AUDIO = {
  FFT_SIZE: 2048,
  SAMPLE_RATE: 44100,
  SMOOTHING: 0.8,
};

export { AUDIO };

export async function createMicCapture() {
  const ctx = new AudioContext({ sampleRate: AUDIO.SAMPLE_RATE });
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const source = ctx.createMediaStreamSource(stream);
  const analyser = ctx.createAnalyser();
  analyser.fftSize = AUDIO.FFT_SIZE;
  analyser.smoothingTimeConstant = AUDIO.SMOOTHING;
  source.connect(analyser);
  return { ctx, analyser, stream, source };
}

export function stopMicCapture({ ctx, stream }) {
  if (stream) {
    stream.getTracks().forEach(t => t.stop());
  }
  if (ctx && ctx.state !== 'closed') {
    ctx.close();
  }
}
