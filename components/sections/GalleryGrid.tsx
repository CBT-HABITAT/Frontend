"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const projects = [
  {
    src: "/images/gallery-1.jpg",
    alt: "Toiture en tuiles rénovée par CBT Habitat",
    label: "Couverture tuiles",
    wide: true,
  },
  {
    src: "/images/gallery-2.jpg",
    alt: "Toiture avant démoussage et traitement",
    label: "Démoussage",
    wide: false,
  },
  {
    src: "/images/gallery-3.jpg",
    alt: "Tuiles canal d'une toiture toulousaine",
    label: "Tuiles canal",
    wide: false,
  },
  {
    src: "/images/gallery-4.jpg",
    alt: "Réfection complète d'une toiture",
    label: "Réfection",
    wide: false,
  },
  {
    src: "/images/gallery-5.jpg",
    alt: "Fenêtre de toit intégrée à la couverture",
    label: "Fenêtre de toit",
    wide: false,
  },
  {
    src: "/images/gallery-6.jpg",
    alt: "Travaux de couverture et zinguerie",
    label: "Zinguerie",
    wide: true,
  },
  {
    src: "/images/gallery-7.jpg",
    alt: "Pose de voliges et liteaux avant couverture",
    label: "Charpente",
    wide: false,
  },
  {
    src: "/images/gallery-8.jpg",
    alt: "Toiture terminée après rénovation",
    label: "Toiture rénovée",
    wide: false,
  },
  {
    src: "/images/gallery-9.jpg",
    alt: "Couverture en ardoise sur un pavillon",
    label: "Couverture ardoise",
    wide: false,
  },
  {
    src: "/images/gallery-10.jpg",
    alt: "Chantier de couverture à Toulouse",
    label: "Chantier",
    wide: false,
  },
] as const;

const navButtonClass =
  "absolute top-1/2 z-10 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-ink/60 text-white/85 backdrop-blur transition-colors hover:border-brand hover:bg-brand hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:size-12";

export function GalleryGrid() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const isOpen = openIndex !== null;
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const closeLightbox = useCallback(() => setOpenIndex(null), []);
  const showPrev = useCallback(
    () =>
      setOpenIndex((current) =>
        current === null
          ? null
          : (current - 1 + projects.length) % projects.length,
      ),
    [],
  );
  const showNext = useCallback(
    () =>
      setOpenIndex((current) =>
        current === null ? null : (current + 1) % projects.length,
      ),
    [],
  );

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

  const activeProject = openIndex === null ? null : projects[openIndex];

  return (
    <>
      <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {projects.map((project, index) => (
          <RevealWrapper
            key={project.src}
            delay={(index % 4) * 60}
            wide={project.wide}
          >
            <button
              type="button"
              onClick={(event) => {
                triggerRef.current = event.currentTarget;
                setOpenIndex(index);
              }}
              aria-label={`Agrandir la photo : ${project.label}`}
              aria-haspopup="dialog"
              className={cn(
                "group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl bg-ink/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2",
                project.wide ? "aspect-[2/1]" : "aspect-square",
              )}
            >
              <Image
                src={project.src}
                alt={project.alt}
                fill
                sizes={
                  project.wide
                    ? "(min-width: 1024px) 50vw, 100vw"
                    : "(min-width: 1024px) 25vw, 50vw"
                }
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/5 to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between text-white">
                <span className="text-sm font-medium">{project.label}</span>
                <span className="inline-flex size-8 items-center justify-center rounded-full bg-white/15 opacity-0 backdrop-blur transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Icon name="search" className="size-4" />
                </span>
              </div>
            </button>
          </RevealWrapper>
        ))}
      </div>

      {isOpen && activeProject ? (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Aperçu des réalisations"
          className="lightbox-overlay fixed inset-0 z-[100] flex flex-col bg-ink/95 backdrop-blur-sm"
          onClick={closeLightbox}
        >
          <div
            className="flex items-center justify-between px-5 py-4 sm:px-8"
            onClick={(event) => event.stopPropagation()}
          >
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/60">
              <span aria-live="polite">
                {openIndex + 1} / {projects.length}
              </span>
            </p>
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
              aria-label="Photo précédente"
              className={cn(navButtonClass, "left-2 sm:left-6")}
            >
              <Icon name="arrowRight" className="size-5 rotate-180" />
            </button>

            <figure
              key={activeProject.src}
              className="lightbox-figure flex max-h-full w-full max-w-5xl flex-col items-center"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="relative mx-auto aspect-[4/3] max-h-[62vh] w-full max-w-4xl sm:max-h-[70vh]">
                <Image
                  src={activeProject.src}
                  alt={activeProject.alt}
                  fill
                  sizes="(min-width: 1280px) 1024px, 100vw"
                  loading="eager"
                  className="object-contain drop-shadow-2xl"
                />
              </div>
              <figcaption className="mt-4 max-w-2xl px-2 text-center">
                <span className="block font-display text-lg font-semibold text-white">
                  {activeProject.label}
                </span>
                <span className="mt-1 block text-sm text-white/55">
                  {activeProject.alt}
                </span>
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

function RevealWrapper({
  children,
  wide,
  delay,
}: {
  children: ReactNode;
  wide: boolean;
  delay: number;
}) {
  return (
    <Reveal delay={delay} className={cn(wide && "col-span-2")}>
      {children}
    </Reveal>
  );
}
