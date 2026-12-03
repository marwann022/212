"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { getMediaKind, type ProductImage } from "@/data/media-kind";

export function ProductGallery({ title, images }: { title: string; images: ProductImage[] }) {
  const [selected, setSelected] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const image = images[selected];

  function move(direction: number) {
    setSelected((current) => (current + direction + images.length) % images.length);
  }

  function openImage() {
    dialog.current?.showModal();
  }

  return <section className="ep-detail-gallery" aria-label={`${title} image gallery`}>
    <div className="ep-gallery-heading">
      <div><p className="ep-label"><span>03</span>PRODUCT GALLERY</p><h2>In pictures.</h2></div>
      <p>Browse the images below. Select a thumbnail to view it in full.</p>
    </div>

    <div className="ep-gallery-viewer">
      <div className="ep-gallery-stage-wrap">
        <button className="ep-gallery-stage" type="button" onClick={openImage} aria-label={`Expand image ${selected + 1}: ${image.alt}`}>
          <Image src={image.src} alt={image.alt} fill sizes="(max-width: 800px) 100vw, 86vw" />
          <span className="ep-gallery-expand"><Expand size={19} aria-hidden="true" /> View full size</span>
        </button>
        <div className="ep-gallery-controls" aria-label="Browse gallery images"><button type="button" onClick={() => move(-1)} aria-label="Previous image"><ChevronLeft size={24} aria-hidden="true" /></button><button type="button" onClick={() => move(1)} aria-label="Next image"><ChevronRight size={24} aria-hidden="true" /></button></div>
      </div>
      <div className="ep-gallery-caption" aria-live="polite">
        <span>{String(selected + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}</span>
        <p><strong>{getMediaKind(image)}</strong>{image.alt}</p>
      </div>
    </div>

    <div className="ep-gallery-thumbnails" aria-label="Choose an image">
      {images.map((item, index) => <button key={item.src} type="button" className={selected === index ? "is-selected" : undefined} onClick={() => setSelected(index)} aria-label={`Show image ${index + 1}: ${item.alt}`} aria-pressed={selected === index}>
        <Image src={item.src} alt="" fill sizes="(max-width: 600px) 25vw, 12vw" />
        <span>{String(index + 1).padStart(2, "0")}</span>
      </button>)}
    </div>

    <dialog ref={dialog} className="ep-gallery-dialog" aria-label={`${title} image viewer`} onKeyDown={(event) => { if (event.key === "ArrowLeft") move(-1); if (event.key === "ArrowRight") move(1); }} onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div className="ep-gallery-dialog-inner">
        <div className="ep-gallery-dialog-top"><span>{String(selected + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}</span><button type="button" onClick={() => dialog.current?.close()} aria-label="Close image viewer"><X size={23} aria-hidden="true" /></button></div>
        <div className="ep-gallery-dialog-image"><Image src={image.src} alt={image.alt} fill sizes="100vw" /><div className="ep-gallery-dialog-controls"><button type="button" onClick={() => move(-1)} aria-label="Previous image"><ChevronLeft size={24} aria-hidden="true" /></button><button type="button" onClick={() => move(1)} aria-label="Next image"><ChevronRight size={24} aria-hidden="true" /></button></div></div>
        <div className="ep-gallery-dialog-bottom"><p><strong>{getMediaKind(image)}</strong>{image.alt}</p></div>
      </div>
    </dialog>
  </section>;
}
