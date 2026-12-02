"use client";

import { getImageProps } from "next/image";
import Link from "next/link";
import { content } from "@/data/content";
import { images } from "@/data/images";
import { whatsappLink, extProps } from "@/data/business";
import { useLang } from "@/lib/i18n";

/**
 * Where the two buttons sit inside each artwork, in percent of the image
 * (left, top, width, height). Real links are laid exactly over them.
 */
const HOTSPOTS = {
  mobile: { cta: [22, 87, 55, 7.6], wa: [23, 94.4, 53, 5.6] },
  wide: { cta: [9.6, 75.2, 22.6, 13], wa: [33, 75.6, 20.6, 12.2] },
} as const;

const box = ([l, t, w, h]: readonly number[]) => ({ left: `${l}%`, top: `${t}%`, width: `${w}%`, height: `${h}%` });

/**
 * Bridal banner: finished artwork with the headline and both buttons drawn in.
 * Phones get the portrait version, 640px and up the wide one. The drawn buttons
 * are made clickable with transparent links (with readable labels) placed over them.
 */
export default function BridalCollection() {
  const { lang } = useLang();
  const t = content[lang];
  const img = images.bridal;
  const common = { alt: img.alt[lang], sizes: "100vw", quality: 88, fill: true };
  const {
    props: { srcSet: wide },
  } = getImageProps({ ...common, src: img.src });
  const {
    props: { srcSet: tall, ...rest },
  } = getImageProps({ ...common, src: img.mobileSrc });
  const wa = whatsappLink(t.wa.bridal);
  const hot = "absolute rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-soft";

  return (
    <section aria-labelledby="bridal-title" className="relative isolate bg-[#3a1a5c]">
      <h2 id="bridal-title" className="sr-only">
        {t.bridal.eyebrow}: {t.bridal.titleLead} {t.bridal.titleAccent}
      </h2>
      <div className="relative mx-auto aspect-[461/767] w-full max-w-xl sm:aspect-[1578/767] sm:max-w-none">
        <picture>
          <source media="(min-width: 640px)" srcSet={wide} sizes="100vw" />
          {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from getImageProps */}
          <img {...rest} srcSet={tall} className="absolute inset-0 size-full object-cover" />
        </picture>

        {/* Phones: links over the drawn buttons of the portrait artwork */}
        <Link href="/collections/wedding" aria-label={t.bridal.cta} className={`${hot} sm:hidden`} style={box(HOTSPOTS.mobile.cta)} />
        <a href={wa} {...extProps(wa)} aria-label={t.hero.whatsapp} className={`${hot} sm:hidden`} style={box(HOTSPOTS.mobile.wa)} />
        {/* 640px and up: links over the drawn buttons of the wide artwork */}
        <Link href="/collections/wedding" aria-label={t.bridal.cta} className={`${hot} hidden sm:block`} style={box(HOTSPOTS.wide.cta)} />
        <a href={wa} {...extProps(wa)} aria-label={t.hero.whatsapp} className={`${hot} hidden sm:block`} style={box(HOTSPOTS.wide.wa)} />
      </div>
    </section>
  );
}
