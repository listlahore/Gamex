"use client";

import { useState } from "react";

const CDN = "https://res.cloudinary.com/rgwaztmm/image/upload/";
const bounds = { main: "w_1380,h_1200", thumb: "w_220,h_180", related: "w_540,h_440" } as const;

// Remove empty margins for display only. Preserve original URLs for zoom,
// metadata and fallback, and leave externally hosted images untouched.
export function ProductImage({ src, alt, size }: {
  src: string;
  alt: string;
  size: keyof typeof bounds;
}) {
  const [failed, setFailed] = useState("");
  const optimized = src.startsWith(CDN + "v") && failed !== src
    ? CDN + "e_trim:1/c_limit," + bounds[size] + ",q_auto:best,f_webp/" + src.slice(CDN.length)
    : src;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={optimized}
      alt={alt}
      draggable={false}
      loading={size === "main" ? "eager" : "lazy"}
      fetchPriority={size === "main" ? "high" : "auto"}
      onError={optimized === src ? undefined : () => setFailed(src)}
    />
  );
}
