import type { PortfolioPhoto } from "@/lib/portfolio-images";

export function ServicePhoto({
  photo,
  className,
  decorative = false,
  loading = "lazy",
  zoom = false,
  zoomScale = 1.4,
  cropBottom = false,
}: {
  photo: PortfolioPhoto;
  className: string;
  decorative?: boolean;
  loading?: "eager" | "lazy";
  zoom?: boolean;
  zoomScale?: number;
  cropBottom?: boolean;
}) {
  const image = (
    <img
      src={photo.src}
      alt={decorative ? "" : photo.alt}
      aria-hidden={decorative ? true : undefined}
      loading={loading}
      fetchPriority={loading === "eager" ? "low" : "auto"}
      decoding="async"
      className={
        zoom || cropBottom ? "h-full w-full object-cover" : `object-cover ${className}`
      }
      style={{
        objectPosition: photo.position ?? "center",
        ...(zoom
          ? { transform: `scale(${zoomScale})`, transformOrigin: "50% 40%" }
          : cropBottom
            ? { transform: "scaleY(1.02)", transformOrigin: "50% 0%" }
            : {}),
      }}
    />
  );

  if (zoom || cropBottom) {
    return <div className={`relative overflow-hidden ${className}`}>{image}</div>;
  }

  return image;
}
