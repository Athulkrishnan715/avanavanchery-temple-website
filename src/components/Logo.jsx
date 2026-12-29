import { Link } from 'react-router-dom';
import { temple } from '../data/templeData.js';
import { useLanguage } from './LanguageContext.jsx';

// A tiered Kerala temple roof with its finial, over a lit lamp.
export function LogoMark() {
  return (
    <svg className="logo-mark" viewBox="0 0 64 64" aria-hidden="true">
      <g fill="currentColor">
        <path d="M32 2l2.2 5.5h-4.4z" />
        <path d="M29.5 8h5l1 4h-7z" />
        <path d="M32 11c5 7 11 10 18 12l-2 3H16l-2-3c7-2 13-5 18-12z" />
        <path d="M20 28h24v4H20z" />
        <path d="M18 33h28c4 5 9 7 14 8l-2 4H6l-2-4c5-1 10-3 14-8z" />
        <path d="M11 47h4v11h-4zM49 47h4v11h-4zM19 47h3v11h-3zM42 47h3v11h-3z" />
        <path d="M7 59h50v3H7z" />
        <path d="M32 46c2 3 3 4.300 3 6a3 3 0 0 1-6 0c0-1.700 1-3 3-6zM26 56h12l-3 3h-6z" />
      </g>
    </svg>
  );
}

export default function Logo() {
  const { t } = useLanguage();
  return (
    <Link to="/" className="logo" aria-label={t(temple.name)}>
      <LogoMark />
      <span className="logo-text">
        <strong>{t(temple.shortName)}</strong>
        <span>{t(temple.subName)}</span>
      </span>
    </Link>
  );
}
