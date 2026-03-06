// analyze/smooth.js — exponential smoothing per band (attack/release)
// Fast attack, slow release — feels natural to the eye

const DEFAULT_ATTACK = 0.8;   // fast rise (80% new value)
const DEFAULT_RELEASE = 0.15; // slow fall (15% new value)

export class BandSmoother {
  constructor(bandCount = 7, options = {}) {
    this.attack = options.attack || DEFAULT_ATTACK;
    this.release = options.release || DEFAULT_RELEASE;
    this.values = new Float32Array(bandCount);
    this.peaks = new Float32Array(bandCount);
    this.peakDecay = options.peakDecay || 0.98;
  }

  smooth(bands) {
    return bands.map((band, i) => {
      const raw = band.value;
      const prev = this.values[i];
      const alpha = raw > prev ? this.attack : this.release;
      const smoothed = prev + alpha * (raw - prev);
      this.values[i] = smoothed;

      // Track peaks with decay
      if (smoothed > this.peaks[i]) {
        this.peaks[i] = smoothed;
      } else {
        this.peaks[i] *= this.peakDecay;
      }

      return {
        ...band,
        value: smoothed,
        rawValue: raw,
        peak: this.peaks[i],
      };
    });
  }

  reset() {
    this.values.fill(0);
    this.peaks.fill(0);
  }
}
