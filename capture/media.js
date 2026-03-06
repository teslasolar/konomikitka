// capture/media.js — <audio>/<video> element → AnalyserNode
// Pass-through so user still hears audio

import { AUDIO } from './mic.js';

export function createMediaCapture(mediaElement) {
  const ctx = new AudioContext();
  const source = ctx.createMediaElementSource(mediaElement);
  const analyser = ctx.createAnalyser();
  analyser.fftSize = AUDIO.FFT_SIZE;
  analyser.smoothingTimeConstant = AUDIO.SMOOTHING;
  source.connect(analyser);
  analyser.connect(ctx.destination);
  return { ctx, analyser, source };
}

export function stopMediaCapture({ ctx }) {
  if (ctx && ctx.state !== 'closed') {
    ctx.close();
  }
}
