"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";
import {
  realizationPhotos,
  type RealizationGalleryPhoto,
} from "@/lib/realizations";

const navButtonClass =
  "absolute top-1/2 z-10 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-ink/60 text-white/85 backdrop-blur transition-colors hover:border-brand hover:bg-brand hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:size-12";

export function GalleryGrid({
  photos = realizationPhotos,
  showCaptions = true,
}: {
  photos?: RealizationGalleryPhoto[];
  showCaptions?: boolean;
} = {}) {
  const [openPhotoIndex, setOpenPhotoIndex] = useState<number | null>(null);
  const [detailPhotoIndex, setDetailPhotoIndex] = useState<number | null>(null);
  const isOpen = openPhotoIndex !== null;
  const photoCount = photos.length;
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const detailDialogRef = useRef<HTMLDivElement>(null);
  const detailCloseButtonRef = useRef<HTMLButtonElement>(null);
  const detailTriggerRef = useRef<HTMLButtonElement | null>(null);

  const closeGallery = useCallback(() => setOpenPhotoIndex(null), []);
  const closeDetails = useCallback(() => setDetailPhotoIndex(null), []);
  const showPrev = useCallback(() => {
    setOpenPhotoIndex((current) =>
      current === null
        ? null
        : (current - 1 + photoCount) % photoCount,
    );
  }, [photoCount]);
  const showNext = useCallback(() => {
    setOpenPhotoIndex((current) =>
      current === null ? null : (current + 1) % photoCount,
    );
  }, [photoCount]);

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

  useEffect(() => {
    if (detailPhotoIndex === null) return;

    detailCloseButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeDetails();
        return;
      }

      if (event.key === "Tab") {
        const focusable =
          detailDialogRef.current?.querySelectorAll<HTMLButtonElement>(
            "button",
          );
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
      detailTriggerRef.current?.focus();
    };
  }, [detailPhotoIndex, closeDetails]);

  const activePhoto =
    openPhotoIndex === null ? null : photos[openPhotoIndex];
  const activePhotoNumber = (openPhotoIndex ?? 0) + 1;
  const detailPhoto =
    detailPhotoIndex === null ? null : photos[detailPhotoIndex];

  return (
    <>
      <div
        className={cn(
          "mt-12",
          showCaptions
            ? "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            : "columns-2 gap-3 md:columns-3",
        )}
      >
        {photos.map((photo, index) => (
          <Reveal
            key={photo.src}
            delay={(index % 3) * 60}
            className={
              showCaptions ? undefined : "mb-3 inline-block w-full break-inside-avoid"
            }
          >
            <article
              className={cn(
                "group overflow-hidden",
                showCaptions
                  ? "rounded-3xl border border-ink/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                  : "rounded-xl",
              )}
            >
              <button
                type="button"
                onClick={(event) => {
                  triggerRef.current = event.currentTarget;
                  setOpenPhotoIndex(index);
                }}
                aria-label={
                  showCaptions && photo.title
                    ? `Agrandir : ${photo.title}`
                    : `Agrandir la photo ${index + 1}`
                }
                aria-haspopup="dialog"
                className={cn(
                  "relative block w-full overflow-hidden bg-ink/5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-inset",
                  photo.aspect === "portrait"
                    ? "aspect-[3/4]"
                    : photo.aspect === "square"
                      ? "aspect-square"
                      : showCaptions
                        ? "aspect-[4/3]"
                        : "aspect-[3/2]",
                )}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-ink/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                {showCaptions ? (
                  <span className="absolute left-4 top-4 rounded-full bg-ink/70 px-3 py-1 text-[11px] font-semibold tracking-[0.12em] text-white backdrop-blur">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                ) : null}
                <span className="absolute bottom-4 right-4 inline-flex size-9 items-center justify-center rounded-full bg-white/90 text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <Icon name="arrowUpRight" className="size-4" />
                </span>
              </button>
              {showCaptions && photo.title && photo.description ? (
                <div className="block p-5">
                  <span className="block font-display text-lg font-semibold text-ink">
                    {photo.title}
                  </span>
                  <span className="mt-1.5 block min-h-10 text-sm leading-relaxed text-ink/60">
                    {photo.description}
                  </span>
                  {photo.details ? (
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand">
                      <button
                        type="button"
                        onClick={(event) => {
                          detailTriggerRef.current = event.currentTarget;
                          setDetailPhotoIndex(index);
                        }}
                        aria-label={`Voir les détails de ${photo.title}`}
                        aria-haspopup="dialog"
                        className="inline-flex items-center gap-2 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                      >
                        Voir le détail
                        <Icon
                          name="arrowRight"
                          className="size-4 transition-transform group-hover:translate-x-1"
                        />
                      </button>
                    </span>
                  ) : null}
                </div>
              ) : null}
            </article>
          </Reveal>
        ))}
      </div>

      {detailPhoto?.title &&
      detailPhoto.description &&
      detailPhoto.details ? (
        <div
          ref={detailDialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="realization-detail-title"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/80 p-4 backdrop-blur-sm"
          onClick={closeDetails}
        >
          <div
            className="relative max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative aspect-[16/9] overflow-hidden bg-ink/5">
              <Image
                src={detailPhoto.src}
                alt={detailPhoto.alt}
                fill
                sizes="(min-width: 768px) 672px, 100vw"
                className="object-cover"
              />
              <button
                ref={detailCloseButtonRef}
                type="button"
                onClick={closeDetails}
                aria-label="Fermer le détail"
                className="absolute right-4 top-4 inline-flex size-11 items-center justify-center rounded-full bg-ink/75 text-white backdrop-blur transition-colors hover:bg-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
              >
                <Icon name="x" className="size-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand">
                Réalisation toiture
              </p>
              <h2
                id="realization-detail-title"
                className="mt-2 font-display text-2xl font-semibold text-ink"
              >
                {detailPhoto.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink/65">
                {detailPhoto.description}
              </p>
              <div className="mt-6 rounded-2xl bg-cream p-5">
                <h3 className="font-display text-sm font-semibold text-ink">
                  Détail de l&apos;intervention
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">
                  {detailPhoto.details}
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : null}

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
              <span aria-live="polite">Photo {activePhotoNumber} sur {photoCount}</span>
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
              {showCaptions && activePhoto.title && activePhoto.description ? (
                <figcaption className="mt-4 max-w-2xl px-2 text-center">
                  <span className="block font-display text-lg font-semibold text-white">
                    {activePhoto.title}
                  </span>
                  <span className="mt-1 block text-sm text-white/65">
                    {activePhoto.description}
                  </span>
                </figcaption>
              ) : null}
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
