// embed/discord.js — Open Graph meta generator for Discord embeds
// Discord auto-embeds URLs with OG tags

export function generateOGMeta(options = {}) {
  const title = options.title || 'Audio Sight — See Sound';
  const description = options.description || 'Real-time audio visualization for deaf/HoH accessibility';
  const image = options.image || '';
  const url = options.url || '';

  const tags = [
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:type', content: 'website' },
    { property: 'og:image', content: image },
    { property: 'og:url', content: url },
    // Discord-specific
    { name: 'theme-color', content: '#660044' },
  ];

  return tags;
}

export function injectOGMeta(options = {}) {
  const tags = generateOGMeta(options);
  for (const tag of tags) {
    const meta = document.createElement('meta');
    if (tag.property) meta.setAttribute('property', tag.property);
    if (tag.name) meta.setAttribute('name', tag.name);
    meta.setAttribute('content', tag.content);
    document.head.appendChild(meta);
  }
}
