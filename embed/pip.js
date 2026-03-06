// embed/pip.js — PIP overlay mode
// Transparent background, fixed position, always-on-top feel

export function createPIPOverlay(canvas, options = {}) {
  const size = options.size || 200;
  const position = options.position || 'bottom-right';

  const container = document.createElement('div');
  container.id = 'audio-sight-pip';

  const positions = {
    'bottom-right': { bottom: '20px', right: '20px' },
    'bottom-left':  { bottom: '20px', left: '20px' },
    'top-right':    { top: '20px', right: '20px' },
    'top-left':     { top: '20px', left: '20px' },
  };

  const pos = positions[position] || positions['bottom-right'];

  Object.assign(container.style, {
    position: 'fixed',
    width: size + 'px',
    height: size + 'px',
    zIndex: '999999',
    pointerEvents: 'none',
    borderRadius: '50%',
    overflow: 'hidden',
    ...pos,
  });

  container.appendChild(canvas);
  document.body.appendChild(container);

  return {
    container,
    show() { container.style.display = 'block'; },
    hide() { container.style.display = 'none'; },
    setPosition(pos) {
      const p = positions[pos];
      if (p) {
        Object.assign(container.style, {
          top: '', bottom: '', left: '', right: '',
          ...p,
        });
      }
    },
    destroy() { container.remove(); },
  };
}
