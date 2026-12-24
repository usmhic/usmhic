import type { Text } from './site';

/**
 * Everything in the gallery.
 *
 * Pictures: put files in `public/gallery/<album>/` and they appear at the next build, sorted by
 * name. An album without pictures shows as a placeholder. Everything in `public/` can be downloaded by
 * anyone, so never put a private photo there.
 */

export type Album = {
  /** The folder's name in `public/gallery/`. */
  id: string;
  title: Text;
  /** File names without extension, for an order that isn't alphabetical. The first is the cover. */
  order?: string[];
  captions?: Record<string, Text>;
};

/** Friends, events, travel and photography. A collection without pictures shows as a placeholder. */
export const albums: Album[] = [
  {
    id: 'friends',
    title: { en: 'Among friends', fr: 'Entre amis', es: 'Entre amigos', ar: 'لمّةُ الأصحاب' },
  },
  {
    id: 'stages',
    title: {
      en: 'Stages and teammates',
      fr: 'Scènes et coéquipiers',
      es: 'Escenarios y compañeros',
      ar: 'منصّاتٌ ورفاق',
    },
  },
  {
    id: 'cities',
    title: {
      en: 'Cities to get lost in',
      fr: 'Villes où se perdre',
      es: 'Ciudades donde perderse',
      ar: 'مدنٌ للتِّيه',
    },
  },
  {
    id: 'coast',
    title: { en: 'By the sea', fr: 'Au bord de la mer', es: 'Junto al mar', ar: 'على كتف البحر' },
  },
  {
    id: 'mountains',
    title: { en: 'Up high', fr: 'Là-haut', es: 'Allá arriba', ar: 'في حضن الجبل' },
  },
  {
    id: 'streets',
    title: {
      en: 'Faces of the street',
      fr: 'Visages de la rue',
      es: 'Rostros de la calle',
      ar: 'وجوه الأزقّة',
    },
  },
];

/** Videos from the YouTube channel, in the order shown: only NASA Space Apps and NetComDays. The picture is `public/videos/<id>.webp`. */
export type Video = {
  /** The part after `watch?v=`. */
  id: string;
  title: string;
};

export const videos: Video[] = [
  { id: 'Lm_ohbWX7n4', title: 'NASA International Space Apps Challenge, Casablanca' },
  { id: 'p5W8rLsyS_M', title: 'NetComDays 2023' },
];
