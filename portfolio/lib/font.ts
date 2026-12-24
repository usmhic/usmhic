import { Mona_Sans } from "next/font/google";

/** GitHub's typeface: the page follows a GitHub README, so it speaks in its voice. */
export const mona = Mona_Sans({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  variable: "--font-mona",
});
