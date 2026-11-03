import { useEffect, useRef } from "react";
import { archivePhotos } from "../../data/content";
import InterfaceIcon from "../../components/common/InterfaceIcon";

export default function GalleryViewer({
  index,
  onChange,
  onClose,
}: {
  index: number | null;
  onChange: (index: number) => void;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const open = index !== null;
  const photo = index === null ? null : archivePhotos[index];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  function move(direction: number) {
    if (index !== null)
      onChange(
        (index + direction + archivePhotos.length) % archivePhotos.length,
      );
  }

  return (
    <dialog
      ref={dialogRef}
      className="gallery-viewer"
      aria-labelledby="gallery-viewer-caption"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault();
          move(event.key === "ArrowRight" ? 1 : -1);
        }
      }}
    >
      <div className="gallery-viewer-toolbar">
        <span aria-live="polite">
          {index === null ? "" : String(index + 1).padStart(2, "0")} /{" "}
          {String(archivePhotos.length).padStart(2, "0")}
        </span>
        <button
          className="utility-button text-button"
          aria-label="ปิดภาพขยาย"
          onClick={onClose}
        >
          <InterfaceIcon name="close" />
        </button>
      </div>
      {photo && (
        <figure>
          <img
            src={photo.src}
            alt={photo.caption}
            width={photo.width}
            height={photo.height}
          />
          <figcaption id="gallery-viewer-caption">{photo.caption}</figcaption>
        </figure>
      )}
      <div className="gallery-viewer-controls">
        <button className="text-button" onClick={() => move(-1)}>
          ภาพก่อนหน้า
        </button>
        <button className="text-button" onClick={() => move(1)}>
          ภาพถัดไป
        </button>
      </div>
    </dialog>
  );
}
