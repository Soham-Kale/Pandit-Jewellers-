"use client";

import { useEffect, useRef, useState } from "react";
import { getImageProps } from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { content } from "@/data/content";
import { home } from "@/data/home";
import { images } from "@/data/images";
import { useLang, mrDigits } from "@/lib/i18n";

const INTERVAL = 6500;
const slides = images.heroSlides;

/**
 * Art direction: a portrait banner on phones, the wide banner from 640px up.
 * Both are served through the image optimizer at the right size.
 */
function BannerPicture({ s, alt, first }: { s: (typeof slides)[number]; alt: string; first: boolean }) {
  const common = { alt, sizes: "100vw", quality: 85, fill: true, ...(first ? { preload: true } : {}) };
  const {
    props: { srcSet: wide },
  } = getImageProps({ ...common, src: s.src });
  const {
    props: { srcSet: tall, ...rest },
  } = getImageProps({ ...common, src: s.mobileSrc });
  return (
    <picture>
      <source media="(min-width: 640px)" srcSet={wide} sizes="100vw" />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from getImageProps */}
      <img {...rest} srcSet={tall} className="absolute inset-0 size-full object-cover" />
    </picture>
  );
}

/**
 * Homepage carousel of finished banner artwork: each banner already carries its
 * headline and button, so the whole banner is the link. Banners are shown whole
 * (never cropped): a portrait version on phones, the wide 8:3 one from 640px up. Swipe works on
 * touch screens; arrows show on larger screens.
 */
export default function Hero() {
  const { lang } = useLang();
  const t = content[lang].banners.slides[0];
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % slides.length), INTERVAL);
    return () => window.clearTimeout(id);
  }, [paused, index]);

  const go = (i: number) => setIndex((i + slides.length) % slides.length);

  const arrow =
    "absolute top-1/2 z-10 hidden size-10 -translate-y-1/2 place-items-center rounded-full bg-white/80 text-burgundy-ink shadow-md backdrop-blur transition-colors hover:bg-burgundy hover:text-white sm:grid lg:size-12";

  return (
    <section
      id="home"
      aria-roledescription="carousel"
      aria-labelledby="hero-title"
      className="relative isolate bg-[#f6eee2]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
        setPaused(true);
      }}
      onTouchEnd={(e) => {
        const start = touchX.current;
        touchX.current = null;
        setPaused(false);
        if (start === null) return;
        const dx = e.changedTouches[0].clientX - start;
        if (Math.abs(dx) > 45) go(index + (dx < 0 ? 1 : -1));
      }}
    >
      {/* The banner text is part of each image; this heading gives the page its h1. */}
      <h1 id="hero-title" className="sr-only">
        {t.eyebrow}: {t.title} {t.accent}
      </h1>

      <div className="relative aspect-[2/3] w-full overflow-hidden sm:aspect-[8/3]">
        {slides.map((s, i) => {
          const on = i === index;
          return (
            <Link
              key={s.src}
              href={s.href}
              aria-hidden={!on}
              tabIndex={on ? undefined : -1}
              className={`absolute inset-0 transition-opacity duration-[1000ms] ease-luxe ${on ? "opacity-100" : "pointer-events-none opacity-0"}`}
            >
              <BannerPicture s={s} alt={s.alt[lang]} first={i === 0} />
            </Link>
          );
        })}

        <button type="button" onClick={() => go(index - 1)} aria-label={home.slide.prev[lang]} className={`${arrow} left-3 lg:left-5`}>
          <ChevronLeft className="size-5" strokeWidth={1.8} />
        </button>
        <button type="button" onClick={() => go(index + 1)} aria-label={home.slide.next[lang]} className={`${arrow} right-3 lg:right-5`}>
          <ChevronRight className="size-5" strokeWidth={1.8} />
        </button>
      </div>

      {/* Slide dots, under the banner so they never cover its artwork */}
      <div className="flex items-center justify-center gap-1 py-1 sm:py-2">
        {slides.map((s, i) => (
          <button
            key={s.src}
            type="button"
            onClick={() => go(i)}
            aria-label={`${home.slide.go[lang]} ${mrDigits(i + 1)}`}
            aria-current={i === index}
            className="grid h-9 place-items-center px-1.5"
          >
            <span
              className={`relative block h-1 overflow-hidden rounded-full bg-burgundy/20 transition-[width] duration-500 ${i === index ? "w-10" : "w-6"}`}
            >
              {i === index && (
                <span key={`${index}-${paused}`} className={`absolute inset-0 bg-burgundy ${paused ? "" : "hero-progress"}`} />
              )}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
