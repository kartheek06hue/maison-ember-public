'use client';

import { ArrowLeft, ArrowRight, Expand, X } from 'lucide-react';
import { useRef, useState } from 'react';
import { Photo } from '@/components/photo';
import type { PhotoAsset } from '@/lib/photos';

export type GalleryEntry = { photo: PhotoAsset; caption: string };

export function GalleryView({ entries }: { entries: readonly GalleryEntry[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const [selected, setSelected] = useState(0);
  const current = entries[selected];

  function move(step: number) {
    setSelected((index) => (index + step + entries.length) % entries.length);
  }

  if (!current) return null;

  return (
    <>
      <ul className="gallery-grid">
        {entries.map(({ photo, caption }, index) => (
          <li key={photo.file}>
            <button type="button" className="gallery-item" aria-label={`View ${caption}`} onClick={(event) => {
              opener.current = event.currentTarget;
              setSelected(index);
              dialog.current?.showModal();
              close.current?.focus();
            }}>
              <span className="gallery-image">
                <Photo photo={photo} sizes="(max-width: 620px) 95vw, (max-width: 940px) 45vw, 32vw" />
                <span className="gallery-open"><Expand size={18} aria-hidden /></span>
              </span>
              <span className="gallery-caption">{caption}</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-labelledby="lightbox-title"
        onClose={() => opener.current?.focus()}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            move(event.key === 'ArrowLeft' ? -1 : 1);
          }
        }}
      >
        <div className="lightbox-top">
          <h2 id="lightbox-title">Gallery image</h2>
          <button ref={close} type="button" aria-label="Close image" onClick={() => dialog.current?.close()}><X size={22} aria-hidden /></button>
        </div>
        <Photo photo={current.photo} full />
        <div className="lightbox-controls">
          <button type="button" aria-label="Previous image" onClick={() => move(-1)}><ArrowLeft size={21} aria-hidden /></button>
          <p aria-live="polite">{current.caption} <span>{selected + 1} / {entries.length}</span></p>
          <button type="button" aria-label="Next image" onClick={() => move(1)}><ArrowRight size={21} aria-hidden /></button>
        </div>
      </dialog>
    </>
  );
}
