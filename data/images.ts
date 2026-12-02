/**
 * Every photograph used on the site, in one place.
 * Swap `src` for the client's own photography as it becomes available
 * (keep files inside /public/assets/<section>/). Sources: see CREDITS.md.
 */
import type { L } from "@/lib/lang";

export type SiteImage = { src: string; alt: L };

export const images = {
  /**
   * Homepage carousel banners. The headline and button are drawn into each image,
   * so `alt` repeats that text for screen readers and search engines.
   */
  heroSlides: [
    {
      src: "/assets/hero/hero-traditional.jpg",
      /** Portrait version shown on phones. */
      mobileSrc: "/assets/hero/hero-traditional-mobile.jpg",
      href: "/collections/traditional",
      alt: {
        mr: "मराठमोळ्या साजाचा अस्सल वारसा: परंपरेचा साज, सौंदर्याची खास ओळख. पारंपरिक सोन्याचे दागिने परिधान केलेली हसरी स्त्री.",
        en: "Authentic Maharashtrian heritage jewellery: a smiling woman in a green saree wearing a traditional gold necklace set.",
      },
    },
    {
      src: "/assets/hero/hero-gold-collection.jpg",
      /** Portrait version shown on phones. */
      mobileSrc: "/assets/hero/hero-gold-collection-mobile.jpg",
      href: "/collections",
      alt: {
        mr: "सुवर्ण दागिन्यांचा अद्वितीय संग्रह: परंपरा आणि सौंदर्य यांचा सुंदर संगम. लक्ष्मी नक्षीचा टेम्पल हार आणि झुमके.",
        en: "A unique collection of gold jewellery: a Lakshmi temple necklace with matching jhumkas on cream silk.",
      },
    },
    {
      src: "/assets/hero/hero-premium.jpg",
      /** Portrait version shown on phones. */
      mobileSrc: "/assets/hero/hero-premium-mobile.jpg",
      href: "/collections/wedding",
      alt: {
        mr: "परंपरेची शान, सौंदर्याची खाण: प्रीमियम ज्वेलरी संग्रह. टेम्पल हार, झुमके आणि कडे परिधान केलेली स्त्री.",
        en: "Premium jewellery collection: a woman in a maroon silk saree wearing a temple necklace, jhumkas and a kada.",
      },
    },
  ],
  /**
   * Homepage "वधूचे दागिने" banner artwork (text and buttons are drawn in):
   * portrait on phones, wide from 640px up.
   */
  bridal: {
    src: "/assets/bridal/bridal-wide.jpg",
    mobileSrc: "/assets/bridal/bridal-mobile.jpg",
    alt: {
      mr: "वैभवाचे दागिने: कायम स्मरणात राहणाऱ्या क्षणांसाठी. लग्नाच्या प्रत्येक विधीला शोभेल असा पारंपरिक साज, तुमच्या आयुष्यातील सर्वात सुंदर दिवसासाठी. कुंदनचा हार आणि कानातले परिधान केलेली स्त्री.",
      en: "Bridal jewellery for moments to remember forever: a woman in a gold saree wearing a kundan necklace and earrings.",
    },
  },
  store: {
    src: "/assets/store/store.jpg",
    alt: { mr: "दुकानात मांडलेली सोन्याची कडी आणि कानातले", en: "Gold bracelets and earrings on a display counter" },
  },
  /** Homepage "Pandit Collections" mosaic tiles (keys are category ids). */
  mosaic: {
    necklaces: { src: "/assets/collections/necklaces.jpg", alt: { mr: "मोत्यांच्या लटकनांनी सजलेला सोन्याचा हार", en: "Gold necklace with pearl drops on a red background" } },
    bangles: { src: "/assets/collections/bangles.jpg", alt: { mr: "मांडणीत रचून ठेवलेल्या सोन्याच्या बांगड्या", en: "Gold bangles stacked on a stand" } },
    mangalsutra: { src: "/assets/collections/mangalsutra.jpg", alt: { mr: "काळ्या मण्यांचे सोन्याचे मंगळसूत्र", en: "Gold mangalsutra with black beads" } },
  },
  /** Homepage promotional banners (keys match content.banners.promos). */
  promos: {
    bridal: { src: "/assets/collections/bridal.jpg", alt: { mr: "पारंपरिक दागिने परिधान केलेली वधू", en: "Bride wearing a traditional bridal jewellery set" } },
    traditional: { src: "/assets/collections/earrings.jpg", alt: { mr: "लाल खड्यांचे सोन्याचे झुमके", en: "Pair of gold jhumka earrings with red stones" } },
    festival: { src: "/assets/gallery/lakshmi-gold-coins.jpg", alt: { mr: "देवी लक्ष्मीची प्रतिमा असलेली सोन्याची नाणी", en: "Gold coins embossed with Goddess Lakshmi" } },
    daily: { src: "/assets/collections/chains.jpg", alt: { mr: "पारंपरिक सोन्याच्या मण्यांच्या चेन", en: "Traditional gold bead chains" } },
  },
  featured: [
    { src: "/assets/featured/featured-2.jpg", alt: { mr: "कुंदन दागिने आणि नथ परिधान केलेली स्त्री", en: "Woman wearing traditional kundan jewellery with a nath and layered necklace" } },
    { src: "/assets/featured/featured-1.jpg", alt: { mr: "रेशमी साडीवर परिधान केलेले सोन्याचे थरदार हार", en: "Close-up of layered gold necklaces worn with a silk saree" } },
    { src: "/assets/featured/featured-3.jpg", alt: { mr: "बांगड्या आणि कानातल्यांसह सोन्याच्या हाराचा सेट", en: "Gold necklace set with bangles and earrings" } },
    { src: "/assets/featured/featured-4.jpg", alt: { mr: "नथ आणि पोल्की चोकर परिधान केलेली वधू", en: "Bride wearing a traditional nath and a polki choker" } },
  ],
} satisfies Record<string, SiteImage | (SiteImage & { mobileSrc: string }) | SiteImage[] | Record<string, SiteImage> | (SiteImage & { href: string; mobileSrc: string })[]>;
