import { Languages } from 'lucide-react';
import { useLanguage } from './LanguageContext.jsx';

// Shows the name of the language it switches to, written in that language.
export default function LanguageSwitch() {
  const { lang, toggle } = useLanguage();
  return (
    <button type="button" className="lang-switch" lang={lang === 'en' ? 'ml' : 'en'} onClick={toggle}>
      <Languages size={18} aria-hidden="true" />
      {lang === 'en' ? 'മലയാളം' : 'English'}
    </button>
  );
}
