// embed/component.js — <audio-sight> Web Component
// Usage: <audio-sight src="audio.mp3" size="200"></audio-sight>
// Or:    <audio-sight mic="true" size="300"></audio-sight>

import { createMicCapture } from '../capture/mic.js';
import { createMediaCapture } from '../capture/media.js';
import { extractBands } from '../analyze/bands.js';
import { BandSmoother } from '../analyze/smooth.js';
import { mapBandsToVisual } from '../visual/map.js';
import { AudioSightOrb } from '../visual/orb.js';

class AudioSightElement extends HTMLElement {
  static get observedAttributes() {
    return ['size', 'mic', 'src', 'transparent', 'theme'];
  }

  connectedCallback() {
    const size = parseInt(this.getAttribute('size') || '200');
    const useMic = this.getAttribute('mic') === 'true';
    const src = this.getAttribute('src');
    const transparent = this.getAttribute('transparent') === 'true';
    const theme = this.getAttribute('theme') || 'bloom';

    this.canvas = document.createElement('canvas');
    this.style.display = 'inline-block';
    this.style.width = size + 'px';
    this.style.height = size + 'px';
    this.appendChild(this.canvas);

    this._running = false;
    this.init(size, useMic, src, transparent, theme);
  }

  disconnectedCallback() {
    this._running = false;
    if (this._capture) {
      if (this._capture.stream) {
        this._capture.stream.getTracks().forEach(t => t.stop());
      }
      if (this._capture.ctx && this._capture.ctx.state !== 'closed') {
        this._capture.ctx.close();
      }
    }
  }

  async init(size, useMic, src, transparent, theme) {
    try {
      if (useMic) {
        this._capture = await createMicCapture();
      } else if (src) {
        const audio = document.createElement('audio');
        audio.src = src;
        audio.crossOrigin = 'anonymous';
        audio.controls = false;
        this._capture = createMediaCapture(audio);
        audio.play();
      } else {
        return;
      }

      const smoother = new BandSmoother(7);
      const orb = new AudioSightOrb(this.canvas, {
        width: size,
        height: size,
        transparent,
        theme,
      });

      this._running = true;
      const loop = () => {
        if (!this._running) return;
        const bands = extractBands(this._capture.analyser);
        const smoothed = smoother.smooth(bands);
        const visual = mapBandsToVisual(smoothed);
        orb.render(visual);
        requestAnimationFrame(loop);
      };
      loop();
    } catch (err) {
      console.error('AudioSight init failed:', err);
    }
  }
}

if (!customElements.get('audio-sight')) {
  customElements.define('audio-sight', AudioSightElement);
}

export { AudioSightElement };
