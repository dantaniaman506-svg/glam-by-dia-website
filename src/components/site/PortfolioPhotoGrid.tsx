import type { PortfolioPhoto } from "@/lib/portfolio-images";
import { FadeImage } from "@/components/site/FadeImage";

export function PortfolioPhotoGrid({
  photos,
  className,
  photoClassName = "",
  label,
  loading = "lazy",
}: {
  photos: readonly PortfolioPhoto[];
  className: string;
  photoClassName?: string;
  label: string;
  loading?: "eager" | "lazy";
}) {
  return (
    <div role="region" aria-label={label} className={className}>
      {photos.map((photo) => (
        <figure
          key={photo.src}
          className={`overflow-hidden rounded-2xl bg-white ring-1 ring-white/70 ${photoClassName}`}
        >
          <FadeImage
            src={photo.src}
            alt={photo.alt}
            loading={loading}
            decoding="async"
            className="h-full w-full object-cover"
            style={{ objectPosition: photo.position ?? "center" }}
          />
        </figure>
      ))}
    </div>
  );
}
