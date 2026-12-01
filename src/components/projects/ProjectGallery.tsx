"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import type { Project } from "@/data/projects";

type Img = Project["images"][number];

/**
 * Thumbnail grid + lightbox. The lightbox is a native modal <dialog>: Esc closes it,
 * focus is trapped and restored by the browser; ←/→ step through images.
 */
export function ProjectGallery({ images }: { images: Img[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const current = index === null ? null : images[index];

  function open(i: number) {
    setIndex(i);
    dialogRef.current?.showModal();
  }
  const close = () => dialogRef.current?.close();
  const step = (d: number) => setIndex((i) => (i === null ? i : (i + d + images.length) % images.length));

  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2">
        {images.map((img, i) => (
          <li key={img.src}>
            <button
              type="button"
              onClick={() => open(i)}
              className="group relative block aspect-[16/10] w-full overflow-hidden rounded-lg border border-line bg-surface transition-colors hover:border-(--accent)/40"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                className="object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
              />
              <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded bg-bg/80 px-2 py-1 font-mono text-[11px] text-fg opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                <Maximize2 size={12} aria-hidden />
                view
              </span>
              <span className="sr-only">: view larger</span>
            </button>
            <p className="mt-2 font-mono text-xs text-dim">{img.alt}</p>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={current ? `Image: ${current.alt}` : "Image viewer"}
        onClose={() => setIndex(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) close(); // click on backdrop
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="m-auto max-h-[calc(100dvh-2rem)] w-[min(1200px,calc(100vw-2rem))] max-w-none overflow-hidden rounded-lg border border-line-strong bg-surface p-0 text-fg backdrop:bg-black/80 backdrop:backdrop-blur-sm"
      >
        {current ? (
          <figure>
            <div className="flex items-center gap-2 border-b border-line px-3 py-2 font-mono text-xs text-dim">
              <span className="truncate">{current.src.split("/").pop()}</span>
              <span className="ml-auto shrink-0 tabular-nums">
                {(index ?? 0) + 1}/{images.length}
              </span>
              <button
                type="button"
                onClick={close}
                autoFocus
                className="ml-1 rounded p-1 text-muted hover:bg-surface-2 hover:text-fg-strong"
              >
                <X size={16} aria-hidden />
                <span className="sr-only">Close image viewer</span>
              </button>
            </div>
            <div className="relative h-[min(70dvh,760px)] bg-bg">
              <Image src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" />
              {images.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    className="absolute top-1/2 left-2 -translate-y-1/2 rounded-full border border-line-strong bg-bg/80 p-2 text-fg hover:text-fg-strong"
                  >
                    <ChevronLeft size={18} aria-hidden />
                    <span className="sr-only">Previous image</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    className="absolute top-1/2 right-2 -translate-y-1/2 rounded-full border border-line-strong bg-bg/80 p-2 text-fg hover:text-fg-strong"
                  >
                    <ChevronRight size={18} aria-hidden />
                    <span className="sr-only">Next image</span>
                  </button>
                </>
              ) : null}
            </div>
            <figcaption className="border-t border-line px-4 py-2.5 text-sm text-muted">{current.alt}</figcaption>
          </figure>
        ) : null}
      </dialog>
    </>
  );
}
