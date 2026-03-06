# Audio Sight — See Sound

Real-time audio-to-visual translation for deaf and hard-of-hearing accessibility.

7 prime frequency bands mapped to 7 concentric rings. Zero dependencies. Works offline. Single HTML file.

## Quick Start

Open `index.html` in a browser. Click **Start**. Grant mic permission. See sound.

## Structure

```
capture/     Web Audio API mic/media/stream intake
analyze/     7-band prime frequency splitter + smoothing
visual/      Sound→sight mapping engine + orb renderer
embed/       PIP overlay, Discord OG, OBS config, Web Component
train/       Learn-to-hear-by-sight training mode (5 levels)
index.html   Standalone single-file build (everything inlined, zero deps)
ada.html     ADA compliance demo + Section 508 documentation
```

## 7-Band Mapping

| Ring | Freq | Name | Visual |
|------|------|------|--------|
| R0 | 110 Hz | GROUND | Size (volume) |
| R1 | 165 Hz | SENSORY | Hue (pitch) |
| R2 | 275 Hz | GATE | Streaks (fricatives) |
| R3 | 385 Hz | AFFECT | Warmth + speed (emotion) |
| R4 | 605 Hz | EXECUTIVE | Ring thickness (nasals) |
| R5 | 715 Hz | IDENTITY | Edge sharpness (consonants) |
| R6 | 935 Hz | OBSERVER | Fade (silence) |

## Embed

```html
<!-- Web Component -->
<audio-sight mic="true" size="200"></audio-sight>

<!-- OBS Browser Source -->
<!-- URL: index.html?mode=pip&transparent=true&mic=true -->
```

## Themes

- **Bloom** — prime colors, vibrant
- **Clinical** — high contrast, ADA-friendly
- **Minimal** — grayscale, subtle

## Training Mode

5 progressive levels: Sound vs Silence → Who Is Speaking → Emotional Tone → Sound Categories → Read Phonemes

## Targets

- Audio → visual pipeline: < 16ms (one frame at 60fps)
- File size: < 30KB
- Dependencies: zero
- Browser: Chrome, Firefox, Edge, Safari
