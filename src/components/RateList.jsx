import { useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { rateGroups } from '../data/poojaData.js';
import { uiText } from '../data/uiText.js';
import { rupees } from './rupees.js';
import { useLanguage } from './LanguageContext.jsx';

// Ignores spaces and case, so "പാൽ പായസം" also finds "പാൽപായസം".
const plain = (text) => text.toLowerCase().replace(/\s/g, '');

export default function RateList() {
  const { t, lang } = useLanguage();
  const ui = t(uiText);
  const [query, setQuery] = useState('');
  const term = plain(query);

  // Searches both languages, whichever one is showing.
  const groups = rateGroups
    .map((g) => ({ ...g, items: g.items.filter((i) => plain(i.name.en).includes(term) || plain(i.name.ml).includes(term)) }))
    .filter((g) => g.items.length);

  return (
    <div className="rates">
      <label className="rate-search">
        <Search size={20} aria-hidden="true" />
        <span className="visually-hidden">{ui.searchRates}</span>
        <input type="search" value={query} placeholder={ui.searchRates} onChange={(e) => setQuery(e.target.value)} />
      </label>
      {groups.map((g, index) => (
        // The key resets which groups are open when a search starts or ends.
        <details key={`${g.id}-${term ? 'search' : 'all'}`} open={Boolean(term) || index === 0}>
          <summary>
            <h3>{t(g.title)}</h3>
            <span>{g.items.length}</span>
            <ChevronDown aria-hidden="true" />
          </summary>
          <ul>
            {g.items.map((i) => (
              <li key={`${i.name.en}-${i.rate}`}>
                <span>
                  {t(i.name)}
                  {lang === 'en' && <small lang="ml">{i.name.ml}</small>}
                </span>
                <b>{rupees(i.rate)}</b>
              </li>
            ))}
          </ul>
        </details>
      ))}
      <p className="rate-empty" role="status">{groups.length === 0 && ui.noRates}</p>
    </div>
  );
}
