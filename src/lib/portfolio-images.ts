export type PortfolioPhoto = {
  src: string;
  alt: string;
  position?: string;
};

const photos = {
  longHalfUp: {
    src: "/images/portfolio/long-half-up.webp",
    alt: "Long, polished curls with a half-up hairstyle",
    position: "center 45%",
  },
  curlGlam: {
    src: "/images/portfolio/curl-glam-portrait.webp",
    alt: "Soft-glam portrait with long, glossy curls",
    position: "center 15%",
  },
  softGlamMature: {
    src: "/images/portfolio/soft-glam-mature.webp",
    alt: "Soft makeup portrait with silver-blonde hair",
    position: "center 34%",
  },
  bridalHeadpiece: {
    src: "/images/portfolio/bridal-headpiece.webp",
    alt: "Bridal makeup with a jeweled headpiece",
    position: "center 34%",
  },
  softGlamSmile: {
    src: "/images/portfolio/soft-glam-smile.webp",
    alt: "Smiling portrait with warm, natural-looking makeup",
    position: "center 34%",
  },
  longWavesProfile: {
    src: "/images/portfolio/long-waves-profile.webp",
    alt: "Long, softly waved dark hair in a side portrait",
    position: "center 35%",
  },
  classicSoftGlam: {
    src: "/images/portfolio/classic-soft-glam.webp",
    alt: "Classic soft-glam portrait with a sleek ponytail",
    position: "center 34%",
  },
  eveningGlam: {
    src: "/images/portfolio/evening-glam.webp",
    alt: "Evening makeup portrait in a dark outfit",
    position: "center 30%",
  },
  softCurlsPortrait: {
    src: "/images/portfolio/soft-curls-portrait.webp",
    alt: "Soft curls and makeup in a close-up portrait",
    position: "center 34%",
  },
  warmNeutralGlam: {
    src: "/images/portfolio/warm-neutral-glam.webp",
    alt: "Warm, neutral makeup in soft window light",
    position: "center 32%",
  },
  naturalGlamPortrait: {
    src: "/images/portfolio/natural-glam-portrait.webp",
    alt: "Natural-looking makeup with softly defined eyes",
    position: "center 30%",
  },
  goldenHourGlam: {
    src: "/images/portfolio/golden-hour-glam.webp",
    alt: "Golden-hour beauty portrait outdoors",
    position: "center 22%",
  },
  traditionalBridal: {
    src: "/images/portfolio/traditional-bridal-look.webp",
    alt: "Traditional bridal look with detailed wedding attire",
    position: "center 28%",
  },
  laceBridalSmile: {
    src: "/images/portfolio/lace-bridal-smile.webp",
    alt: "Smiling bridal portrait in a lace gown",
    position: "center 30%",
  },
  bridalSideProfile: {
    src: "/images/portfolio/bridal-side-profile.webp",
    alt: "Bridal side profile with an elegant updo",
    position: "center 32%",
  },
  classicGlam: {
    src: "/images/portfolio/classic-glam-portrait.webp",
    alt: "Classic makeup look with softly curled hair",
    position: "center 32%",
  },
  windowLight: {
    src: "/images/portfolio/window-light-glam.webp",
    alt: "Soft makeup portrait in natural window light",
    position: "center 32%",
  },
  warmLightCurls: {
    src: "/images/portfolio/warm-light-curls.webp",
    alt: "Defined curls and makeup in warm light",
    position: "center 30%",
  },
  lowBun: {
    src: "/images/portfolio/low-bun-detail.webp",
    alt: "Detailed low bridal bun viewed from behind",
    position: "center 36%",
  },
} satisfies Record<string, PortfolioPhoto>;

export const PORTFOLIO_PHOTOS = {
  hero: [photos.curlGlam, photos.goldenHourGlam],
  homeGallery: [
    photos.softGlamMature,
    photos.softGlamSmile,
    photos.traditionalBridal,
    photos.warmLightCurls,
  ],
  instagram: [
    photos.longHalfUp,
    photos.bridalHeadpiece,
    photos.classicSoftGlam,
    photos.softCurlsPortrait,
    photos.laceBridalSmile,
    photos.windowLight,
  ],
  gallery: [
    photos.curlGlam,
    photos.longWavesProfile,
    photos.eveningGlam,
    photos.warmNeutralGlam,
    photos.naturalGlamPortrait,
    photos.goldenHourGlam,
    photos.bridalSideProfile,
    photos.classicGlam,
    photos.lowBun,
  ],
} as const;
