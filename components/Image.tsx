"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

type ImgProps = {
  alt: string;
  className?: string;
  src: string;
  width?: number;
  height?: number;
  priority?: boolean;
  sizes?: string;
};

export default function Img({
  alt,
  className,
  src,
  width = 1200,
  height = 560,
  priority = false,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 1200px"
}: ImgProps) {
  const [imageError, setImageError] = useState(false);

  // Reset error state when src changes
  useEffect(() => {
    setImageError(false);
  }, [src]);

  const cacheBuster = useMemo(() => Date.now(), []);

  const imageSrc = useMemo(() => {
    if (!src) return "/image-fallback.svg";

    if (src.startsWith("http")) {
      const separator = src.includes("?") ? "&" : "?";
      return `${src}${separator}v=${cacheBuster}`;
    }

    return src;
  }, [src, cacheBuster]);

  if (imageError) {
    return (
      <> </>
    );
  }

  const finalSrc = imageError ? "" : imageSrc;

  return (
    <Image
      title={alt}
      src={finalSrc}
      alt={alt || "Image"}
      width={width}
      height={height}
      priority={priority}
      fetchPriority={priority ? "high" : "auto"}
      quality={85}
      sizes={sizes}
      loading={priority ? "eager" : "lazy"}
      className={className}
      onError={() => {
        if (!imageError) {
          setImageError(true);
        }
      }}
    />
  );
}