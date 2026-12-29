import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Deities from './pages/Deities.jsx';
import Poojas from './pages/Poojas.jsx';
import Festivals from './pages/Festivals.jsx';
import Gallery from './pages/Gallery.jsx';
import Contact from './pages/Contact.jsx';
import Credits from './pages/Credits.jsx';
import NotFound from './pages/NotFound.jsx';
import { navLinks } from './data/navigationData.js';
import { temple } from './data/templeData.js';
import { useLanguage } from './components/LanguageContext.jsx';
import { uiText } from './data/uiText.js';

export default function App() {
  const { t } = useLanguage();
  const ui = t(uiText);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const page = navLinks.find((l) => l.to === pathname);
    document.title = page && pathname !== '/' ? `${t(page.label)} | ${t(temple.name)}` : t(temple.name);
  }, [pathname, t]);

  // Links such as /contact#reach open at that section; all others open at the top.
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return (
    <>
      <a className="skip-link" href="#main">{ui.skip}</a>
      <Navbar />
      <main id="main" key={pathname} className="page" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/deities" element={<Deities />} />
          <Route path="/poojas" element={<Poojas />} />
          <Route path="/festivals" element={<Festivals />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/credits" element={<Credits />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
