"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";
import { realizations } from "@/lib/realizations";

const navButtonClass =
  "absolute top-1/2 z-10 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-ink/60 text-white/85 backdrop-blur transition-colors hover:border-brand hover:bg-brand hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:size-12";

export function GalleryGrid() {
  const [openProjectIndex, setOpenProjectIndex] = useState<number | null>(null);
  const [openPhotoIndex, setOpenPhotoIndex] = useState(0);
  const isOpen = openProjectIndex !== null;
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const closeLightbox = useCallback(() => setOpenProjectIndex(null), []);
  const showPrev = useCallback(() => {
    if (openProjectIndex === null) return;
    const photoCount = realizations[openProjectIndex].images.length;
    setOpenPhotoIndex((current) => (current - 1 + photoCount) % photoCount);
  }, [openProjectIndex]);
  const showNext = useCallback(() => {
    if (openProjectIndex === null) return;
    const photoCount = realizations[openProjectIndex].images.length;
    setOpenPhotoIndex((current) => (current + 1) % photoCount);
  }, [openProjectIndex]);

  useEffect(() => {
    if (!isOpen) return;

    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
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
  }, [isOpen, closeLightbox, showPrev, showNext]);

  const activeProject =
    openProjectIndex === null ? null : realizations[openProjectIndex];
  const activePhoto = activeProject?.images[openPhotoIndex] ?? null;

  return (
    <>
      <div className="mt-12 flex flex-wrap justify-center gap-5">
        {realizations.map((project, index) => {
          const cover = project.images[0];
          const photoCount = project.images.length;
          const photoLabel = photoCount === 1 ? "photo" : "photos";
          const fillsIncompleteLastRow =
            realizations.length % 3 === 2 &&
            index >= realizations.length - 2;

          return (
            <Reveal
              key={project.slug}
              className={`w-full sm:w-[calc((100%_-_1.25rem)_/_2)] ${
                fillsIncompleteLastRow
                  ? "lg:w-[calc((100%_-_1.25rem)_/_2)]"
                  : "lg:w-[calc((100%_-_2.5rem)_/_3)]"
              }`}
              delay={(index % 3) * 60}
            >
              <button
                type="button"
                onClick={(event) => {
                  triggerRef.current = event.currentTarget;
                  setOpenPhotoIndex(0);
                  setOpenProjectIndex(index);
                }}
                aria-label={`Ouvrir ${project.title}, ${photoCount} ${photoLabel}`}
                aria-haspopup="dialog"
                className="group block w-full overflow-hidden rounded-3xl border border-ink/10 bg-white text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
              >
                <span className="relative block aspect-[4/3] overflow-hidden bg-ink/5">
                  <Image
                    src={cover.src}
                    alt={cover.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute right-4 top-4 rounded-full bg-ink/75 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur">
                    {photoCount} {photoLabel}
                  </span>
                </span>
                <span className="block p-5">
                  <span className="block font-display text-lg font-semibold text-ink">
                    {project.title}
                  </span>
                  <span className="mt-1 block min-h-10 text-sm leading-relaxed text-ink/60">
                    {project.description}
                  </span>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand">
                    Découvrir la galerie
                    <Icon
                      name="arrowRight"
                      className="size-4 transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </span>
              </button>
            </Reveal>
          );
        })}
      </div>

      {isOpen && activeProject && activePhoto ? (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`Galerie : ${activeProject.title}`}
          className="lightbox-overlay fixed inset-0 z-[100] flex flex-col bg-ink/95 backdrop-blur-sm"
          onClick={closeLightbox}
        >
          <div
            className="flex items-center justify-between px-5 py-4 sm:px-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="text-xs font-medium uppercase tracking-[0.2em] text-white/60">
              <p>{activeProject.title}</p>
              <span aria-live="polite">
                {openPhotoIndex + 1} / {activeProject.images.length}{" "}
                {activeProject.images.length === 1 ? "photo" : "photos"}
              </span>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeLightbox}
              aria-label="Fermer l'aperçu"
              className="inline-flex size-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/85 backdrop-blur transition-colors hover:border-brand hover:bg-brand hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              <Icon name="x" className="size-5" />
            </button>
          </div>

          <div
            className="relative flex flex-1 items-center justify-center px-3 pb-6 sm:px-20"
            onClick={closeLightbox}
          >
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                showPrev();
              }}
              aria-label={`Photo précédente — ${activeProject.title}`}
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
              <figcaption className="mt-4 max-w-2xl px-2 text-center">
                <span className="block font-display text-lg font-semibold text-white">
                  {activeProject.title}
                </span>
                <span className="mt-1 block text-sm text-white/55">
                  {activePhoto.alt}
                </span>
              </figcaption>
            </figure>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                showNext();
              }}
              aria-label={`Photo suivante — ${activeProject.title}`}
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
