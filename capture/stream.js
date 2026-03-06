// capture/stream.js — WebRTC stream → AnalyserNode
// For remote audio streams (video calls, Discord, etc.)

import { AUDIO } from './mic.js';

export function createStreamCapture(mediaStream) {
  const ctx = new AudioContext();
  const source = ctx.createMediaStreamSource(mediaStream);
  const analyser = ctx.createAnalyser();
  analyser.fftSize = AUDIO.FFT_SIZE;
  analyser.smoothingTimeConstant = AUDIO.SMOOTHING;
  source.connect(analyser);
  return { ctx, analyser, source };
}

export function stopStreamCapture({ ctx }) {
  if (ctx && ctx.state !== 'closed') {
    ctx.close();
  }
}
