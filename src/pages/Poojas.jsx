import { useLanguage } from '../components/LanguageContext.jsx';
import PageBanner from '../components/PageBanner.jsx';
import RateList from '../components/RateList.jsx';
import { rupees } from '../components/rupees.js';
import SectionHeading from '../components/SectionHeading.jsx';
import { bookingNotes, featuredPoojas } from '../data/poojaData.js';
import { dailySchedule } from '../data/templeData.js';
import { uiText } from '../data/uiText.js';

export default function Poojas() {
  const { t } = useLanguage();
  const ui = t(uiText);

  return (
    <>
      <PageBanner title={ui.poojasTitle} photo="nilavilakku">
        {ui.poojasIntro}
      </PageBanner>

      <section className="section">
        <div className="container">
          <SectionHeading title={ui.poojas} />
          <ul className="pooja-grid">
            {t(featuredPoojas).map((p) => (
              <li key={p.name}>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                <p className="pooja-foot">
                  <span>{ui.rate}</span>
                  <b>{rupees(p.rate)}</b>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="booking" className="section section-sandal">
        <div className="container">
          <SectionHeading title={ui.rateList}>{ui.ratesNote}</SectionHeading>
          <RateList />
          <div className="split how-to-book">
            <h2>{ui.howToBook}</h2>
            <ul className="lotus-list">{t(bookingNotes).map((n) => <li key={n}>{n}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="section section-dark mural-bg">
        <div className="container">
          <SectionHeading title={ui.templeDay} />
          <ol className="schedule">
            {t(dailySchedule).map((s) => (
              <li key={s.name}><time>{s.time}</time><div><h3>{s.name}</h3><p>{s.text}</p></div></li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
