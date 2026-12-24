import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { albums } from '@/content/gallery';

export type AlbumPhotos = { id: string; files: string[] };

/** The pictures in public/gallery/<album>/, read when the site is built. Empty albums are left out. */
export function readAlbums(): AlbumPhotos[] {
  return albums.flatMap(({ id, order }) => {
    let files: string[] = [];
    try {
      files = readdirSync(join(process.cwd(), 'public/gallery', id)).filter((f) =>
        /\.(webp|avif|jpe?g|png)$/i.test(f),
      );
    } catch {
      /* The folder doesn't exist until its first picture. */
    }
    const rank = (file: string) => {
      const i = order?.indexOf(file.replace(/\.\w+$/, '')) ?? -1;
      return i < 0 ? 999 : i;
    };
    files.sort((a, b) => rank(a) - rank(b) || a.localeCompare(b));
    return files.length ? [{ id, files }] : [];
  });
}
