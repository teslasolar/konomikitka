// visual/map.js — ISA-95 L2 — the translation gate
// sound → sight mapping — CONSISTENT so the brain can learn it

export function mapBandsToVisual(bands) {
  const [r0, r1, r2, r3, r4, r5, r6] = bands.map(b => b.value);
  return {
    // R0 GROUND → SIZE: loud = big, quiet = small
    size: 0.3 + r0 * 0.7,            // 0.3 minimum so it's always visible

    // R1 SENSORY → VERTICAL POSITION + HUE
    pitch: r1,                         // 0=low 1=high → maps to y-pos and hue
    hue: 20 + (1 - r1) * 220,        // low=red(20°) high=blue(240°)

    // R2 GATE → STREAK LENGTH: fricatives produce wisps
    streakLength: r2 * 40,            // pixels of horizontal streak
    streakOpacity: r2 * 0.6,

    // R3 AFFECT → COLOR WARMTH + MOTION SPEED
    warmth: r3,                        // 0=cool/calm 1=warm/urgent
    motionSpeed: 0.5 + r3 * 2.0,     // multiplier on animation speed
    jitter: r3 > 0.6 ? (r3 - 0.6) * 5 : 0,  // jagged motion when agitated

    // R4 EXECUTIVE → RING THICKNESS
    ringThickness: 1 + r4 * 4,       // pixels — humming=thick speaking=thin

    // R5 IDENTITY → EDGE SHARPNESS
    edgeSharpness: r5,                 // 0=round/vowels 1=sharp/consonants

    // R6 OBSERVER → FADE/OPACITY
    silenceFade: 1 - r6 * 0.8,       // silence → fade to 0.2 opacity
    isActive: r0 > 0.05,              // is ANY sound happening
  };
}
