import { useEffect, useState } from "react";
import type { PortfolioPhoto } from "@/lib/portfolio-images";

export function HeroPhotoCarousel({
  photos,
  className,
  regionLabel = "Featured Glam by Dia client photos",
  controlsLabel = "Choose featured photo",
  photoLabelPrefix = "Show hero photo",
  variant = "hero",
}: {
  photos: readonly PortfolioPhoto[];
  className: string;
  regionLabel?: string;
  controlsLabel?: string;
  photoLabelPrefix?: string;
  variant?: "hero" | "card";
}) {
  const [activePhoto, setActivePhoto] = useState(0);
  const [readyPhotos, setReadyPhotos] = useState<Set<string>>(() => new Set());

  useEffect(() => {
    if (photos.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const interval = window.setInterval(() => {
      setActivePhoto((current) => (current + 1) % photos.length);
    }, 5600);

    return () => window.clearInterval(interval);
  }, [photos.length]);

  useEffect(() => {
    if (photos.length < 2) return;

    const nextPhoto = photos[(activePhoto + 1) % photos.length];
    if (!nextPhoto) return;

    const image = new window.Image();
    image.decoding = "async";
    image.fetchPriority = "low";
    image.onload = () => {
      setReadyPhotos((current) =>
        current.has(nextPhoto.src) ? current : new Set(current).add(nextPhoto.src),
      );
    };
    image.src = nextPhoto.src;

    return () => {
      image.onload = null;
    };
  }, [activePhoto, photos]);

  return (
    <div
      role="region"
      aria-label={regionLabel}
      className={`relative isolate overflow-hidden ${
        variant === "card"
          ? "rounded-[1.8rem] border border-white/80 bg-white/75 shadow-[0_16px_38px_-25px_rgba(120,58,82,0.45)]"
          : "rounded-[2rem] border border-white/70 bg-white shadow-[0_24px_60px_-30px_rgba(150,80,110,0.45)]"
      } ${className}`}
    >
      {photos.map((photo, index) => (
        <img
          key={photo.src}
          src={index === activePhoto || readyPhotos.has(photo.src) ? photo.src : undefined}
          alt={index === activePhoto ? photo.alt : ""}
          aria-hidden={index !== activePhoto}
          loading={index === 0 ? "eager" : "lazy"}
          fetchPriority={index === 0 ? "high" : "low"}
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 motion-reduce:transition-none ${
            index === activePhoto && readyPhotos.has(photo.src) ? "opacity-100" : "opacity-0"
          }`}
          style={{ objectPosition: photo.position ?? "center" }}
          onLoad={() =>
            setReadyPhotos((current) =>
              current.has(photo.src) ? current : new Set(current).add(photo.src),
            )
          }
        />
      ))}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent" />
      <div
        role="group"
        aria-label={controlsLabel}
        className="absolute inset-x-0 bottom-4 z-10 flex justify-center gap-2"
      >
        {photos.map((photo, index) => (
          <button
            key={photo.src}
            type="button"
            aria-label={`${photoLabelPrefix} ${index + 1}`}
            aria-pressed={activePhoto === index}
            onClick={() => setActivePhoto(index)}
            className={`h-2.5 w-2.5 rounded-full border border-white shadow-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary ${
              activePhoto === index ? "scale-110 bg-white" : "bg-white/55 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
