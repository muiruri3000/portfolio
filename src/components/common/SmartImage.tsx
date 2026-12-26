import * as React from "react";
import { IMAGE_MANIFEST } from "@/data/image-manifest";

export interface SmartImageProps
  extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, "src"> {
  src?: string;
  priority?: boolean;
}

/**
 * Lightweight, zero-JS-runtime responsive image helper:
 * - Serves pre-compressed WebP siblings & responsive srcSet (<picture>) when available
 * - Injects intrinsic width & height attributes automatically (0.000 CLS)
 * - Uses async decoding + lazy loading by default, or eager + high fetchPriority when `priority` is true
 * - Consumes zero sharp/Node native image-resizing RAM inside constrained k3s pods
 */
export function SmartImage({
  src,
  alt = "",
  width,
  height,
  sizes,
  loading,
  decoding = "async",
  fetchPriority,
  priority = false,
  ...rest
}: SmartImageProps) {
  if (!src) return null;

  const meta = IMAGE_MANIFEST[src];
  const resolvedWidth = width ?? meta?.width;
  const resolvedHeight = height ?? meta?.height;
  const resolvedLoading = priority ? "eager" : (loading ?? "lazy");
  const resolvedFetchPriority = priority ? "high" : fetchPriority;

  const imgElement = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      width={resolvedWidth}
      height={resolvedHeight}
      sizes={sizes}
      loading={resolvedLoading}
      decoding={decoding}
      fetchPriority={resolvedFetchPriority}
      {...rest}
    />
  );

  if (meta?.webp) {
    const webpSource =
      sizes && meta.webpSrcSet ? meta.webpSrcSet : meta.webp;
    return (
      <picture className="contents">
        <source srcSet={webpSource} sizes={sizes} type="image/webp" />
        {imgElement}
      </picture>
    );
  }

  return imgElement;
}
