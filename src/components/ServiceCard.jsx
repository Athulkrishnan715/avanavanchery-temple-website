import { Link } from 'react-router-dom';

// Hands offering a flower and flame.
const booking = (
  <>
    <path fill="#e9cd8f" d="M58 88C40 80 36 64 36 48c0-5 6-5 7 0 1 9 5 15 13 20zM62 88c18-8 22-24 22-40 0-5-6-5-7 0-1 9-5 15-13 20z" />
    <path fill="#cfa04a" d="M58 88C50 78 50 62 53 50c1-4 6-3 6 1v37zM62 88c8-10 8-26 5-38-1-4-6-3-6 1v37z" />
    <g fill="#e2572b"><circle cx="53" cy="46" r="5" /><circle cx="67" cy="46" r="5" /><circle cx="56" cy="39" r="5" /><circle cx="64" cy="39" r="5" /><circle cx="60" cy="49" r="5" /></g>
    <circle cx="60" cy="44" r="4" fill="#ffd978" />
    <path fill="#ffd978" d="M60 20c4 6 5 8 5 11a5 5 0 0 1-10 0c0-3 1-5 5-11z" />
    <path fill="#7f9a55" d="M42 32c5 4 5 9 1 13-4-4-4-9-1-13zM78 32c-5 4-5 9-1 13 4-4 4-9 1-13z" />
  </>
);

// A path through trees to the temple, with a compass.
const reach = (
  <>
    <path fill="#d8bd86" d="M56 58h9c1 13-12 19-19 34H33c5-17 22-20 23-34z" />
    <path fill="none" stroke="#7b5230" strokeWidth="1.500" strokeDasharray="4 4" d="M60 62c-1 11-15 17-20 29" />
    <path fill="#e2572b" d="M60 20l12 12H48zM60 32l19 13H41z" />
    <path fill="#e9cd8f" d="M52 32h16v3H52zM46 45h28v13H46z" />
    <path fill="#6b1420" d="M56 49h8v9h-8z" />
    <path fill="#8a5a33" d="M31 60h3v11h-3zM84 52h3v11h-3z" />
    <g fill="#7f9a55"><circle cx="32.500" cy="55" r="8" /><circle cx="85.500" cy="47" r="8" /></g>
    <circle cx="77" cy="81" r="12" fill="#fffaf0" stroke="#d9b05a" strokeWidth="2.500" />
    <path fill="#c22f24" d="M83 72l-3.500 11-5-4z" />
    <path fill="#2c1710" d="M71 90l3.500-11 5 4z" />
  </>
);

const icons = { booking, reach };

export default function ServiceCard({ to, label, icon }) {
  return (
    <Link to={to} className="service-card">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="60" cy="60" r="56" fill={icon === 'reach' ? '#33401f' : '#6b1420'} stroke="#c4953c" strokeWidth="5" />
        <circle cx="60" cy="60" r="48" fill="none" stroke="#d9b05a" strokeWidth="1.500" />
        <g fill="#f0d48c"><circle cx="60" cy="4.500" r="3" /><circle cx="60" cy="115.500" r="3" /><circle cx="4.500" cy="60" r="3" /><circle cx="115.500" cy="60" r="3" /></g>
        {icons[icon]}
      </svg>
      <strong>{label}</strong>
    </Link>
  );
}
