/**
 * The site's ornament: a compass rose ringed by waves, for an ocean crossroads where people arrive
 * from every direction. Decoration only, in the current text colour.
 */
const wave = "M-6.54 0C-4.9 -3.4 -1.6 -3.4 0 0S4.9 3.4 6.54 0";

export function Compass({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="-100 -100 200 200" className={className} fill="none" stroke="currentColor" strokeWidth="0.6" aria-hidden="true">
      <circle r="98" />
      <circle r="92" />
      {Array.from({ length: 72 }, (_, i) => (
        <path key={i} d={i % 6 ? "M0 -92V-95" : "M0 -92V-98"} transform={`rotate(${i * 5})`} />
      ))}
      {[84, 78, 72].map((r, k) =>
        Array.from({ length: 36 }, (_, i) => (
          <path key={`${r}-${i}`} d={wave} transform={`rotate(${i * 10 + k * 5}) translate(0 ${-r}) scale(${r / 75} 1)`} />
        )),
      )}
      <circle r="64" />
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} d={i % 2 ? "M0 -44L5 -12L0 0L-5 -12ZM0 -44V0" : "M0 -62L8 -19L0 0L-8 -19ZM0 -62V0"} transform={`rotate(${i * 45})`} />
      ))}
      <circle r="7" />
    </svg>
  );
}
