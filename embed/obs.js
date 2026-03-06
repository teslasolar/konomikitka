// embed/obs.js — OBS Browser Source configuration
// Transparent background, chromakey-free, mic capture

export const OBS_CONFIG = {
  width: 200,
  height: 200,
  css: 'body { background: transparent !important; margin: 0; overflow: hidden; }',
  fps: 60,
};

export function getOBSUrl(baseUrl, options = {}) {
  const params = new URLSearchParams({
    mode: 'pip',
    transparent: 'true',
    mic: options.mic !== false ? 'true' : 'false',
    size: String(options.size || OBS_CONFIG.width),
    theme: options.theme || 'bloom',
  });
  return `${baseUrl}?${params.toString()}`;
}

export function generateOBSInstructions(baseUrl) {
  const url = getOBSUrl(baseUrl);
  return `OBS Browser Source Settings:
  URL: ${url}
  Width: ${OBS_CONFIG.width}
  Height: ${OBS_CONFIG.height}
  Custom CSS: ${OBS_CONFIG.css}
  FPS: ${OBS_CONFIG.fps}
  Shutdown source when not visible: Yes
  Refresh browser when scene becomes active: Yes`;
}
