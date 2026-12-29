import { Flame, History, Landmark, Trees } from 'lucide-react';

const icons = { flame: Flame, history: History, landmark: Landmark, trees: Trees };

// Lets the data files name an icon without importing React components.
export default function Icon({ name, ...props }) {
  const Glyph = icons[name];
  return <Glyph aria-hidden="true" {...props} />;
}
