"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";
import { Heart } from "lucide-react";

interface ResilientImageProps {
  src: StaticImageData;
  alt: string;
  fill?: boolean;
  priority?: boolean;
  sizes?: string;
  className?: string;
}

export default function ResilientImage({
  src,
  alt,
  fill = false,
  priority = false,
  sizes,
  className = "",
}: ResilientImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const hasError = failedSrc === src.src;

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-burgundy/40 via-charcoal to-midnight text-primary/70 p-6 text-center ${
          fill ? "absolute inset-0 w-full h-full" : "w-full h-full"
        }`}
      >
        <Heart className="w-6 h-6 mb-2 text-primary" aria-hidden="true" />
        <span className="font-headline text-xl tracking-widest text-primary">
          M &amp; D
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      priority={priority}
      sizes={sizes}
      onError={() => setFailedSrc(src.src)}
      className={className}
    />
  );
}
