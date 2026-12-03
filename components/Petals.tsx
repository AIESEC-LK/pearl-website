/** Araliya (temple flower) petals drifting down over the page. Decoration only. */
const petals = Array.from({ length: 8 }, (_, i) => ({
  "--x": `${(i * 37 + 5) % 100}%`,
  "--s": `${14 + ((i * 7) % 12)}px`,
  "--dx": `${((i * 53) % 220) - 110}px`,
  "--r": `${240 + ((i * 97) % 300)}deg`,
  "--t": `${15 + ((i * 5) % 12)}s`,
  "--d": `${-((i * 41) % 26)}s`,
}));

export function Petals() {
  return (
    <div aria-hidden="true" className="petals pointer-events-none fixed inset-0 z-40 overflow-hidden">
      {petals.map((style, i) => (
        <svg key={i} viewBox="0 0 20 28" className="petal" style={style as React.CSSProperties}>
          <path d="M10 28C1 20-1 9 6 2c5-4 12 0 13 8 1 7-4 13-9 18Z" fill={i % 3 ? "#fff8ea" : "#f7a08d"} stroke="#e9b98f" strokeWidth=".6" />
          <path d="M10 28c-4-5-4-10-1-13 4 3 4 8 1 13Z" fill="#f6c45c" />
        </svg>
      ))}
    </div>
  );
}
