// A traditional standing brass lamp with five lit wicks.
export default function Nilavilakku({ className = '' }) {
  return (
    <svg className={`nilavilakku ${className}`} viewBox="0 0 160 380" aria-hidden="true">
      <defs>
        <linearGradient id="brass" x1="0" x2="1">
          <stop offset="0" stopColor="#6d4511" /><stop offset=".3" stopColor="#e6bf66" />
          <stop offset=".48" stopColor="#fff0b8" /><stop offset=".7" stopColor="#c08a2c" />
          <stop offset="1" stopColor="#5c390d" />
        </linearGradient>
        <radialGradient id="glow"><stop offset="0" stopColor="#ffc55a" stopOpacity=".7" /><stop offset="1" stopColor="#ffb13b" stopOpacity="0" /></radialGradient>
      </defs>
      <circle className="glow" cx="80" cy="92" r="80" fill="url(#glow)" />
      <g fill="url(#brass)">
        <path d="M80 6c3 8 9 12 9 20 0 6-4 9-4 14h-10c0-5-4-8-4-14 0-8 6-12 9-20z" />
        <path d="M76 40h8v62h-8zM70 54h20v6H70zM72 76h16v5H72z" />
        <path d="M8 102h144c-6 18-34 26-62 28H70c-28-2-56-10-62-28z" />
        <path d="M72 130h16l-3 12h-10zM64 142h32v8H64zM74 150h12v40H74zM62 190h36v9H62zM70 199h20l-4 12H74zM74 211h12v52H74zM64 263h32v8H64zM72 271h16l4 24H68z" />
        <path d="M58 295h44c4 18 22 30 42 38v12H16v-12c20-8 38-20 42-38zM8 345h144v14H8z" />
      </g>
      {[14, 45, 80, 115, 146].map((x, i) => (
        <path key={x} className="flame" style={{ '--d': `${i * 170}ms` }} d={`M${x} 74c6 10 8 14 8 20a8 8 0 0 1-16 0c0-6 2-10 8-20z`} />
      ))}
    </svg>
  );
}
