import { useEffect, useState } from "react";
import type { PortfolioPhoto } from "@/lib/portfolio-images";

export function HeroPhotoCarousel({
  photos,
  className,
}: {
  photos: readonly PortfolioPhoto[];
  className: string;
}) {
  const [activePhoto, setActivePhoto] = useState(0);

  useEffect(() => {
    if (photos.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const interval = window.setInterval(() => {
      setActivePhoto((current) => (current + 1) % photos.length);
    }, 5600);

    return () => window.clearInterval(interval);
  }, [photos.length]);

  return (
    <div
      role="region"
      aria-label="Featured Glam by Dia client photos"
      className={`relative isolate overflow-hidden rounded-[2rem] border border-white/70 bg-white shadow-[0_24px_60px_-30px_rgba(150,80,110,0.45)] ${className}`}
    >
      {photos.map((photo, index) => (
        <img
          key={photo.src}
          src={photo.src}
          alt={index === activePhoto ? photo.alt : ""}
          aria-hidden={index !== activePhoto}
          loading="eager"
          fetchPriority={index === 0 ? "high" : "auto"}
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 motion-reduce:transition-none ${
            index === activePhoto ? "opacity-100" : "opacity-0"
          }`}
          style={{ objectPosition: photo.position ?? "center" }}
        />
      ))}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent" />
      <div
        role="group"
        aria-label="Choose featured photo"
        className="absolute inset-x-0 bottom-4 z-10 flex justify-center gap-2"
      >
        {photos.map((photo, index) => (
          <button
            key={photo.src}
            type="button"
            aria-label={`Show hero photo ${index + 1}`}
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
