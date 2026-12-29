import { Mail, MapPin, Navigation, Phone, Users } from 'lucide-react';
import { LogoMark } from '../components/Logo.jsx';
import PageBanner from '../components/PageBanner.jsx';
import { hoursNote, openingHours, temple, travel } from '../data/templeData.js';
import { useLanguage } from '../components/LanguageContext.jsx';
import { uiText } from '../data/uiText.js';

export default function Contact() {
  const { t } = useLanguage();
  const ui = t(uiText);
  return (
    <>
      <PageBanner title={ui.contactTitle} photo="festival-gopuram" position="50% 22%">
        {ui.contactIntro}
      </PageBanner>

      <section className="section">
        <div className="container contact-grid">
          <address>
            <h2>{ui.office}</h2>
            <div><MapPin aria-hidden="true" /><p>{t(temple.address).map((l) => <span key={l}>{l}</span>)}</p></div>
            <div><Phone aria-hidden="true" /><p><a href={temple.phoneHref}>{temple.phone}</a></p></div>
            <div><Mail aria-hidden="true" /><p><a href={`mailto:${temple.email}`}>{temple.email}</a></p></div>
            <div><Navigation aria-hidden="true" /><p>{temple.coordinates}</p></div>
            <div><Users aria-hidden="true" /><p><a href={temple.facebook} target="_blank" rel="noreferrer">{ui.facebook}</a></p></div>
          </address>
          <div>
            <h2>{ui.openingHours}</h2>
            <dl className="roles">
              {t(openingHours).map((h) => <div key={h.session}><dt>{h.session}</dt><dd>{h.time}</dd></div>)}
            </dl>
            <p className="hours-note">{t(hoursNote)}</p>
          </div>
        </div>
      </section>

      <section id="reach" className="section section-sandal">
        <div className="container split">
          <LocationMap ui={ui} />
          <div>
            <h2>{ui.finding}</h2>
            <dl className="roles">
              {t(travel).map((way) => <div key={way.by}><dt>{way.by}</dt><dd>{way.text}</dd></div>)}
            </dl>
            <a className="btn map-link" href={temple.mapUrl} target="_blank" rel="noreferrer">{ui.openMap}</a>
          </div>
        </div>
      </section>
    </>
  );
}

// Directions and distances to the nearest town, station and airport, used in place of an online map.
function LocationMap({ ui }) {
  const places = [
    { name: ui.attingal, distance: 3, x: 195, y: 95 },
    { name: ui.varkala, distance: 16, x: 88, y: 185 },
    { name: ui.airport, distance: 30, x: 385, y: 335 },
  ];
  return (
    <figure className="map">
      <svg viewBox="0 0 520 400" role="img" aria-label={ui.mapAlt}>
        {places.map((p) => <path key={p.name} className="road" d={`M290 190L${p.x} ${p.y}`} />)}
        {places.map((p) => <path key={p.name} className="road-line" d={`M290 190L${p.x} ${p.y}`} />)}
        {[[60, 60], [420, 70], [470, 210], [215, 320], [90, 340], [330, 60]].map(([x, y]) => (
          <circle key={`${x}-${y}`} className="tree" cx={x} cy={y} r="17" />
        ))}
        <circle className="wall" cx="290" cy="190" r="50" />
        {places.map((p) => (
          <g key={p.name}>
            <circle className="stop" cx={p.x} cy={p.y} r="9" />
            <text x={p.x} y={p.y - 20}>{p.name}</text>
            <text x={p.x} y={p.y + 32}>{p.distance} {ui.km}</text>
          </g>
        ))}
        <text x="290" y="266">{ui.temple}</text>
      </svg>
      <span className="map-pin"><LogoMark /></span>
      <figcaption>{ui.mapNote}</figcaption>
    </figure>
  );
}
