// train/phonemes.js — phoneme library with visual signatures
// Each phoneme has a characteristic pattern across the 7 bands

export const PHONEMES = {
  // Vowels — smooth, round, strong R0+R1
  'ah': { name: 'ah (father)', category: 'vowel',
    signature: { size: 0.7, pitch: 0.3, streak: 0, warmth: 0.4, thickness: 2, sharpness: 0.1, fade: 0.9 }},
  'ee': { name: 'ee (see)', category: 'vowel',
    signature: { size: 0.6, pitch: 0.8, streak: 0, warmth: 0.3, thickness: 2, sharpness: 0.1, fade: 0.9 }},
  'oo': { name: 'oo (moon)', category: 'vowel',
    signature: { size: 0.7, pitch: 0.2, streak: 0, warmth: 0.5, thickness: 3, sharpness: 0.1, fade: 0.9 }},
  'eh': { name: 'eh (bed)', category: 'vowel',
    signature: { size: 0.5, pitch: 0.5, streak: 0, warmth: 0.3, thickness: 2, sharpness: 0.15, fade: 0.85 }},
  'ih': { name: 'ih (sit)', category: 'vowel',
    signature: { size: 0.4, pitch: 0.7, streak: 0, warmth: 0.3, thickness: 1.5, sharpness: 0.1, fade: 0.9 }},

  // Fricatives — strong R2 streaks
  'sh': { name: 'sh (shoe)', category: 'fricative',
    signature: { size: 0.3, pitch: 0.9, streak: 30, warmth: 0.2, thickness: 1, sharpness: 0.4, fade: 0.7 }},
  'f':  { name: 'f (fun)', category: 'fricative',
    signature: { size: 0.2, pitch: 0.8, streak: 20, warmth: 0.1, thickness: 1, sharpness: 0.3, fade: 0.6 }},
  's':  { name: 's (see)', category: 'fricative',
    signature: { size: 0.25, pitch: 0.95, streak: 35, warmth: 0.1, thickness: 1, sharpness: 0.5, fade: 0.65 }},
  'th': { name: 'th (think)', category: 'fricative',
    signature: { size: 0.15, pitch: 0.7, streak: 15, warmth: 0.1, thickness: 1, sharpness: 0.3, fade: 0.5 }},
  'v':  { name: 'v (van)', category: 'fricative',
    signature: { size: 0.3, pitch: 0.6, streak: 18, warmth: 0.3, thickness: 1.5, sharpness: 0.35, fade: 0.7 }},

  // Plosives — sharp R5 edges, brief
  't':  { name: 't (top)', category: 'plosive',
    signature: { size: 0.5, pitch: 0.7, streak: 2, warmth: 0.2, thickness: 1, sharpness: 0.9, fade: 0.4 }},
  'k':  { name: 'k (cat)', category: 'plosive',
    signature: { size: 0.5, pitch: 0.5, streak: 3, warmth: 0.2, thickness: 1, sharpness: 0.85, fade: 0.4 }},
  'p':  { name: 'p (pop)', category: 'plosive',
    signature: { size: 0.4, pitch: 0.4, streak: 2, warmth: 0.15, thickness: 1, sharpness: 0.8, fade: 0.35 }},
  'b':  { name: 'b (bat)', category: 'plosive',
    signature: { size: 0.5, pitch: 0.3, streak: 3, warmth: 0.4, thickness: 1.5, sharpness: 0.7, fade: 0.5 }},
  'd':  { name: 'd (dog)', category: 'plosive',
    signature: { size: 0.5, pitch: 0.4, streak: 3, warmth: 0.35, thickness: 1.5, sharpness: 0.75, fade: 0.5 }},

  // Nasals — thick R4 rings
  'm':  { name: 'm (mom)', category: 'nasal',
    signature: { size: 0.5, pitch: 0.2, streak: 0, warmth: 0.5, thickness: 4, sharpness: 0.1, fade: 0.9 }},
  'n':  { name: 'n (no)', category: 'nasal',
    signature: { size: 0.4, pitch: 0.4, streak: 0, warmth: 0.4, thickness: 3.5, sharpness: 0.15, fade: 0.85 }},
  'ng': { name: 'ng (sing)', category: 'nasal',
    signature: { size: 0.45, pitch: 0.3, streak: 0, warmth: 0.45, thickness: 3.8, sharpness: 0.1, fade: 0.9 }},
};

export function getPhonemesByCategory(category) {
  return Object.entries(PHONEMES)
    .filter(([, p]) => p.category === category)
    .map(([key, p]) => ({ key, ...p }));
}

export function getAllCategories() {
  return ['vowel', 'fricative', 'plosive', 'nasal'];
}

export function matchPhoneme(visual, threshold = 0.3) {
  let bestMatch = null;
  let bestScore = Infinity;

  for (const [key, phoneme] of Object.entries(PHONEMES)) {
    const sig = phoneme.signature;
    const score =
      Math.abs(visual.size - sig.size) +
      Math.abs(visual.pitch - sig.pitch) +
      Math.abs((visual.streakLength || 0) / 40 - sig.streak / 40) +
      Math.abs(visual.warmth - sig.warmth) +
      Math.abs((visual.ringThickness || 1) / 4 - sig.thickness / 4) +
      Math.abs((visual.edgeSharpness || 0) - sig.sharpness) +
      Math.abs(visual.silenceFade - sig.fade);

    if (score < bestScore) {
      bestScore = score;
      bestMatch = { key, ...phoneme, score };
    }
  }

  return bestScore < threshold ? bestMatch : null;
}
