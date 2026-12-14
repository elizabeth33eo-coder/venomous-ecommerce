"use client";

import { useState } from "react";

const placeholder = "/images/product-placeholder.svg";

export default function ProductImage({
  src,
  alt,
  className,
}: {
  src?: string;
  alt: string;
  className?: string;
}) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const imageSrc = src?.trim() || placeholder;

  return (
    // Product photos and the local SVG fallback share the same rendering path.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={failedSrc === imageSrc ? placeholder : imageSrc}
      alt={alt}
      className={className}
      onError={imageSrc !== placeholder && failedSrc !== imageSrc
        ? () => setFailedSrc(imageSrc)
        : undefined}
    />
  );
}
