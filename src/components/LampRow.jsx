import useInView from './useInView.js';

const LAMPS = Array.from({ length: 41 }, (_, i) => i);

// The vilakkumadam: a rail of wall lamps that light outward from the centre as it scrolls into view.
export default function LampRow() {
  const [ref, seen] = useInView();
  return (
    <div ref={ref} className={seen ? 'lamp-row lit' : 'lamp-row'} aria-hidden="true">
      {LAMPS.map((i) => (
        <svg key={i} viewBox="0 0 24 34" style={{ '--d': `${Math.abs(i - 20) * 55}ms` }}>
          <path className="flame" d="M12 3c3 5 4.500 7 4.500 10a4.500 4.500 0 0 1-9 0C7.500 10 9 8 12 3z" />
          <path className="bowl" d="M2 19h20c-1 5-5 7-8 7.500V31h-4v-4.500C7 26 3 24 2 19z" />
        </svg>
      ))}
    </div>
  );
}
