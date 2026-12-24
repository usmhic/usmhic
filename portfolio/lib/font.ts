import { Mona_Sans, Noto_Naskh_Arabic } from "next/font/google";
import localFont from "next/font/local";

/** GitHub's typeface: the page follows a GitHub README, so it speaks in its voice. */
export const mona = Mona_Sans({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  variable: "--font-mona",
  // The metric-matched fallback is Arial, which would take the Arabic before Naskh does.
  adjustFontFallback: false,
});

/** Arabic titles are in Maghribi, the hand of Morocco and al-Andalus; small text is in Naskh. */
export const maghribi = localFont({
  src: "./fonts/bouazzi-maghribi/BouazziMaghribi-Regular.woff2",
  weight: "400",
  variable: "--font-maghribi",
  adjustFontFallback: false,
  preload: false,
});
export const naskh = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  variable: "--font-naskh",
  adjustFontFallback: false,
  preload: false,
});
