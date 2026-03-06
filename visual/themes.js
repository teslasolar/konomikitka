// visual/themes.js — color themes for AudioSight orb
// bloom (prime colors), clinical (high contrast), minimal (grayscale)

export const THEMES = {
  bloom: {
    name: 'Bloom',
    description: 'Prime colors — vibrant, full spectrum',
    background: '#050510',
    rings: [
      [102, 0, 68],    // R0 magenta
      [0, 153, 221],   // R1 blue
      [255, 153, 0],   // R2 orange
      [221, 51, 51],   // R3 red
      [68, 170, 68],   // R4 green
      [153, 68, 255],  // R5 purple
      [136, 136, 136], // R6 gray
    ],
  },

  clinical: {
    name: 'Clinical',
    description: 'High contrast — optimized for visibility, ADA-friendly',
    background: '#000000',
    rings: [
      [255, 255, 255], // R0 white
      [0, 200, 255],   // R1 cyan
      [255, 255, 0],   // R2 yellow
      [255, 100, 100], // R3 light red
      [100, 255, 100], // R4 light green
      [200, 150, 255], // R5 light purple
      [180, 180, 180], // R6 light gray
    ],
  },

  minimal: {
    name: 'Minimal',
    description: 'Grayscale — subtle, non-distracting',
    background: '#0a0a0a',
    rings: [
      [200, 200, 200],
      [180, 180, 180],
      [160, 160, 160],
      [140, 140, 140],
      [120, 120, 120],
      [100, 100, 100],
      [80, 80, 80],
    ],
  },
};

export function getTheme(name) {
  return THEMES[name] || THEMES.bloom;
}

export function getThemeNames() {
  return Object.keys(THEMES);
}
