import Image from "next/image";
import type { Photo } from "@/lib/photos";

type Props = {
  title: string;
  intro: string;
  /** A wide photograph under the title. Leave out for task pages such as forms. */
  photo?: Photo;
  /** Where the photograph's subject sits, as a CSS object-position. */
  focus?: string;
  children?: React.ReactNode;
};

/** The first screen of every inner page: the title and its intro, then one wide photograph. */
export function PageHero({ title, intro, photo, focus = "50% 50%", children }: Props) {
  return (
    <section aria-labelledby="page-title" className="pt-12 sm:pt-16 lg:pt-20">
      <div className="shell grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
        <h1 id="page-title" className="h-hero lg:col-span-7">
          <span className="enter-line">
            <span>{title}</span>
          </span>
        </h1>
        <div className="lg:col-span-5 lg:pb-2">
          <p className="lead enter-fade max-w-lg text-ink-soft">{intro}</p>
          {children && (
            <div className="enter-fade mt-6" style={{ "--i": 1 } as React.CSSProperties}>
              {children}
            </div>
          )}
        </div>
      </div>

      {photo && (
        <div className="shell mt-10 lg:mt-14">
          <div className="frame enter-media aspect-4/3 sm:aspect-16/9 lg:aspect-auto lg:h-[min(58svh,40rem)]">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              preload
              placeholder="blur"
              sizes="(min-width: 1344px) 84rem, 100vw"
              className="object-cover"
              style={{ objectPosition: focus }}
            />
          </div>
        </div>
      )}
    </section>
  );
}
