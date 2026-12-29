// Every photograph in src/assets/images, addressed by file name without its extension.
const files = import.meta.glob('../assets/images/*.jpg', { eager: true, import: 'default' });

const byName = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split('/').pop().replace('.jpg', ''), url]),
);

export const image = (name) => byName[name];
