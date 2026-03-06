// train/quiz.js — interactive: show visual → user identifies sound
// Training engine for learn-to-hear-by-sight

import { LEVELS } from './levels.js';
import { PHONEMES, getPhonemesByCategory } from './phonemes.js';

export class QuizEngine {
  constructor(level = 1) {
    this.level = LEVELS.find(l => l.id === level) || LEVELS[0];
    this.trials = [];
    this.currentTrial = 0;
    this.score = 0;
    this.state = 'ready'; // ready, playing, answering, results
    this.onStateChange = null;
  }

  start() {
    this.trials = this.generateTrials();
    this.currentTrial = 0;
    this.score = 0;
    this.state = 'playing';
    this.notify();
    return this.trials[0];
  }

  generateTrials() {
    const count = this.level.totalTrials;
    const trials = [];

    switch (this.level.id) {
      case 1: // Sound vs Silence
        for (let i = 0; i < count; i++) {
          const hasSound = Math.random() > 0.4;
          trials.push({
            type: 'binary',
            answer: hasSound ? 'sound' : 'silence',
            options: ['sound', 'silence'],
            simulatedVisual: hasSound
              ? { isActive: true, size: 0.5 + Math.random() * 0.5, silenceFade: 0.8 + Math.random() * 0.2 }
              : { isActive: false, size: 0.3, silenceFade: 0.2 },
          });
        }
        break;

      case 2: // Who Is Speaking
        for (let i = 0; i < count; i++) {
          const sameOrDiff = Math.random() > 0.5;
          trials.push({
            type: 'binary',
            answer: sameOrDiff ? 'same' : 'different',
            options: ['same', 'different'],
          });
        }
        break;

      case 3: // Emotional Tone
        for (let i = 0; i < count; i++) {
          const emotions = ['calm', 'urgent', 'angry', 'happy'];
          const emotion = emotions[Math.floor(Math.random() * emotions.length)];
          trials.push({
            type: 'choice',
            answer: emotion,
            options: emotions,
          });
        }
        break;

      case 4: // Sound Categories
        for (let i = 0; i < count; i++) {
          const categories = ['fricative', 'plosive', 'vowel'];
          const cat = categories[Math.floor(Math.random() * categories.length)];
          const phonemes = getPhonemesByCategory(cat);
          const phoneme = phonemes[Math.floor(Math.random() * phonemes.length)];
          trials.push({
            type: 'choice',
            answer: cat,
            options: categories,
            phoneme: phoneme,
          });
        }
        break;

      case 5: // Read Phonemes
        {
          const keys = Object.keys(PHONEMES);
          for (let i = 0; i < count; i++) {
            const key = keys[Math.floor(Math.random() * keys.length)];
            const phoneme = PHONEMES[key];
            // Pick 3 distractors from different categories
            const distractors = keys
              .filter(k => k !== key)
              .sort(() => Math.random() - 0.5)
              .slice(0, 3);
            trials.push({
              type: 'choice',
              answer: key,
              options: [key, ...distractors].sort(() => Math.random() - 0.5),
              phoneme: { key, ...phoneme },
            });
          }
        }
        break;
    }

    return trials;
  }

  submitAnswer(answer) {
    const trial = this.trials[this.currentTrial];
    const correct = answer === trial.answer;
    if (correct) this.score++;

    trial.userAnswer = answer;
    trial.correct = correct;

    this.currentTrial++;

    if (this.currentTrial >= this.trials.length) {
      this.state = 'results';
    } else {
      this.state = 'playing';
    }

    this.notify();

    return {
      correct,
      score: this.score,
      total: this.currentTrial,
      done: this.state === 'results',
      passed: this.state === 'results' && this.score >= this.level.requiredCorrect,
    };
  }

  getProgress() {
    return {
      level: this.level,
      current: this.currentTrial,
      total: this.level.totalTrials,
      score: this.score,
      state: this.state,
      passed: this.score >= this.level.requiredCorrect,
    };
  }

  notify() {
    if (this.onStateChange) {
      this.onStateChange(this.getProgress());
    }
  }
}
