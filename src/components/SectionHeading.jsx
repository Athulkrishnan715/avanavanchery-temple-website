export default function SectionHeading({ title, children }) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      <Lotus />
      {children && <p>{children}</p>}
    </div>
  );
}

// Mural-style lotus between two gold rules.
export function Lotus() {
  return (
    <svg className="lotus" viewBox="0 0 180 28" aria-hidden="true">
      <path className="rule" d="M0 20h62M118 20h62" />
      <circle cx="66" cy="20" r="2.500" /><circle cx="114" cy="20" r="2.500" />
      <path d="M90 2c5 6 7 12 0 22-7-10-5-16 0-22z" />
      <path d="M79 7c6 3 9 9 9 17-9-3-12-9-9-17zM101 7c-6 3-9 9-9 17 9-3 12-9 9-17z" />
      <path d="M70 14c7 0 12 4 16 11-8 1-14-3-16-11zM110 14c-7 0-12 4-16 11 8 1 14-3 16-11z" />
    </svg>
  );
}
