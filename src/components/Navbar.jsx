import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import LanguageSwitch from './LanguageSwitch.jsx';
import Logo from './Logo.jsx';
import { navLinks } from '../data/navigationData.js';
import { useLanguage } from './LanguageContext.jsx';
import { uiText } from '../data/uiText.js';

export default function Navbar() {
  const { t } = useLanguage();
  const ui = t(uiText);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Logo />
        <LanguageSwitch />
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? ui.closeMenu : ui.openMenu}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="site-nav" className={open ? 'nav open' : 'nav'} aria-label={ui.mainMenu}>
          {t(navLinks).map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} onClick={() => setOpen(false)}>
              {l.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
