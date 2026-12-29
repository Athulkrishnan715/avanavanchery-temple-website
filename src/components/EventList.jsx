import { parseDate } from '../data/festivalsData.js';
import { useLanguage } from './LanguageContext.jsx';

export default function EventList({ events }) {
  const { t, lang } = useLanguage();
  const part = (date, options) => date.toLocaleDateString(lang === 'ml' ? 'ml-IN' : 'en-IN', options);

  return (
    <ol className="event-list">
      {events.map((e) => {
        const d = parseDate(e.date);
        return (
          <li key={e.date}>
            <time dateTime={e.date}>
              <b>{d.getDate()}</b>
              <span>{part(d, { month: 'short' })} {d.getFullYear()}</span>
            </time>
            <div>
              <h3>{e.name}</h3>
              <p className="meta">{part(d, { weekday: 'long' })}, {e.time}</p>
              <p>{e.text}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
