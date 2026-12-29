import { Link } from 'react-router-dom';
import Nilavilakku from '../components/Nilavilakku.jsx';
import { useLanguage } from '../components/LanguageContext.jsx';
import { uiText } from '../data/uiText.js';

export default function NotFound() {
  const { t } = useLanguage();
  const ui = t(uiText);
  return (
    <section className="section plain-page not-found">
      <div className="container">
        <Nilavilakku />
        <h1>{ui.notFound}</h1>
        <p>{ui.notFoundText}</p>
        <Link className="btn" to="/">{ui.returnHome}</Link>
      </div>
    </section>
  );
}
