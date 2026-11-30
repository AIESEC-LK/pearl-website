/** Header band for the inner pages, closing on the same wave as the home page. */
export function PageHero({ title, intro }: { title: string; intro: string }) {
  return (
    <div className="on-dark bg-ocean-900 text-white">
      <div className="shell pt-16 pb-10 sm:pt-24">
        <h1 className="max-w-3xl text-5xl font-extrabold sm:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-white/85">{intro}</p>
      </div>
      <svg viewBox="0 0 1440 70" preserveAspectRatio="none" className="block h-12 w-full sm:h-16" aria-hidden="true">
        <path d="M0 30 C240 0 420 66 720 40 S1200 0 1440 24 V70 H0 Z" fill="#16707a" />
        <path d="M0 44 C240 14 420 76 720 52 S1200 18 1440 40 V70 H0 Z" fill="#fbf9f7" />
      </svg>
    </div>
  );
}
