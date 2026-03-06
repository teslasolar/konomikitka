// visual/particles.js — optional particle system per ring
// Canvas 2D fallback (WebGL enhancement possible later)

export class ParticleSystem {
  constructor(maxParticles = 100) {
    this.particles = [];
    this.maxParticles = maxParticles;
  }

  emit(cx, cy, radius, angle, color, energy) {
    if (this.particles.length >= this.maxParticles) return;

    const speed = 0.5 + energy * 2;
    const life = 30 + energy * 40;
    const x = cx + Math.cos(angle) * radius;
    const y = cy + Math.sin(angle) * radius;

    this.particles.push({
      x, y,
      vx: Math.cos(angle) * speed + (Math.random() - 0.5) * 0.5,
      vy: Math.sin(angle) * speed + (Math.random() - 0.5) * 0.5,
      life,
      maxLife: life,
      color,
      size: 1 + energy * 3,
    });
  }

  update() {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life--;
      p.vx *= 0.98;
      p.vy *= 0.98;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
      }
    }
  }

  render(ctx) {
    for (const p of this.particles) {
      const alpha = (p.life / p.maxLife) * 0.6;
      const [r, g, b] = p.color;
      ctx.fillStyle = `rgba(${r},${g},${b},${alpha})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * (p.life / p.maxLife), 0, Math.PI * 2);
      ctx.fill();
    }
  }

  clear() {
    this.particles.length = 0;
  }
}
