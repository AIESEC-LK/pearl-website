/**
 * The island at dawn: Sri Pada, Sigiriya, tea country, coconut palms and the ocean.
 *
 * The drawing always keeps its proportions and is centred. Narrow screens crop the sides
 * (features that matter sit between x=360 and x=1080). Wide screens show the overflow:
 * hills are mirrored outwards and the waves run well past both edges.
 */

/** A wave that repeats every 720 units, so it can drift forever without a seam. */
function wave(y: number, height: number, closed = true) {
  let d = `M-2160 ${y}`;
  for (let x = -2160; x < 3600; x += 360) {
    d += ` C${x + 90} ${y - height} ${x + 150} ${y - height} ${x + 180} ${y}`;
    d += ` C${x + 210} ${y + height} ${x + 270} ${y + height} ${x + 360} ${y}`;
  }
  return closed ? `${d} V420 H-2160 Z` : d;
}

/** Repeats a hill layer as mirror images on both sides, so the edges always join. */
function Mirrored({ children }: { children: React.ReactNode }) {
  return (
    <>
      <g transform="translate(1.5 0) scale(-1 1)">{children}</g>
      {children}
      <g transform="translate(2878.5 0) scale(-1 1)">{children}</g>
    </>
  );
}

function Palm({ x, y, scale = 1, flip = false }: { x: number; y: number; scale?: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      <path d="M-5 0 C4 -40 8 -86 34 -128 L41 -124 C20 -84 14 -40 9 0 Z" fill="#0f3d33" />
      <g fill="#17472f">
        <path d="M37 -126 C10 -152 -24 -150 -50 -122 C-18 -134 8 -128 37 -122 Z" />
        <path d="M37 -126 C24 -164 -2 -176 -30 -170 C-2 -158 16 -142 34 -122 Z" />
        <path d="M37 -126 C46 -166 72 -180 100 -170 C72 -160 56 -144 42 -122 Z" />
        <path d="M37 -126 C66 -150 100 -144 118 -112 C90 -130 66 -128 39 -120 Z" />
        <path d="M37 -126 C60 -120 80 -100 82 -72 C68 -96 54 -110 36 -118 Z" />
        <path d="M37 -126 C14 -118 -2 -96 -4 -70 C10 -94 22 -108 40 -118 Z" />
      </g>
      <circle cx="32" cy="-118" r="6" fill="#e59a3c" />
      <circle cx="43" cy="-116" r="6" fill="#f0ac48" />
    </g>
  );
}

export function Landscape() {
  return (
    <div className="pointer-events-none relative h-60 sm:h-80 lg:h-96">
      <svg
        viewBox="0 0 1440 420"
        className="absolute bottom-0 left-1/2 aspect-[1440/420] h-full max-w-none -translate-x-1/2 overflow-visible"
        aria-hidden="true"
        focusable="false"
      >
        {/* Far ranges, with Sri Pada's pointed summit */}
        <Mirrored>
          <path
            d="M0 262 C90 236 150 216 230 232 C310 248 360 190 440 196 C520 202 560 236 640 222 C720 208 790 170 850 92 L862 82 L876 94 C930 168 985 196 1050 204 C1130 214 1180 172 1260 188 C1340 204 1390 230 1440 218 V420 H0 Z"
            fill="#bcd5da"
          />
        </Mirrored>
        <Mirrored>
          <path
            d="M0 292 C100 262 190 274 280 254 C350 238 410 262 480 266 C590 272 640 232 730 246 C830 262 890 224 990 240 C1090 256 1150 232 1250 244 C1340 255 1400 238 1440 246 V420 H0 Z"
            fill="#7fb0b2"
          />
        </Mirrored>

        {/* Sigiriya */}
        <path
          d="M486 306 C500 290 512 270 516 238 C520 206 524 182 540 174 C556 166 574 172 592 166 C612 160 636 164 648 178 C660 192 658 214 666 238 C674 266 690 290 712 306 Z"
          fill="#a4654f"
        />
        <path
          d="M540 174 C556 166 574 172 592 166 C612 160 636 164 648 178 C628 174 612 180 592 178 C572 176 558 184 540 174 Z"
          fill="#2d7048"
        />
        <path d="M548 190 C544 220 546 250 536 284 M588 188 C592 224 582 252 590 288 M630 190 C640 222 636 252 656 284" stroke="#8a4f3e" strokeWidth="3" fill="none" strokeLinecap="round" />

        {/* Tea country */}
        <Mirrored>
          <path
            d="M0 306 C120 262 240 286 330 306 C410 324 470 284 560 292 C660 300 700 322 790 308 C890 292 960 244 1080 256 C1200 268 1300 316 1440 282 V420 H0 Z"
            fill="#3f8a5a"
          />
        </Mirrored>
        <g stroke="#7cb77a" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.75">
          <path d="M860 306 C940 276 1010 262 1090 272 C1180 283 1260 318 1360 312" />
          <path d="M884 322 C960 296 1020 284 1090 292 C1170 301 1240 330 1320 328" />
          <path d="M916 338 C980 316 1030 308 1090 312 C1150 318 1200 338 1260 340" />
          <path d="M30 316 C110 286 200 298 290 318" />
          <path d="M44 334 C116 308 190 318 262 334" />
        </g>
        <Mirrored>
          <path
            d="M0 340 C110 316 230 330 340 346 C460 362 540 326 660 334 C780 342 860 364 980 348 C1100 332 1200 318 1300 336 C1360 346 1410 342 1440 334 V420 H0 Z"
            fill="#2d7048"
          />
        </Mirrored>

        <Palm x={392} y={352} scale={1.05} />
        <Palm x={452} y={356} scale={0.72} flip />
        <Palm x={1010} y={354} scale={0.9} flip />
        <Palm x={118} y={346} scale={0.8} />
        <Palm x={1342} y={350} scale={1.1} flip />
        <Palm x={-240} y={354} scale={0.9} />
        <Palm x={1730} y={354} scale={0.82} />

        {/* The ocean, drawn like the ribbons in the logo */}
        <g className="wave-slow">
          <path d={wave(352, 14)} fill="#3c9c9c" />
          <path d={wave(358, 14, false)} stroke="#fbf9f7" strokeWidth="3" fill="none" opacity="0.8" />
        </g>
        <g className="wave-mid">
          <path d={wave(376, 18)} fill="#16707a" />
          <path d={wave(383, 18, false)} stroke="#dcefed" strokeWidth="3" fill="none" opacity="0.6" />
        </g>
        <g className="wave-fast">
          <path d={wave(404, 12)} fill="#082f45" />
        </g>
      </svg>
    </div>
  );
}
