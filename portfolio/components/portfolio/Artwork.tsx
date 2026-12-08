import type { CSSProperties } from "react";
import {
  Building2,
  Camera,
  Compass,
  Mountain,
  Plane,
  Sun,
  TreePine,
  Waves,
} from "lucide-react";
import type { Art, GalleryIcon } from "@/content/gallery";

const icons: Record<GalleryIcon, typeof Plane> = {
  plane: Plane,
  mountain: Mountain,
  city: Building2,
  camera: Camera,
  waves: Waves,
  sun: Sun,
  tree: TreePine,
  compass: Compass,
};

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** A photo when one is set, otherwise generated gradient art. */
export function Artwork({
  art,
  src,
  alt,
  hidden = false,
}: {
  art: Art;
  src?: string;
  alt: string;
  /** Locked entries never load the real photo. */
  hidden?: boolean;
}) {
  const Icon = icons[art.icon];
  const style = { "--h1": art.hues[0], "--h2": art.hues[1] } as CSSProperties;

  return (
    <div className="artwork" style={style}>
      {src && !hidden ? (
        // eslint-disable-next-line @next/next/no-img-element -- static export, unoptimised images
        <img src={src.startsWith("/") ? basePath + src : src} alt={alt} loading="lazy" />
      ) : (
        <>
          <span className="artwork-sun" aria-hidden="true" />
          <span className="artwork-horizon" aria-hidden="true" />
          <Icon className="artwork-icon" aria-hidden="true" strokeWidth={1.25} />
        </>
      )}
    </div>
  );
}
