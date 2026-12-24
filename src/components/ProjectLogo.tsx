"use client";

import { useState } from "react";
import { ImageIcon } from "lucide-react";

interface ProjectLogoProps {
  src: string;
  alt: string;
  projectName: string;
  exists?: boolean;
  size?: "md" | "lg";
  className?: string;
}

function getFileName(path: string): string {
  const parts = path.split("/");
  return parts[parts.length - 1] || "logo.png";
}

export function ProjectLogo({
  src,
  alt,
  projectName,
  exists = false,
  size = "md",
  className = "",
}: ProjectLogoProps) {
  const [failed, setFailed] = useState(false);
  const showImage = exists && !failed;
  const fileName = getFileName(src);

  const dimensions =
    size === "lg"
      ? "h-24 w-24 rounded-2xl sm:h-28 sm:w-28"
      : "h-16 w-16 rounded-xl";

  if (showImage) {
    return (
      <div
        className={`relative flex shrink-0 items-center justify-center overflow-hidden border border-border bg-surface-muted p-2.5 ${dimensions} ${className}`}
      >
        <img
          src={src}
          alt={alt}
          onError={() => setFailed(true)}
          className="h-full w-full object-contain"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`Espaço reservado para logo de ${projectName} (${fileName})`}
      title={`Adicione a imagem em public${src}`}
      className={`relative flex shrink-0 flex-col items-center justify-center gap-1 border border-dashed border-border-strong bg-surface-muted/60 text-fg-muted transition-colors group-hover:border-accent/45 group-hover:text-fg-secondary ${dimensions} ${className}`}
    >
      <ImageIcon
        className={size === "lg" ? "h-6 w-6 opacity-75" : "h-4 w-4 opacity-75"}
        aria-hidden="true"
      />
      <span
        className={`font-mono leading-none tracking-tight ${
          size === "lg" ? "text-[11px]" : "text-[9px]"
        }`}
      >
        {fileName}
      </span>
    </div>
  );
}
