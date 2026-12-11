"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";
import { realizationPhotos } from "@/lib/realizations";

const navButtonClass =
  "absolute top-1/2 z-10 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-ink/60 text-white/85 backdrop-blur transition-colors hover:border-brand hover:bg-brand hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:size-12";

export function GalleryGrid() {
  const [openPhotoIndex, setOpenPhotoIndex] = useState<number | null>(null);
  const isOpen = openPhotoIndex !== null;
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const closeGallery = useCallback(() => setOpenPhotoIndex(null), []);
  const showPrev = useCallback(() => {
    setOpenPhotoIndex((current) =>
      current === null
        ? null
        : (current - 1 + realizationPhotos.length) % realizationPhotos.length,
    );
  }, []);
  const showNext = useCallback(() => {
    setOpenPhotoIndex((current) =>
      current === null ? null : (current + 1) % realizationPhotos.length,
    );
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeGallery();
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        showPrev();
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        showNext();
        return;
      }

      if (event.key === "Tab") {
        const focusable =
          dialogRef.current?.querySelectorAll<HTMLButtonElement>("button");
        if (!focusable || focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      triggerRef.current?.focus();
    };
  }, [isOpen, closeGallery, showPrev, showNext]);

  const activePhoto =
    openPhotoIndex === null ? null : realizationPhotos[openPhotoIndex];
  const activePhotoNumber = (openPhotoIndex ?? 0) + 1;

  return (
    <>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {realizationPhotos.map((photo, index) => (
          <Reveal key={photo.src} delay={(index % 3) * 60}>
            <button
              type="button"
              onClick={(event) => {
                triggerRef.current = event.currentTarget;
                setOpenPhotoIndex(index);
              }}
              aria-label={`Agrandir la photo ${index + 1} : ${photo.alt}`}
              aria-haspopup="dialog"
              className="group relative block w-full overflow-hidden rounded-3xl bg-ink/5 text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
            >
              <span className="relative block aspect-[4/3] overflow-hidden">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-ink/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="absolute left-4 top-4 rounded-full bg-ink/70 px-3 py-1 text-[11px] font-semibold tracking-[0.12em] text-white backdrop-blur">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="absolute bottom-4 right-4 inline-flex size-9 items-center justify-center rounded-full bg-white/90 text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <Icon name="arrowUpRight" className="size-4" />
                </span>
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      {isOpen && activePhoto ? (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Galerie des réalisations"
          className="lightbox-overlay fixed inset-0 z-[100] flex flex-col bg-ink/95 backdrop-blur-sm"
          onClick={closeGallery}
        >
          <div
            className="flex items-center justify-between px-5 py-4 sm:px-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="text-xs font-medium uppercase tracking-[0.2em] text-white/60">
              <p>Nos réalisations</p>
              <span aria-live="polite">
                Photo {activePhotoNumber} sur {realizationPhotos.length}
              </span>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeGallery}
              aria-label="Fermer l'aperçu"
              className="inline-flex size-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/85 backdrop-blur transition-colors hover:border-brand hover:bg-brand hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              <Icon name="x" className="size-5" />
            </button>
          </div>

          <div
            className="relative flex flex-1 items-center justify-center px-3 pb-6 sm:px-20"
            onClick={closeGallery}
          >
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                showPrev();
              }}
              aria-label="Photo précédente"
              className={cn(navButtonClass, "left-2 sm:left-6")}
            >
              <Icon name="arrowRight" className="size-5 rotate-180" />
            </button>

            <figure
              key={activePhoto.src}
              className="lightbox-figure flex max-h-full w-full max-w-5xl flex-col items-center"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="relative mx-auto aspect-[4/3] max-h-[62vh] w-full max-w-4xl sm:max-h-[70vh]">
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  sizes="(min-width: 1280px) 1024px, 100vw"
                  loading="eager"
                  className="object-contain drop-shadow-2xl"
                />
              </div>
              <figcaption className="mt-4 max-w-2xl px-2 text-center text-sm text-white/65">
                {activePhoto.alt}
              </figcaption>
            </figure>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                showNext();
              }}
              aria-label="Photo suivante"
              className={cn(navButtonClass, "right-2 sm:right-6")}
            >
              <Icon name="arrowRight" className="size-5" />
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
