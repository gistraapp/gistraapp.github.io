import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { motion } from "framer-motion";

type ScreenshotItem = {
  title: string;
  description: string;
  lightSrc: string;
  darkSrc: string;
};

type Props = {
  items: ScreenshotItem[];
  autoPlayMs?: number;
  mode?: "showcase" | "simple";
};

export function ScreenshotCarousel({
  items,
  autoPlayMs = 5000,
  mode = "showcase",
}: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFullscreenOpen, setIsFullscreenOpen] = useState(false);
  const total = items.length;

  const activeItem = useMemo(() => items[activeIndex], [items, activeIndex]);

  const goToIndex = (index: number, explicitDirection?: number) => {
    if (total <= 1) return;
    const normalized = (index + total) % total;
    if (normalized === activeIndex) return;
    setActiveIndex(normalized);
  };

  useEffect(() => {
    if (total <= 1) return;

    const timer = window.setInterval(() => {
      goToIndex(activeIndex + 1, 1);
    }, autoPlayMs);

    return () => window.clearInterval(timer);
  }, [total, autoPlayMs, activeIndex]);

  useEffect(() => {
    if (!isFullscreenOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsFullscreenOpen(false);
      if (event.key === "ArrowRight") goToIndex(activeIndex + 1, 1);
      if (event.key === "ArrowLeft") goToIndex(activeIndex - 1, -1);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isFullscreenOpen, total, activeIndex]);

  if (!items.length) return null;

  const next = () => goToIndex(activeIndex + 1, 1);
  const prev = () => goToIndex(activeIndex - 1, -1);
  const leftIndex = (activeIndex - 1 + total) % total;
  const rightIndex = (activeIndex + 1) % total;

  const renderThemedImage = (
    item: ScreenshotItem,
    className: string,
    altSuffix: string,
  ) => (
    <>
      <img
        src={item.lightSrc}
        alt={`${item.title} ${altSuffix} light mode`}
        className={`block dark:hidden ${className}`}
      />
      <img
        src={item.darkSrc}
        alt={`${item.title} ${altSuffix} dark mode`}
        className={`hidden dark:block ${className}`}
      />
    </>
  );

  if (mode === "simple") {
    return (
      <div className="relative mx-auto w-full max-w-2xl">
        <button
          type="button"
          onClick={() => setIsFullscreenOpen(true)}
          className="mx-auto block w-full max-w-[342px]"
          aria-label="Open fullscreen gallery"
        >
          <div className="mx-auto aspect-[9/19] w-full">
            {renderThemedImage(
              activeItem,
              "h-full w-full object-contain rounded-[2rem] shadow-2xl",
              "active",
            )}
          </div>
        </button>

        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={prev}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-muted text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
            aria-label="Previous screenshot"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-2">
            {items.map((item, index) => (
              <button
                key={`${item.title}-dot-${index}`}
                type="button"
                onClick={() => goToIndex(index)}
                className={`h-2.5 rounded-full transition-all ${
                  index === activeIndex
                    ? "w-7 bg-teal-400"
                    : "w-2.5 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-muted text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
            aria-label="Next screenshot"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {isFullscreenOpen && (
          <div className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
            <button
              type="button"
              className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              onClick={() => setIsFullscreenOpen(false)}
              aria-label="Close fullscreen gallery"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={prev}
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              aria-label="Previous screenshot"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="w-full max-w-5xl">
              {renderThemedImage(
                activeItem,
                "max-h-[74vh] w-auto max-w-full mx-auto rounded-[1.75rem] shadow-2xl",
                "fullscreen",
              )}
            </div>

            <button
              type="button"
              onClick={next}
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              aria-label="Next screenshot"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-full max-w-3xl px-4">
              <div className="flex items-center justify-center gap-2 overflow-x-auto rounded-xl bg-white/10 p-2">
                {items.map((item, index) => (
                  <button
                    key={`${item.title}-fullscreen-thumb-${index}`}
                    type="button"
                    onClick={() => goToIndex(index)}
                    className={`relative h-14 w-10 shrink-0 overflow-hidden rounded-md border transition-all ${
                      index === activeIndex
                        ? "border-teal-300 ring-2 ring-teal-300/70"
                        : "border-white/20 opacity-80 hover:opacity-100"
                    }`}
                    aria-label={`Open fullscreen slide ${index + 1}`}
                  >
                    <img
                      src={item.lightSrc}
                      alt=""
                      className="block dark:hidden h-full w-full object-cover"
                    />
                    <img
                      src={item.darkSrc}
                      alt=""
                      className="hidden dark:block h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative mx-auto w-full max-w-4xl">
      <div className="hidden sm:grid grid-cols-3 items-end gap-6 md:gap-8">
        <motion.button
          key={`left-${leftIndex}`}
          type="button"
          onClick={prev}
          className="text-center opacity-60 hover:opacity-80 transition-opacity"
          aria-label="Show previous screenshot"
          initial={{ opacity: 0.4, y: 10, scale: 0.9 }}
          animate={{ opacity: 0.58, y: 0, scale: 0.88 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          style={{ perspective: "1000px" }}
        >
          <div
            className="mx-auto aspect-[9/19] w-full max-w-[210px]"
            style={{ transform: "rotateY(8deg)" }}
          >
            {renderThemedImage(
              items[leftIndex],
              "h-full w-full object-contain rounded-[1.5rem] shadow-lg blur-[0.6px]",
              "preview",
            )}
          </div>
          <div className="mt-4">
            <h4 className="text-xs font-semibold text-foreground/70">{items[leftIndex].title}</h4>
          </div>
        </motion.button>

        <motion.button
          key={`active-${activeIndex}`}
          type="button"
          onClick={() => setIsFullscreenOpen(true)}
          className="text-center"
          aria-label="Open fullscreen gallery"
          initial={{ opacity: 0.7, y: 8, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mx-auto aspect-[9/19] w-full max-w-[320px]">
            {renderThemedImage(
              activeItem,
              "h-full w-full object-contain rounded-[2rem] shadow-2xl",
              "active",
            )}
          </div>
          <div className="mt-5">
            <h3 className="text-3 font-semibold">{activeItem.title}</h3>
            <p className="text-sm text-muted-foreground">{activeItem.description}</p>
          </div>
        </motion.button>

        <motion.button
          key={`right-${rightIndex}`}
          type="button"
          onClick={next}
          className="text-center opacity-60 hover:opacity-80 transition-opacity"
          aria-label="Show next screenshot"
          initial={{ opacity: 0.4, y: 10, scale: 0.9 }}
          animate={{ opacity: 0.58, y: 0, scale: 0.88 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          style={{ perspective: "1000px" }}
        >
          <div
            className="mx-auto aspect-[9/19] w-full max-w-[210px]"
            style={{ transform: "rotateY(-8deg)" }}
          >
            {renderThemedImage(
              items[rightIndex],
              "h-full w-full object-contain rounded-[1.5rem] shadow-lg blur-[0.6px]",
              "preview",
            )}
          </div>
          <div className="mt-4">
            <h4 className="text-xs font-semibold text-foreground/70">{items[rightIndex].title}</h4>
          </div>
        </motion.button>
      </div>

      <div className="sm:hidden">
        <button
          type="button"
          onClick={() => setIsFullscreenOpen(true)}
          className="mx-auto block w-full max-w-[320px]"
          aria-label="Open fullscreen gallery"
        >
          <div className="mx-auto aspect-[9/19] w-full">
            {renderThemedImage(
              activeItem,
              "h-full w-full object-contain rounded-[2rem] shadow-2xl",
              "active",
            )}
          </div>
        </button>
        <div className="mt-5 text-center">
          <h3 className="text-lg font-semibold">{activeItem.title}</h3>
          <p className="text-sm text-muted-foreground">{activeItem.description}</p>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={prev}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-muted text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
          aria-label="Previous screenshot"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2">
          {items.map((item, index) => (
            <button
              key={`${item.title}-dot-${index}`}
              type="button"
              onClick={() => goToIndex(index)}
              className={`h-2.5 rounded-full transition-all ${
                index === activeIndex
                  ? "w-7 bg-teal-400"
                  : "w-2.5 bg-muted-foreground/30 hover:bg-muted-foreground/50"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={next}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-muted text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
          aria-label="Next screenshot"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {isFullscreenOpen && (
        <div className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <button
            type="button"
            className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
            onClick={() => setIsFullscreenOpen(false)}
            aria-label="Close fullscreen gallery"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={prev}
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
            aria-label="Previous screenshot"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="w-full max-w-5xl">
            {renderThemedImage(
              activeItem,
              "max-h-[74vh] w-auto max-w-full mx-auto rounded-[1.75rem] shadow-2xl",
              "fullscreen",
            )}
          </div>

          <button
            type="button"
            onClick={next}
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
            aria-label="Next screenshot"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-full max-w-3xl px-4">
            <div className="flex items-center justify-center gap-2 overflow-x-auto rounded-xl bg-white/10 p-2">
              {items.map((item, index) => (
                <button
                  key={`${item.title}-fullscreen-thumb-${index}`}
                  type="button"
                  onClick={() => goToIndex(index)}
                  className={`relative h-14 w-10 shrink-0 overflow-hidden rounded-md border transition-all ${
                    index === activeIndex
                      ? "border-teal-300 ring-2 ring-teal-300/70"
                      : "border-white/20 opacity-80 hover:opacity-100"
                  }`}
                  aria-label={`Open fullscreen slide ${index + 1}`}
                >
                  <img
                    src={item.lightSrc}
                    alt=""
                    className="block dark:hidden h-full w-full object-cover"
                  />
                  <img
                    src={item.darkSrc}
                    alt=""
                    className="hidden dark:block h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
