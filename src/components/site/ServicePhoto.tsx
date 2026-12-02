import type { PortfolioPhoto } from "@/lib/portfolio-images";

export function ServicePhoto({
  photo,
  className,
  decorative = false,
  loading = "lazy",
}: {
  photo: PortfolioPhoto;
  className: string;
  decorative?: boolean;
  loading?: "eager" | "lazy";
}) {
  return (
    <img
      src={photo.src}
      alt={decorative ? "" : photo.alt}
      aria-hidden={decorative ? true : undefined}
      loading={loading}
      fetchPriority={loading === "eager" ? "low" : "auto"}
      decoding="async"
      className={`object-cover ${className}`}
      style={{ objectPosition: photo.position ?? "center" }}
    />
  );
}
