import PageBanner from '../components/PageBanner.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { image } from '../data/images.js';
import { administration, architecture, customs, glance, history, significance } from '../data/templeData.js';
import { useLanguage } from '../components/LanguageContext.jsx';
import { uiText } from '../data/uiText.js';

export default function About() {
  const { t } = useLanguage();
  const ui = t(uiText);
  return (
    <>
      <PageBanner title={ui.aboutTitle} photo="festival-gopuram" position="50% 22%">
        {ui.aboutIntro}
      </PageBanner>

      <section className="section section-sandal">
        <div className="container split split-events">
          <h2>{ui.glance}</h2>
          <dl className="roles">
            {t(glance).map((g) => <div key={g.label}><dt>{g.label}</dt><dd>{g.value}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading title={ui.history} />
          <Reveal as="ol" className="history">
            {t(history).map((h) => (
              <li key={h.era}>
                <p className="era">{h.era}</p>
                <div>
                  <h3>{h.title}</h3>
                  <p>{h.text}</p>
                </div>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section section-dark mural-bg">
        <Reveal className="container split significance">
          <div>
            <h2>{t(significance.title)}</h2>
            <p>{t(significance.text)}</p>
            <ul className="lotus-list">
              {t(significance.points).map((p) => <li key={p}>{p}</li>)}
            </ul>
          </div>
          <img className="gold-frame" src={image('mural')} alt={ui.muralAlt} loading="lazy" />
        </Reveal>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading title={ui.architecture}>
            {ui.architectureIntro}
          </SectionHeading>
          <div className="architecture">
            <img className="gold-frame" src={image('gallery-courtyard')} alt={ui.architectureAlt} loading="lazy" />
            <Reveal as="dl">
              {t(architecture).map((a) => (
                <div key={a.name}><dt>{a.name}</dt><dd>{a.text}</dd></div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section-sandal">
        <div className="container">
          <SectionHeading title={ui.customs}>
            {ui.customsIntro}
          </SectionHeading>
          <Reveal as="ul" className="customs">
            {t(customs).map((c) => <li key={c.title}><h3>{c.title}</h3><p>{c.text}</p></li>)}
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <h2>{ui.administration}</h2>
            <p>{t(administration.text)}</p>
          </div>
          <dl className="roles">
            {t(administration.roles).map((r) => <div key={r.role}><dt>{r.role}</dt><dd>{r.duty}</dd></div>)}
          </dl>
        </div>
      </section>
    </>
  );
}
