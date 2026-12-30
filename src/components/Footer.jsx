import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import Logo from './Logo.jsx';
import LampRow from './LampRow.jsx';
import { navLinks } from '../data/navigationData.js';
import { hoursNote, openingHours, temple } from '../data/templeData.js';
import { useLanguage } from './LanguageContext.jsx';
import { uiText } from '../data/uiText.js';

export default function Footer() {
  const { t, lang } = useLanguage();
  const ui = t(uiText);
  return (
    <footer className="footer">
      <LampRow />
      <div className="container footer-grid">
        <div>
          <Logo />
          {lang === 'en' && <p className="footer-ml" lang="ml">{temple.malayalamName}</p>}
        </div>
        <nav aria-label={ui.pages}>
          <h2>{ui.pages}</h2>
          <ul className="footer-links">
            {t(navLinks).map((l) => (
              <li key={l.to}><Link to={l.to}>{l.label}</Link></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2>{ui.darshan}</h2>
          <dl className="footer-hours">
            {t(openingHours.slice(0, 2)).map((h) => (
              <div key={h.session}><dt>{h.session}</dt><dd>{h.time}</dd></div>
            ))}
          </dl>
          <p className="hours-note">{t(hoursNote)}</p>
        </div>
        <address>
          <h2>{ui.reachUs}</h2>
          <p><MapPin size={18} aria-hidden="true" /> {t(temple.place)}</p>
          <p><Phone size={18} aria-hidden="true" /> <a href={temple.phoneHref}>{temple.phone}</a></p>
          <p><Mail size={18} aria-hidden="true" /> <a className="footer-email" href={`mailto:${temple.email}`}>{temple.email.split('@')[0]}<wbr />@{temple.email.split('@')[1]}</a></p>
        </address>
      </div>
      <div className="container footer-base">
        <span>© {new Date().getFullYear()} {t(temple.name)}</span>
      </div>
    </footer>
  );
}
