"use client";

import { ArrowLeft, ArrowRight, Expand, Shrink } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ProjectMediaCarouselProps = {
  images: string[];
  projectTitle: string;
  sectionLabel: string;
  fit?: "cover" | "contain";
  className?: string;
};

export default function ProjectMediaCarousel({
  images,
  projectTitle,
  sectionLabel,
  fit = "cover",
  className,
}: ProjectMediaCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (!zoomed) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setZoomed(false);
      }

      if (event.key === "ArrowRight") {
        setActiveIndex((current) => (current + 1) % images.length);
      }

      if (event.key === "ArrowLeft") {
        setActiveIndex(
          (current) => (current - 1 + images.length) % images.length,
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [images.length, zoomed]);

  useEffect(() => {
    if (!zoomed) {
      return;
    }

    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    return () => {
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.body.style.overflow = previousBodyOverflow;
    };
  }, [zoomed]);

  if (images.length === 0) {
    return null;
  }

  const activeImage = images[activeIndex];
  const goToPrevious = () => {
    setActiveIndex((current) => (current - 1 + images.length) % images.length);
  };
  const goToNext = () => {
    setActiveIndex((current) => (current + 1) % images.length);
  };

  return (
    <>
      <div
        className={cn(
          "mx-auto rounded-lg border border-white/10 bg-white/[0.03] p-4 md:p-5",
          className,
        )}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-xs uppercase tracking-[0.18em] text-white/45">
            {sectionLabel} {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(images.length).padStart(2, "0")}
          </div>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="icon-sm"
              className="border-white/15 bg-transparent text-background"
              onClick={goToPrevious}
              aria-label={`Previous ${sectionLabel.toLowerCase()} image`}
            >
              <ArrowLeft className="size-4" />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon-sm"
              className="border-white/15 bg-transparent text-background"
              onClick={() => setZoomed((current) => !current)}
              aria-label={zoomed ? "Close zoomed image" : "Zoom image"}
            >
              {zoomed ? (
                <Shrink className="size-4" />
              ) : (
                <Expand className="size-4" />
              )}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon-sm"
              className="border-white/15 bg-transparent text-background"
              onClick={goToNext}
              aria-label={`Next ${sectionLabel.toLowerCase()} image`}
            >
              <ArrowRight className="size-4" />
            </Button>
          </div>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_220px] lg:items-stretch">
          <button
            type="button"
            className="group relative block w-full overflow-hidden rounded-lg border border-white/10 bg-black/30 text-left"
            onClick={() => setZoomed(true)}
            aria-label={`Zoom ${sectionLabel.toLowerCase()} image ${activeIndex + 1}`}
          >
            <div className="relative h-[clamp(18rem,42vh,31rem)] w-full">
              <Image
                src={activeImage}
                alt={`${projectTitle} ${sectionLabel.toLowerCase()} image ${activeIndex + 1}`}
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                className={cn(
                  "transition-transform duration-500 group-hover:scale-[1.02]",
                  fit === "contain"
                    ? "object-contain p-4 md:p-6"
                    : "object-cover",
                )}
              />
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-linear-to-t from-black/80 via-black/20 to-transparent px-4 py-4 text-xs uppercase tracking-[0.16em] text-white/70">
              <span>Click image to enlarge</span>
              <span>{sectionLabel}</span>
            </div>
          </button>

          {images.length > 1 ? (
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-1 lg:grid-rows-none">
              {images.map((image, index) => {
                const isActive = index === activeIndex;

                return (
                  <button
                    type="button"
                    key={image}
                    onClick={() => setActiveIndex(index)}
                    className={cn(
                      "relative overflow-hidden rounded-md border bg-black/20 transition-all",
                      isActive
                        ? "border-primary shadow-[0_0_0_1px_rgba(201,123,56,0.4)]"
                        : "border-white/10 opacity-70 hover:opacity-100",
                    )}
                    aria-label={`View ${sectionLabel.toLowerCase()} image ${index + 1}`}
                    aria-pressed={isActive}
                  >
                    <div className="relative aspect-[4/3] w-full lg:aspect-[5/4]">
                      <Image
                        src={image}
                        alt={`${projectTitle} ${sectionLabel.toLowerCase()} thumbnail ${index + 1}`}
                        fill
                        sizes="(min-width: 1024px) 18vw, 30vw"
                        className={cn(
                          fit === "contain"
                            ? "object-contain p-2"
                            : "object-cover",
                        )}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>
      </div>

      {zoomed ? (
        <div className="fixed inset-0 z-50 bg-black/95 px-4 py-6 md:px-10 md:py-10">
          <div className="mx-auto flex h-full max-w-7xl flex-col gap-4">
            <div className="flex items-center justify-between gap-3">
              <div className="text-xs uppercase tracking-[0.2em] text-white/55">
                {projectTitle} | {sectionLabel} {activeIndex + 1} of{" "}
                {images.length}
              </div>
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="icon-sm"
                  className="border-white/15 bg-transparent text-background"
                  onClick={(event) => {
                    event.stopPropagation();
                    goToPrevious();
                  }}
                  aria-label={`Previous ${sectionLabel.toLowerCase()} image`}
                >
                  <ArrowLeft className="size-4" />
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="icon-sm"
                  className="border-white/15 bg-transparent text-background"
                  onClick={(event) => {
                    event.stopPropagation();
                    setZoomed(false);
                  }}
                  aria-label="Close zoomed image"
                >
                  <Shrink className="size-4" />
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="icon-sm"
                  className="border-white/15 bg-transparent text-background"
                  onClick={(event) => {
                    event.stopPropagation();
                    goToNext();
                  }}
                  aria-label={`Next ${sectionLabel.toLowerCase()} image`}
                >
                  <ArrowRight className="size-4" />
                </Button>
              </div>
            </div>

            <button
              type="button"
              className="relative block flex-1 overflow-hidden rounded-lg border border-white/10 bg-black/40"
              onClick={() => setZoomed(false)}
              aria-label="Close zoomed image"
            >
              <Image
                src={activeImage}
                alt={`${projectTitle} ${sectionLabel.toLowerCase()} image ${activeIndex + 1}`}
                fill
                sizes="100vw"
                className={cn(
                  fit === "contain"
                    ? "object-contain p-4 md:p-8"
                    : "object-contain",
                )}
              />
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
