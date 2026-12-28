"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { getMediaKind, type ProductImage } from "@/data/media-kind";

export function ProductGallery({ title, images }: { title: string; images: ProductImage[] }) {
  const [selected, setSelected] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const thumbnails = useRef<HTMLDivElement>(null);
  const image = images[selected];

  useEffect(() => {
    const rail = thumbnails.current;
    const active = rail?.children[selected] as HTMLElement | undefined;
    if (!rail || !active) return;
    const railBounds = rail.getBoundingClientRect();
    const activeBounds = active.getBoundingClientRect();
    if (activeBounds.top < railBounds.top) rail.scrollTop -= railBounds.top - activeBounds.top + 8;
    if (activeBounds.bottom > railBounds.bottom) rail.scrollTop += activeBounds.bottom - railBounds.bottom + 8;
    if (activeBounds.left < railBounds.left) rail.scrollLeft -= railBounds.left - activeBounds.left + 8;
    if (activeBounds.right > railBounds.right) rail.scrollLeft += activeBounds.right - railBounds.right + 8;
  }, [selected]);

  function move(direction: number) {
    setSelected((current) => (current + direction + images.length) % images.length);
  }

  function openImage() {
    dialog.current?.showModal();
  }

  return (
    <section id="product-gallery" className="ep-detail-gallery" aria-label={`${title} image gallery`}>
      <div className="ep-gallery-heading">
        <div>
          <p className="ep-label"><span className="tabular-nums">02</span>VISUALS &amp; GALLERY</p>
          <h2>In pictures.</h2>
        </div>
        <p>{images.length} visuals — photographs, diagrams, and concept views labelled below.</p>
      </div>

      <div className="ep-gallery-viewer">
        <div className="ep-gallery-stage-wrap">
          <button
            ref={opener}
            className="ep-gallery-stage"
            type="button"
            onClick={openImage}
            aria-label={`Expand image ${selected + 1} of ${images.length}: ${image.alt}`}
          >
            <Image src={image.src} alt={image.alt} fill sizes="(max-width: 800px) 100vw, 80vw" />
            <span className="ep-gallery-expand"><Expand size={18} aria-hidden="true" /> View full size</span>
          </button>
          <div className="ep-gallery-controls" aria-label="Browse gallery images">
            <button type="button" onClick={() => move(-1)} aria-label="Previous image">
              <ChevronLeft size={22} aria-hidden="true" />
            </button>
            <button type="button" onClick={() => move(1)} aria-label="Next image">
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="ep-gallery-rail">
          <div className="ep-gallery-rail-heading">
            <span>All visuals</span>
            <span>{String(selected + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}</span>
          </div>
          <div ref={thumbnails} className="ep-gallery-thumbnails" role="group" aria-label="Choose an image">
            {images.map((item, index) => (
              <button
                key={item.src}
                type="button"
                className={selected === index ? "is-selected" : undefined}
                onClick={() => setSelected(index)}
                aria-label={`Show image ${index + 1} of ${images.length} (${getMediaKind(item)}): ${item.alt}`}
                aria-pressed={selected === index}
              >
                <Image src={item.src} alt="" fill sizes="(max-width: 800px) 92px, 140px" />
                <span>{String(index + 1).padStart(2, "0")}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="ep-gallery-caption" aria-live="polite">
          <span>{String(selected + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}</span>
          <p><strong>{getMediaKind(image)}</strong>{image.alt}</p>
        </div>
      </div>

      <dialog
        ref={dialog}
        className="ep-gallery-dialog"
        aria-label={`${title} image viewer`}
        onClose={() => opener.current?.focus()}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="ep-gallery-dialog-inner">
          <div className="ep-gallery-dialog-top">
            <span>{String(selected + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}</span>
            <button type="button" onClick={() => dialog.current?.close()} aria-label="Close image viewer">
              <X size={23} aria-hidden="true" />
            </button>
          </div>
          <div className="ep-gallery-dialog-image">
            <Image src={image.src} alt={image.alt} fill sizes="100vw" />
            <div className="ep-gallery-dialog-controls">
              <button type="button" onClick={() => move(-1)} aria-label="Previous image">
                <ChevronLeft size={24} aria-hidden="true" />
              </button>
              <button type="button" onClick={() => move(1)} aria-label="Next image">
                <ChevronRight size={24} aria-hidden="true" />
              </button>
            </div>
          </div>
          <div className="ep-gallery-dialog-bottom">
            <p><strong>{getMediaKind(image)}</strong>{image.alt}</p>
          </div>
        </div>
      </dialog>
    </section>
  );
}
