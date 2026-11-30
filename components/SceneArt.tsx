export type Scene =
  | "lamp"
  | "lagoon"
  | "village"
  | "night"
  | "coast"
  | "hills"
  | "heritage"
  | "colombo";

const art: Record<Scene, React.ReactNode> = {
  /* Traditional oil lamp */
  lamp: (
    <>
      <rect width="400" height="500" fill="#7d1f3a" />
      <circle cx="200" cy="170" r="150" fill="#c92a4b" />
      <circle cx="200" cy="170" r="96" fill="#ee6a5c" />
      <g fill="#f6c45c">
        <path d="M190 470 L196 150 H204 L210 470 Z" />
        <ellipse cx="200" cy="470" rx="76" ry="14" />
        <ellipse cx="200" cy="450" rx="38" ry="12" />
        <path d="M122 330 H278 C268 356 240 364 200 364 C160 364 132 356 122 330 Z" />
        <path d="M146 250 H254 C246 270 228 278 200 278 C172 278 154 270 146 250 Z" />
        <path d="M168 184 H232 C228 198 216 204 200 204 C184 204 172 198 168 184 Z" />
        <path d="M200 112 C214 128 214 144 200 156 C186 144 186 128 200 112 Z" />
      </g>
      <g fill="#fff3d6">
        {[128, 164, 236, 272].map((x) => (
          <path key={x} d={`M${x} 304 C${x + 10} 316 ${x + 8} 328 ${x} 330 C${x - 8} 328 ${x - 10} 316 ${x} 304 Z`} />
        ))}
        {[152, 248].map((x) => (
          <path key={x} d={`M${x} 224 C${x + 10} 236 ${x + 8} 248 ${x} 250 C${x - 8} 248 ${x - 10} 236 ${x} 224 Z`} />
        ))}
      </g>
    </>
  ),
  /* Lotus pads on a lagoon */
  lagoon: (
    <>
      <rect width="400" height="500" fill="#16707a" />
      <g stroke="#4fb3b0" strokeWidth="4" fill="none" strokeLinecap="round">
        <path d="M-20 90 C60 60 120 120 200 90 S340 60 420 90" />
        <path d="M-20 150 C60 120 120 180 200 150 S340 120 420 150" />
        <path d="M-20 440 C60 410 120 470 200 440 S340 410 420 440" />
      </g>
      <g fill="#2d7048">
        <path d="M110 330 m-80 0 a80 34 0 1 0 160 0 a80 34 0 1 0 -160 0" />
        <path d="M300 250 m-66 0 a66 28 0 1 0 132 0 a66 28 0 1 0 -132 0" />
        <path d="M290 390 m-90 0 a90 36 0 1 0 180 0 a90 36 0 1 0 -180 0" />
      </g>
      <g transform="translate(150 262)">
        <path d="M0 40 C-62 34 -86 6 -90 -24 C-50 -20 -18 0 0 40 Z" fill="#ff8f6b" />
        <path d="M0 40 C62 34 86 6 90 -24 C50 -20 18 0 0 40 Z" fill="#ff8f6b" />
        <path d="M0 40 C-44 14 -56 -26 -46 -56 C-14 -36 2 -2 0 40 Z" fill="#ee5a70" />
        <path d="M0 40 C44 14 56 -26 46 -56 C14 -36 -2 -2 0 40 Z" fill="#ee5a70" />
        <path d="M0 40 C-34 4 -30 -44 0 -78 C30 -44 34 4 0 40 Z" fill="#ffb08c" />
        <circle cx="0" cy="14" r="22" fill="#fbf1e6" />
        <circle cx="-7" cy="7" r="6" fill="#fff" />
      </g>
    </>
  ),
  /* Festival lanterns and bunting */
  village: (
    <>
      <rect width="400" height="500" fill="#f6c45c" />
      <path d="M0 500 V380 C80 340 150 400 220 372 C290 344 340 380 400 356 V500 Z" fill="#2d7048" />
      <g stroke="#0b2433" strokeWidth="3" fill="none">
        <path d="M-10 50 C100 130 300 130 410 50" />
        <path d="M-10 160 C100 240 300 240 410 160" />
      </g>
      {[
        [40, 82, "#c92a4b"], [104, 103, "#16707a"], [172, 112, "#fbf9f7"], [240, 111, "#c92a4b"], [306, 98, "#16707a"],
        [66, 203, "#16707a"], [136, 219, "#c92a4b"], [206, 222, "#2d7048"], [276, 214, "#fbf9f7"], [340, 195, "#c92a4b"],
      ].map(([x, y, c]) => (
        <path key={`${x}-${y}`} d={`M${x} ${y} h36 l-18 44 Z`} fill={String(c)} />
      ))}
      <g transform="translate(200 300)">
        <path d="M0 -42 L34 0 L0 42 L-34 0 Z" fill="#ff8f6b" />
        <path d="M0 -42 L14 0 L0 42 L-14 0 Z" fill="#fbf1e6" />
        <path d="M-12 42 L-18 80 M0 42 V88 M12 42 L18 80" stroke="#c92a4b" strokeWidth="5" />
      </g>
    </>
  ),
  /* Evening sky over the sea */
  night: (
    <>
      <rect width="400" height="500" fill="#082f45" />
      <circle cx="280" cy="130" r="58" fill="#fbf1e6" />
      <circle cx="304" cy="114" r="52" fill="#082f45" />
      <g fill="#f6c45c">
        {[[60, 80], [130, 160], [90, 240], [210, 66], [340, 250], [180, 210], [50, 170], [350, 50]].map(([x, y]) => (
          <path key={`${x}-${y}`} d={`M${x} ${y - 9} Q${x} ${y} ${x + 9} ${y} Q${x} ${y} ${x} ${y + 9} Q${x} ${y} ${x - 9} ${y} Q${x} ${y} ${x} ${y - 9} Z`} />
        ))}
      </g>
      <path d="M0 350 C70 322 130 372 200 346 S340 322 400 350 V500 H0 Z" fill="#0f4c66" />
      <path d="M0 400 C70 372 130 422 200 396 S340 372 400 400 V500 H0 Z" fill="#16707a" />
      <path d="M0 450 C70 422 130 472 200 446 S340 422 400 450 V500 H0 Z" fill="#04202f" />
    </>
  ),
  coast: (
    <>
      <rect width="400" height="500" fill="#ffc3a8" />
      <circle cx="250" cy="210" r="72" fill="#fbf1e6" />
      <path d="M0 270 H400 V500 H0 Z" fill="#16707a" />
      <path d="M0 316 C70 296 130 336 200 316 S340 296 400 316 V500 H0 Z" fill="#0f4c66" />
      <path d="M0 500 V372 C90 372 170 410 250 436 C310 456 360 462 400 460 V500 Z" fill="#f6c45c" />
      <path d="M62 430 C70 340 84 258 134 184 L146 192 C104 266 92 344 86 430 Z" fill="#17472f" />
      <g fill="#17472f">
        <path d="M140 188 C100 150 54 150 20 188 C62 172 100 178 140 196 Z" />
        <path d="M140 188 C126 138 88 118 46 126 C88 140 114 164 134 194 Z" />
        <path d="M140 188 C154 136 196 118 236 132 C196 142 168 166 146 196 Z" />
        <path d="M140 188 C182 154 228 164 250 206 C214 182 182 182 142 198 Z" />
        <path d="M140 188 C172 200 192 228 192 268 C174 234 158 214 136 202 Z" />
      </g>
    </>
  ),
  hills: (
    <>
      <rect width="400" height="500" fill="#d5e8ea" />
      <path d="M0 220 C60 190 120 130 190 150 C260 170 320 110 400 140 V500 H0 Z" fill="#9cc3bd" />
      <path d="M0 290 C90 220 170 260 250 262 C310 264 350 230 400 220 V500 H0 Z" fill="#5c9c6c" />
      <path d="M0 330 C110 310 200 380 400 300 V500 H0 Z" fill="#2d7048" />
      <g stroke="#8cc47c" strokeWidth="6" fill="none" strokeLinecap="round">
        {[356, 384, 412, 440, 468].map((y, i) => (
          <path key={y} d={`M${-10 + i * 6} ${y} C110 ${y - 20} 200 ${y + 46} 410 ${y - 34}`} />
        ))}
      </g>
      {/* The stone arch bridge and a blue train */}
      <path d="M60 268 H340 V326 H318 C318 292 276 292 276 326 H256 C256 292 214 292 214 326 H194 C194 292 152 292 152 326 H132 C132 292 90 292 90 326 H60 Z" fill="#a4654f" />
      <g fill="#0f4c66">
        <rect x="96" y="242" width="62" height="26" rx="5" />
        <rect x="164" y="242" width="62" height="26" rx="5" />
        <rect x="232" y="242" width="70" height="26" rx="12" />
      </g>
      <path d="M104 251 H150 M172 251 H218 M240 251 H288" stroke="#f6c45c" strokeWidth="6" strokeDasharray="8 6" />
    </>
  ),
  heritage: (
    <>
      <rect width="400" height="500" fill="#f6d08a" />
      <circle cx="92" cy="104" r="46" fill="#fbf1e6" />
      <path d="M50 390 C84 350 104 300 112 232 C118 180 128 150 160 138 C192 126 222 140 250 130 C284 120 308 142 314 176 C322 224 318 270 336 318 C346 346 362 372 388 390 Z" fill="#a4654f" />
      <path d="M160 138 C192 126 222 140 250 130 C284 120 308 142 314 176 C280 160 262 178 228 168 C202 160 182 172 160 138 Z" fill="#2d7048" />
      <path d="M156 186 C148 240 154 300 128 356 M222 190 C232 254 210 296 224 356 M284 192 C298 250 286 300 322 356" stroke="#8a4f3e" strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M0 384 C50 346 90 392 140 372 C200 348 250 398 300 376 C340 358 372 372 400 362 V500 H0 Z" fill="#2d7048" />
      <path d="M0 430 C80 400 140 446 220 424 S340 406 400 426 V500 H0 Z" fill="#17472f" />
    </>
  ),
  colombo: (
    <>
      <rect width="400" height="500" fill="#6b3a63" />
      <circle cx="200" cy="360" r="170" fill="#c9496a" />
      <circle cx="200" cy="360" r="110" fill="#ff8f6b" />
      {/* Lotus Tower */}
      <path d="M192 390 L196 190 H204 L208 390 Z" fill="#04202f" />
      <g transform="translate(200 168)">
        <path d="M0 30 C-34 22 -46 -2 -44 -26 C-20 -16 -4 4 0 30 Z" fill="#16707a" />
        <path d="M0 30 C34 22 46 -2 44 -26 C20 -16 4 4 0 30 Z" fill="#16707a" />
        <path d="M0 30 C-24 6 -22 -32 0 -56 C22 -32 24 6 0 30 Z" fill="#ee5a70" />
        <path d="M0 -56 V-92" stroke="#04202f" strokeWidth="4" />
      </g>
      <g fill="#082f45">
        <path d="M20 392 V300 H60 V392 M68 392 V262 H100 V392 M112 392 V330 H150 V392 M250 392 V312 H284 V392 M294 392 V274 H330 V392 M340 392 V336 H382 V392" />
      </g>
      <g stroke="#f6c45c" strokeWidth="5" strokeDasharray="6 14">
        <path d="M32 316 V380 M84 280 V380 M312 292 V380 M266 326 V380" />
      </g>
      <path d="M0 386 H400 V500 H0 Z" fill="#0f4c66" />
      <path d="M0 424 C70 404 130 444 200 424 S340 404 400 424 V500 H0 Z" fill="#082f45" />
    </>
  ),
};

export function SceneArt({ scene, className = "" }: { scene: Scene; className?: string }) {
  return (
    <svg
      viewBox="0 0 400 500"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {art[scene]}
    </svg>
  );
}
