import type { PortfolioPhoto } from "@/lib/portfolio-images";

export function ServicePhoto({
  photo,
  className,
  decorative = false,
  loading = "lazy",
  zoom = false,
}: {
  photo: PortfolioPhoto;
  className: string;
  decorative?: boolean;
  loading?: "eager" | "lazy";
  zoom?: boolean;
}) {
  const image = (
    <img
      src={photo.src}
      alt={decorative ? "" : photo.alt}
      aria-hidden={decorative ? true : undefined}
      loading={loading}
      fetchPriority={loading === "eager" ? "low" : "auto"}
      decoding="async"
      className={zoom ? "h-full w-full scale-[1.15] object-cover" : `object-cover ${className}`}
      style={{ objectPosition: photo.position ?? "center" }}
    />
  );

  if (zoom) {
    return <div className={`relative overflow-hidden ${className}`}>{image}</div>;
  }

  return image;
}
