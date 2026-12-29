import PageBanner from '../components/PageBanner.jsx';
import Reveal from '../components/Reveal.jsx';
import { deities } from '../data/deitiesData.js';
import { image } from '../data/images.js';
import { useLanguage } from '../components/LanguageContext.jsx';
import { uiText } from '../data/uiText.js';

export default function Deities() {
  const { t, lang } = useLanguage();
  const ui = t(uiText);
  return (
    <>
      <PageBanner title={ui.deities} photo="mural">
        {ui.deitiesIntro}
      </PageBanner>
      <nav className="deity-nav" aria-label={ui.deitiesNav}>
        <div className="container">
          {t(deities).map((d) => <a key={d.id} href={`#${d.id}`}>{d.name}</a>)}
        </div>
      </nav>
      <div className="deities">
        {t(deities).map((d) => (
          <section key={d.id} id={d.id} className="deity">
            <Reveal className="container deity-inner">
              <div className="gable-frame">
                <img src={image(d.image)} alt={d.alt} loading="lazy" />
              </div>
              <div>
                {lang === 'en' && <p className="deity-ml" lang="ml">{d.malayalam}</p>}
                <h2>{d.name}</h2>
                <p className="meta">{d.role}</p>
                <p>{d.text}</p>
                <p>{d.significance}</p>
                {d.mantra && <p className="mantra">{d.mantra}</p>}
                {(d.day || d.offering) && <dl className="facts">
                  {d.day && <div><dt>{ui.specialDays}</dt><dd>{d.day}</dd></div>}
                  {d.offering && <div><dt>{ui.offeringsLabel}</dt><dd>{d.offering}</dd></div>}
                </dl>}
              </div>
            </Reveal>
          </section>
        ))}
      </div>
    </>
  );
}
