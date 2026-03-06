// analyze/fft.js — FFT 2048 → frequency bins
// Raw FFT data extraction from AnalyserNode

export function getFrequencyData(analyser) {
  const data = new Uint8Array(analyser.frequencyBinCount);
  analyser.getByteFrequencyData(data);
  return data;
}

export function getTimeDomainData(analyser) {
  const data = new Uint8Array(analyser.frequencyBinCount);
  analyser.getByteTimeDomainData(data);
  return data;
}

export function getBinFrequency(binIndex, sampleRate, fftSize) {
  return binIndex * (sampleRate / fftSize);
}

export function getFrequencyBin(frequency, sampleRate, fftSize) {
  return Math.round(frequency / (sampleRate / fftSize));
}
