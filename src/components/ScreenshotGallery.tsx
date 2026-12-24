"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ImageIcon,
  Maximize2,
  X,
} from "lucide-react";
import type { ResolvedProjectScreenshot } from "@/data/projects";

interface ScreenshotGalleryProps {
  projectName: string;
  screenshots: ResolvedProjectScreenshot[];
}

function getFileName(path: string): string {
  const parts = path.split("/");
  return parts[parts.length - 1] || "print.png";
}

function ScreenshotFrame({
  shot,
  projectName,
  large = false,
}: {
  shot: ResolvedProjectScreenshot;
  projectName: string;
  large?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const showImage = shot.exists && !failed;
  const fileName = getFileName(shot.src);

  if (showImage) {
    return (
      <img
        src={shot.src}
        alt={shot.alt}
        onError={() => setFailed(true)}
        className={`h-full w-full ${large ? "object-contain bg-bg" : "object-cover object-top"}`}
      />
    );
  }

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-surface-muted/50 px-6 text-center text-fg-muted">
      <div
        className={`flex items-center justify-center rounded-xl border border-dashed border-border-strong bg-surface/60 ${
          large ? "h-16 w-16" : "h-11 w-11"
        }`}
      >
        <ImageIcon
          className={large ? "h-7 w-7 opacity-75" : "h-5 w-5 opacity-75"}
          aria-hidden="true"
        />
      </div>
      <div className="space-y-1">
        <p
          className={`font-mono font-medium text-fg-secondary ${
            large ? "text-sm" : "text-xs"
          }`}
        >
          {fileName}
        </p>
        <p
          className={`max-w-xs text-fg-muted ${
            large ? "text-xs" : "text-[11px]"
          }`}
        >
          {large
            ? `Adicione o arquivo em public${shot.src} para exibir o print real de ${projectName}.`
            : `public${shot.src}`}
        </p>
      </div>
    </div>
  );
}

export function ScreenshotGallery({
  projectName,
  screenshots,
}: ScreenshotGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const total = screenshots.length;

  const close = useCallback(() => setActiveIndex(null), []);

  const prev = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? null : (current - 1 + total) % total
    );
  }, [total]);

  const next = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? null : (current + 1) % total
    );
  }, [total]);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") prev();
      if (event.key === "ArrowRight") next();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, close, prev, next]);

  const activeShot = activeIndex !== null ? screenshots[activeIndex] : null;

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {screenshots.map((shot, index) => (
          <button
            key={shot.src}
            type="button"
            onClick={() => setActiveIndex(index)}
            className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-border bg-surface text-left transition-all duration-200 hover:border-border-strong"
            aria-label={`Ampliar imagem: ${shot.alt}`}
          >
            <div className="relative aspect-video w-full overflow-hidden border-b border-dashed border-border bg-surface-muted/40">
              <ScreenshotFrame shot={shot} projectName={projectName} />
              <div className="pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-black/25 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 bg-black/60 text-white backdrop-blur-sm">
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </div>
            <div className="flex flex-1 flex-col justify-between gap-2 p-4">
              <p className="text-xs leading-relaxed text-fg-secondary">
                {shot.caption}
              </p>
              <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
                Print {String(index + 1).padStart(2, "0")} · Clique para ampliar
              </span>
            </div>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {activeShot && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-label={`Visualização ampliada: ${activeShot.alt}`}
            onClick={close}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="rounded-md bg-surface-muted px-2 py-0.5 font-mono text-[11px] text-fg-secondary">
                    {activeIndex + 1} / {total}
                  </span>
                  <p className="truncate text-sm font-medium text-fg">
                    {activeShot.alt}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Fechar visualização"
                  className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border bg-bg text-fg-secondary transition-colors hover:border-border-strong hover:text-fg"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="relative aspect-video w-full overflow-hidden border-b border-border bg-bg">
                <ScreenshotFrame
                  shot={activeShot}
                  projectName={projectName}
                  large
                />

                {total > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={prev}
                      aria-label="Print anterior"
                      className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-border bg-surface/90 text-fg shadow-md backdrop-blur-sm transition-colors hover:border-border-strong hover:bg-surface"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={next}
                      aria-label="Próximo print"
                      className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-border bg-surface/90 text-fg shadow-md backdrop-blur-sm transition-colors hover:border-border-strong hover:bg-surface"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-fg-secondary">{activeShot.caption}</p>
                <span className="shrink-0 font-mono text-[11px] text-fg-muted">
                  Use ← → para navegar · Esc para fechar
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
