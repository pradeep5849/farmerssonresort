"use client";
import Image, { getImageProps } from "next/image";
import { useState, useRef, useEffect, useCallback } from "react";
import media from "@/lib/media.json";
const tileSizes = "(max-width: 600px) 88vw, (max-width: 850px) 43vw, 29vw";
// The third tile is the desktop LCP in the initial three-column gallery.
// Match the Image candidates so narrower layouts avoid the extra request.
const desktopTile = media[2];
const { props: desktopPhoto } = getImageProps({
  src: desktopTile.src,
  width: desktopTile.width,
  height: desktopTile.height,
  alt: "",
  sizes: tileSizes,
});
const categories = ["All", ...new Set(media.map((x) => x.category))];
export default function Gallery() {
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const filtered = media.filter(
    (x) => category === "All" || x.category === category,
  );
  const close = useCallback(() => {
    dialog.current?.close();
    setSelected(null);
    opener.current?.focus();
  }, []);
  useEffect(() => {
    if (selected !== null && !dialog.current?.open) dialog.current?.showModal();
  }, [selected]);
  const active = selected === null ? null : filtered[selected];
  function move(by: number) {
    setSelected((i) =>
      i === null ? null : (i + by + filtered.length) % filtered.length,
    );
  }
  return (
    <>
      {category === "All" && (
        <link
          rel="preload"
          as="image"
          media="(min-width: 851px)"
          imageSrcSet={desktopPhoto.srcSet}
          imageSizes={tileSizes}
          fetchPriority="high"
        />
      )}
      <div
        className="gallery-filters"
        role="group"
        aria-label="Filter photographs"
      >
        {categories.map((c) => (
          <button
            aria-pressed={category === c}
            onClick={() => setCategory(c)}
            key={c}
          >
            {c}
          </button>
        ))}
      </div>
      <p className="gallery-count" aria-live="polite">
        {filtered.length} photographs · select a photograph to enlarge
      </p>
      <div className="photo-grid">
        {filtered.map((m, i) => (
          <button
            className="photo-tile"
            key={m.src}
            onClick={(e) => {
              opener.current = e.currentTarget;
              setSelected(i);
            }}
            aria-label={`Enlarge: ${m.alt}`}
          >
            <Image
              src={m.src}
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : "auto"}
              alt={m.alt}
              aria-hidden="true"
              width={m.width}
              height={m.height}
              sizes={tileSizes}
            />
            <span>{m.alt}</span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="lightbox"
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClick={(e) => {
          if (e.target === dialog.current) close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
        aria-label="Resort photo viewer"
      >
        {active && (
          <div className="lightbox-content">
            <button
              className="lightbox-close"
              onClick={close}
              aria-label="Close photo viewer"
            >
              Close ✕
            </button>
            <Image
              src={active.src}
              alt={active.alt}
              width={active.width}
              height={active.height}
              sizes="90vw"
            />
            <p aria-live="polite">
              {active.alt} · {selected! + 1} / {filtered.length}
            </p>
            <div className="lightbox-actions">
              <button onClick={() => move(-1)}>← Previous</button>
              <button onClick={() => move(1)}>Next →</button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
