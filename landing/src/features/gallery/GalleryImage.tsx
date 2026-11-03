import type { CSSProperties, ReactNode } from "react";
import { archivePhotos } from "../../data/content";

export type ArchivePhoto = (typeof archivePhotos)[number];
const motionSettings = {
  gentle: { limit: 18, speed: 0.08 },
  counter: { limit: 18, speed: -0.06 },
  panorama: { limit: 30, speed: 0.075 },
};

export default function GalleryImage({
  photo,
  className = "",
  eager = false,
  motion = "gentle",
  onOpen,
  children,
}: {
  photo: ArchivePhoto;
  className?: string;
  eager?: boolean;
  motion?: keyof typeof motionSettings | "still";
  onOpen: (id: string) => void;
  children?: ReactNode;
}) {
  const settings = motion === "still" ? null : motionSettings[motion];
  return (
    <figure id={photo.id} className={`gallery-image ${className}`}>
      <button
        className="gallery-photo"
        onClick={() => onOpen(photo.id)}
        aria-label={`ดูภาพขยาย: ${photo.caption}`}
        style={
          {
            "--photo-aspect": `${photo.width} / ${photo.height}`,
            "--parallax-bleed": `${(settings?.limit ?? 0) + 2}px`,
          } as CSSProperties
        }
      >
        <div
          className={settings ? "gallery-image-drift" : "gallery-image-static"}
          data-scroll-image={settings ? true : undefined}
          data-parallax-limit={settings?.limit}
          data-parallax-speed={settings?.speed}
        >
          <img
            src={photo.src}
            alt={photo.caption}
            width={photo.width}
            height={photo.height}
            loading="eager"
            fetchPriority={eager ? "high" : "auto"}
            decoding="async"
          />
        </div>
      </button>
      {children}
      <figcaption>{photo.caption}</figcaption>
    </figure>
  );
}
