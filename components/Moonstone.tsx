/**
 * Sandakada pahana: the carved moonstone at the foot of Sri Lankan temple steps, drawn as rings of
 * petals around a lotus. Decoration only, in the current text colour.
 */
const rings = [
  { r: 98, count: 48, d: "M0 -98C3.4 -94 4.4 -90 0 -85C-4.4 -90 -3.4 -94 0 -98Z" },
  { r: 83, count: 36, d: "M-4 -71C-6 -77 0 -81 3 -76C5 -72 -1 -70 -1 -74" },
  { r: 68, count: 28, d: "M0 -67C4.4 -62 5 -57 0 -52C-5 -57 -4.4 -62 0 -67Z" },
  { r: 50, count: 18, d: "M-5 -41C-5 -48 4 -49 5 -43C5.5 -39 0 -38 0 -42" },
  { r: 36, count: 12, d: "M0 -35C7 -27 6 -19 0 -11C-6 -19 -7 -27 0 -35Z" },
];

export function Moonstone({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="-100 -100 200 200" className={className} fill="none" stroke="currentColor" strokeWidth="0.7" aria-hidden="true">
      {rings.map((ring) => (
        <g key={ring.r}>
          <circle r={ring.r} />
          {Array.from({ length: ring.count }, (_, i) => (
            <path key={i} d={ring.d} transform={`rotate(${(i * 360) / ring.count})`} />
          ))}
        </g>
      ))}
      <circle r="10" />
      <circle r="6" />
    </svg>
  );
}
