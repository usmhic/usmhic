import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { albums } from '@/content/gallery';
import { seal } from '@/lib/seal';

export type AlbumPhotos = { id: string; files: string[] };

/** The pictures in a folder, sorted by the album's `order`, then by name. */
function read(folder: string, order?: string[]): string[] {
  let files: string[] = [];
  try {
    files = readdirSync(join(process.cwd(), 'public/ig', folder)).filter((f) =>
      /\.(webp|avif|jpe?g|png)$/i.test(f),
    );
  } catch {
    /* The folder doesn't exist until its first picture. */
  }
  const rank = (file: string) => {
    const i = order?.indexOf(file.replace(/\.\w+$/, '')) ?? -1;
    return i < 0 ? 999 : i;
  };
  return files.sort((a, b) => rank(a) - rank(b) || a.localeCompare(b));
}

/** The pictures in public/ig/<album>/, read when the site is built. An empty one has no files. */
export function readAlbums(): AlbumPhotos[] {
  return albums.map(({ id, order }) => ({ id, files: read(id, order) }));
}

/**
 * The pictures in public/ig/<album>/more/, sealed so their names are not in the page until a
 * press and hold. They are still public files: this keeps them from casual eyes, nothing more.
 */
export function readMore(): string {
  const more = albums.map(({ id, order }) => ({
    id,
    files: read(`${id}/more`, order).map((file) => `more/${file}`),
  }));
  return more.some(({ files }) => files.length > 0) ? seal(more) : '';
}
