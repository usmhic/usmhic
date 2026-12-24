import { Aref_Ruqaa, Mona_Sans, Noto_Naskh_Arabic } from "next/font/google";

/** GitHub's typeface: the page follows a GitHub README, so it speaks in its voice. */
export const mona = Mona_Sans({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  variable: "--font-mona",
  // The metric-matched fallback is Arial, which would take the Arabic before Naskh does.
  adjustFontFallback: false,
});

/** Arabic is written by hand for the titles (Ruqaa) and set in Naskh for reading. */
export const ruqaa = Aref_Ruqaa({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-ruqaa",
  adjustFontFallback: false,
  preload: false,
});
export const naskh = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  variable: "--font-naskh",
  adjustFontFallback: false,
  preload: false,
});
