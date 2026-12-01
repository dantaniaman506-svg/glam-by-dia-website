import type { PortfolioPhoto } from "@/lib/portfolio-images";

export function ServicePhoto({
  photo,
  className,
  decorative = false,
}: {
  photo: PortfolioPhoto;
  className: string;
  decorative?: boolean;
}) {
  return (
    <img
      src={photo.src}
      alt={decorative ? "" : photo.alt}
      aria-hidden={decorative ? true : undefined}
      loading="lazy"
      decoding="async"
      className={`block h-auto w-full object-contain ${className}`}
      style={{ objectPosition: photo.position ?? "center" }}
    />
  );
}
