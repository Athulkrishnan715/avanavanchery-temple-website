import EventList from '../components/EventList.jsx';
import PageBanner from '../components/PageBanner.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { festivals, getUpcomingEvents } from '../data/festivalsData.js';
import { image } from '../data/images.js';
import { useLanguage } from '../components/LanguageContext.jsx';
import { uiText } from '../data/uiText.js';

export default function Festivals() {
  const { t } = useLanguage();
  const ui = t(uiText);
  return (
    <>
      <PageBanner title={ui.festivalsTitle} photo="festival-elephants" position="50% 42%">
        {ui.festivalsIntro}
      </PageBanner>

      <section className="section">
        <div className="container split split-events">
          <div>
            <h2>{ui.upcomingEvents}</h2>
            <p>{ui.datesNote}</p>
          </div>
          <EventList events={t(getUpcomingEvents())} />
        </div>
      </section>

      <section className="section section-sandal">
        <div className="container">
          <SectionHeading title={ui.annualFestivals} />
          <div className="festival-list">
            {t(festivals).map((f) => (
              <Reveal as="article" key={f.image} className="festival">
                <img src={image(f.image)} alt={f.alt} style={{ objectPosition: f.position }} loading="lazy" />
                <div>
                  <h3>{f.name}</h3>
                  <p className="meta">{f.season}{f.length && `, ${f.length}`}</p>
                  <p>{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
