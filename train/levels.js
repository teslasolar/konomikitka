// train/levels.js — learn to hear by sight
// 5 progressive difficulty levels

export const LEVELS = [
  {
    id: 1,
    name: 'Sound vs Silence',
    description: 'Can you tell when sound is happening?',
    instruction: 'Watch the orb. Tap when you see it pulse.',
    test: (visual) => visual.isActive,
    display: 'R0 size pulse vs R6 fade',
    passCriteria: 'Correctly identify 8/10 sound events',
    requiredCorrect: 8,
    totalTrials: 10,
  },
  {
    id: 2,
    name: 'Who Is Speaking',
    description: 'Different voices have different colors and ring patterns',
    instruction: 'Watch the ring patterns. Say whether the same person or a different person is speaking.',
    test: (visual) => ({
      pitch: visual.pitch,
      ringThickness: visual.ringThickness,
    }),
    display: 'R4 ring color = speaker identity',
    passCriteria: 'Correctly identify speaker changes 7/10 times',
    requiredCorrect: 7,
    totalTrials: 10,
  },
  {
    id: 3,
    name: 'Emotional Tone',
    description: 'Calm vs urgent vs angry vs happy',
    instruction: 'Watch the warmth and motion. Choose the emotion you see.',
    test: (visual) => {
      if (visual.warmth > 0.7 && visual.jitter > 0) return 'angry';
      if (visual.warmth > 0.5) return 'urgent';
      if (visual.motionSpeed > 1.5) return 'happy';
      return 'calm';
    },
    display: 'R3 color warmth + motion speed',
    passCriteria: 'Correctly identify emotion 6/10 times',
    requiredCorrect: 6,
    totalTrials: 10,
  },
  {
    id: 4,
    name: 'Sound Categories',
    description: 'Fricatives (sh,f) vs plosives (t,k) vs vowels (ah,ee)',
    instruction: 'Watch the streaks, edges, and shapes. Identify the sound type.',
    test: (visual) => {
      if (visual.streakLength > 15) return 'fricative';
      if (visual.edgeSharpness > 0.5) return 'plosive';
      return 'vowel';
    },
    display: 'R2 streaks vs R5 sharp edges vs round shapes',
    passCriteria: 'Correctly categorize 6/10 sounds',
    requiredCorrect: 6,
    totalTrials: 10,
  },
  {
    id: 5,
    name: 'Read Phonemes',
    description: 'Identify specific sounds from their visual signature',
    instruction: 'Watch the full 7-ring pattern. Name the sound you see.',
    test: (visual) => {
      // Full pattern fingerprint
      return {
        size: visual.size,
        pitch: visual.pitch,
        streak: visual.streakLength,
        warmth: visual.warmth,
        thickness: visual.ringThickness,
        sharpness: visual.edgeSharpness,
        fade: visual.silenceFade,
      };
    },
    display: 'full 7-ring pattern = unique phoneme fingerprint',
    passCriteria: 'Correctly identify 5/10 phonemes',
    requiredCorrect: 5,
    totalTrials: 10,
  },
];

export function getLevel(id) {
  return LEVELS.find(l => l.id === id);
}
