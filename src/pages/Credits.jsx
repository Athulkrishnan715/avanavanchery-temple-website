import { credits } from '../data/creditsData.js';
import { image } from '../data/images.js';
import { useLanguage } from '../components/LanguageContext.jsx';
import { uiText } from '../data/uiText.js';

export default function Credits() {
  const { t } = useLanguage();
  const ui = t(uiText);
  return (
    <section className="section plain-page">
      <div className="container">
        <h1>{ui.photoCredits}</h1>
        <p>
          {ui.creditsIntro}
        </p>
        <ul className="credits">
          {credits.map((c) => (
            <li key={c.image}>
              <img src={image(c.image)} alt="" loading="lazy" />
              <p>
                <a href={c.source} target="_blank" rel="noreferrer">{c.title}</a>
                <span>{c.author}, {c.licenceUrl ? <a href={c.licenceUrl} target="_blank" rel="noreferrer">{c.licence}</a> : c.licence}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
