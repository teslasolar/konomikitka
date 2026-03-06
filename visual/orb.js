// visual/orb.js — the thing you SEE
// circular 7-ring visualization — Audio Fabric shield miniaturized
// runs at 60fps — PIP size (200x200) or fullscreen

export class AudioSightOrb {
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.w = options.width || 200;
    this.h = options.height || 200;
    this.cx = this.w / 2;
    this.cy = this.h / 2;
    this.maxR = Math.min(this.cx, this.cy) * 0.85;
    this.time = 0;
    this.transparent = options.transparent || false;
    this.theme = options.theme || 'bloom';

    // Ring colors — bloom prime palette (default)
    this.themes = {
      bloom: [
        [102, 0, 68],    // R0 magenta
        [0, 153, 221],   // R1 blue
        [255, 153, 0],   // R2 orange
        [221, 51, 51],   // R3 red
        [68, 170, 68],   // R4 green
        [153, 68, 255],  // R5 purple
        [136, 136, 136], // R6 gray
      ],
      clinical: [
        [255, 255, 255], // R0 white
        [0, 200, 255],   // R1 cyan
        [255, 255, 0],   // R2 yellow
        [255, 100, 100], // R3 light red
        [100, 255, 100], // R4 light green
        [200, 150, 255], // R5 light purple
        [180, 180, 180], // R6 light gray
      ],
      minimal: [
        [200, 200, 200], // all grayscale
        [180, 180, 180],
        [160, 160, 160],
        [140, 140, 140],
        [120, 120, 120],
        [100, 100, 100],
        [80, 80, 80],
      ],
    };

    this.ringColors = this.themes[this.theme] || this.themes.bloom;
    canvas.width = this.w;
    canvas.height = this.h;
  }

  setTheme(themeName) {
    if (this.themes[themeName]) {
      this.theme = themeName;
      this.ringColors = this.themes[themeName];
    }
  }

  render(visual) {
    this.time += 0.016;
    const { ctx, cx, cy, maxR, w, h } = this;

    // Clear
    if (this.transparent) {
      ctx.clearRect(0, 0, w, h);
    } else {
      ctx.fillStyle = '#050510';
      ctx.fillRect(0, 0, w, h);
    }

    const s = visual.size;
    const fade = visual.silenceFade;

    // Draw 7 rings, outer to inner
    for (let ring = 6; ring >= 0; ring--) {
      const r = maxR * (0.3 + ring * 0.1) * s;
      const [cr, cg, cb] = this.ringColors[ring];
      const opacity = fade * (0.15 + (ring === Math.round(visual.pitch * 6) ? 0.5 : 0.1));
      const thickness = visual.ringThickness * (ring < 3 ? 1.5 : 1);

      // Ring arc with rotation
      const rotSpeed = visual.motionSpeed * (ring % 2 === 0 ? 1 : -1) * 0.3;
      const rot = this.time * rotSpeed;
      const arcLen = Math.PI * (1.2 + opacity * 0.8);

      ctx.beginPath();
      ctx.arc(cx, cy, r, rot, rot + arcLen);
      ctx.strokeStyle = `rgba(${cr},${cg},${cb},${opacity})`;
      ctx.lineWidth = thickness;
      ctx.stroke();

      // Edge sharpness — sharp edges for consonants
      if (visual.edgeSharpness > 0.3 && ring === 5) {
        const segments = Math.floor(visual.edgeSharpness * 8) + 3;
        ctx.beginPath();
        for (let seg = 0; seg < segments; seg++) {
          const a = rot + (seg / segments) * arcLen;
          const sr = r + (seg % 2 === 0 ? 3 : -3) * visual.edgeSharpness;
          const px = cx + Math.cos(a) * sr;
          const py = cy + Math.sin(a) * sr;
          if (seg === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = `rgba(${cr},${cg},${cb},${opacity * 0.6})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Jitter on high affect
      if (visual.jitter > 0 && ring === 3) {
        for (let j = 0; j < 5; j++) {
          const ja = rot + Math.random() * arcLen;
          const jr = r + (Math.random() - 0.5) * visual.jitter * 10;
          ctx.beginPath();
          ctx.arc(
            cx + (Math.random() - 0.5) * visual.jitter * 5,
            cy + (Math.random() - 0.5) * visual.jitter * 5,
            jr, ja, ja + 0.3
          );
          ctx.strokeStyle = `rgba(${cr},${cg},${cb},${opacity * 0.5})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    // Core glow
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, maxR * 0.3 * s);
    const warmR = Math.round(150 + visual.warmth * 105);
    const warmG = Math.round(100 - visual.warmth * 50);
    const warmB = Math.round(50 + (1 - visual.warmth) * 150);
    grad.addColorStop(0, `rgba(${warmR},${warmG},${warmB},${0.3 * fade})`);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Fricative streaks (R2)
    if (visual.streakLength > 2) {
      ctx.strokeStyle = `rgba(255,153,0,${visual.streakOpacity})`;
      ctx.lineWidth = 1;
      for (let i = 0; i < 3; i++) {
        const y = cy + (Math.random() - 0.5) * maxR * s;
        ctx.beginPath();
        ctx.moveTo(cx - visual.streakLength / 2, y);
        ctx.lineTo(cx + visual.streakLength / 2, y + (Math.random() - 0.5) * 5);
        ctx.stroke();
      }
    }
  }
}
