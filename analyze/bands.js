// analyze/bands.js — ISA-95 L1 — data acquisition
// 7 prime frequencies from Audio Fabric vagal mapping

export const PRIME_BANDS = [
  { prime: 2,  freq: 110,  ring: 'R0', name: 'GROUND',    label: 'volume/diaphragm' },
  { prime: 3,  freq: 165,  ring: 'R1', name: 'SENSORY',   label: 'pitch/larynx' },
  { prime: 5,  freq: 275,  ring: 'R2', name: 'GATE',      label: 'fricatives/breath' },
  { prime: 7,  freq: 385,  ring: 'R3', name: 'AFFECT',    label: 'emotion/chest' },
  { prime: 11, freq: 605,  ring: 'R4', name: 'EXECUTIVE', label: 'nasal/identity' },
  { prime: 13, freq: 715,  ring: 'R5', name: 'IDENTITY',  label: 'oral/phonemes' },
  { prime: 17, freq: 935,  ring: 'R6', name: 'OBSERVER',  label: 'silence/gaps' },
];

// bandwidth per band: ±50Hz centered on prime frequency
const BANDWIDTH = 50;

export function extractBands(analyser) {
  const data = new Uint8Array(analyser.frequencyBinCount);
  analyser.getByteFrequencyData(data);
  const binHz = analyser.context.sampleRate / analyser.fftSize;

  return PRIME_BANDS.map(band => {
    const loIdx = Math.max(0, Math.floor((band.freq - BANDWIDTH) / binHz));
    const hiIdx = Math.min(data.length - 1, Math.ceil((band.freq + BANDWIDTH) / binHz));
    let sum = 0, count = 0;
    for (let i = loIdx; i <= hiIdx; i++) { sum += data[i]; count++; }
    return {
      ...band,
      value: count > 0 ? (sum / count) / 255 : 0,  // normalized 0-1
    };
  });
}
