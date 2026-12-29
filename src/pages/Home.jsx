import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import EventList from '../components/EventList.jsx';
import Icon from '../components/Icon.jsx';
import LampRow from '../components/LampRow.jsx';
import Nilavilakku from '../components/Nilavilakku.jsx';
import PhotoCard from '../components/PhotoCard.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import ServiceCard from '../components/ServiceCard.jsx';
import { image } from '../data/images.js';
import { quickLinks, serviceLinks } from '../data/navigationData.js';
import { getUpcomingEvents } from '../data/festivalsData.js';
import { announcements, highlights, hoursNote, introduction, openingHours, temple } from '../data/templeData.js';
import { useLanguage } from '../components/LanguageContext.jsx';
import { uiText } from '../data/uiText.js';

export default function Home() {
  const { t } = useLanguage();
  const ui = t(uiText);
  return (
    <>
      <section className="hero">
        <img className="hero-photo" src={image('festival-gopuram')} alt="" fetchPriority="high" />
        <div className="container hero-content">
          <p className="hero-ml" lang="ml">{temple.invocation}</p>
          <h1>{t(temple.name)}</h1>
          <p className="hero-welcome">{t(temple.welcome)}</p>
          <p className="hero-text">{t(temple.heroText)}</p>
          <div className="actions">
            <Link className="btn" to="/poojas">{ui.seePoojas}</Link>
            <Link className="btn btn-outline" to="/contact">{ui.planVisit}</Link>
          </div>
        </div>
        <LampRow />
      </section>

      <section className="darshan-strip" aria-label={ui.darshanHours}>
        <div className="container">
          <dl>
            {t(openingHours).map((h) => (
              <div key={h.session}><dt>{h.session}</dt><dd>{h.time}</dd></div>
            ))}
          </dl>
          <p className="hours-note">{t(hoursNote)}</p>
        </div>
      </section>

      <section className="services" aria-label={ui.services}>
        <div className="container">
          {t(serviceLinks).map((s) => <ServiceCard key={s.to} {...s} />)}
        </div>
      </section>

      <section className="section">
        <Reveal className="container intro">
          <div className="intro-photo gable-frame">
            <img src={image('deepam')} alt={ui.introAlt} />
          </div>
          <div>
            <h2>{t(introduction.title)}</h2>
            {t(introduction.paragraphs).map((p) => <p key={p}>{p}</p>)}
            <Link className="text-link" to="/about">{ui.readStory} <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
          <Nilavilakku />
        </Reveal>
      </section>

      <section className="section section-dark mural-bg">
        <div className="container">
          <SectionHeading title={ui.courtyard} />
          <Reveal as="ul" className="highlights">
            {t(highlights).map((h) => (
              <li key={h.title}>
                <Icon name={h.icon} size={34} strokeWidth={1.4} />
                <h3>{h.title}</h3>
                <p>{h.text}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <Reveal>
            <h2>{ui.upcomingFestivals}</h2>
            <EventList events={t(getUpcomingEvents(3))} />
            <Link className="text-link" to="/festivals">{ui.allFestivals} <ArrowRight size={18} aria-hidden="true" /></Link>
          </Reveal>
          <Reveal>
            <h2>{ui.announcements}</h2>
            <ul className="palm-leaves">
              {t(announcements).map((a) => (
                <li key={a.title}>
                  <h3>{a.title}</h3>
                  <p className="meta">{a.date}</p>
                  <p>{a.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section section-sandal">
        <div className="container">
          <SectionHeading title={ui.explore} />
          <Reveal className="quick-grid">
            {t(quickLinks).map((q) => <PhotoCard key={q.to} {...q} />)}
          </Reveal>
        </div>
      </section>
    </>
  );
}
