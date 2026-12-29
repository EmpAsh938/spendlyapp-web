"use client";

import Image from "next/image";
import { useState } from "react";
import { brandAssets } from "@/config/assets";

export function ScreenshotPlaceholder({
  caption,
  className = "",
}: {
  caption?: string;
  className?: string;
}) {
  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center gap-2.5 bg-gradient-to-b from-brand-soft to-surface p-4 text-center ${className}`}
    >
      <Image
        src={brandAssets.appIcon}
        alt=""
        width={40}
        height={40}
        className="h-10 w-10 rounded-xl"
        aria-hidden
      />
      <p className="text-sm font-semibold text-foreground">{caption ?? "Spendly"}</p>
      <p className="text-xs text-muted">Screenshot coming soon</p>
    </div>
  );
}

export function ScreenshotImage({
  src,
  alt,
  caption,
  sizes,
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  caption?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <ScreenshotPlaceholder caption={caption} />;
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes ?? "(max-width: 768px) 80vw, 300px"}
      priority={priority}
      className={`object-cover ${className}`}
      onError={() => setFailed(true)}
    />
  );
}
