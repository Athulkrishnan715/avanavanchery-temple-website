import { Link } from 'react-router-dom';
import { image as photo } from '../data/images.js';

export default function PhotoCard({ to, label, text, image }) {
  return (
    <Link to={to} className="photo-card">
      <img src={photo(image)} alt="" loading="lazy" />
      <span><strong>{label}</strong>{text}</span>
    </Link>
  );
}
