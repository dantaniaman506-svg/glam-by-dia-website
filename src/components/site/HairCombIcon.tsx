import { FadeImage } from "@/components/site/FadeImage";

export function HairCombIcon({ className }: { className: string }) {
  return (
    <FadeImage
      src="/images/hair-comb-icon.webp"
      alt=""
      aria-hidden="true"
      data-icon="hair-comb"
      className={className}
      loading="eager"
      fetchPriority="low"
      decoding="async"
      draggable="false"
    />
  );
}
