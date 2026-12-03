import hairstyleOnlyPhoto from "@/assets/service-hairstyle-only.webp";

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
  makeupArtistWithClient: {
    src: "/images/portfolio/makeup-artist-with-client.webp",
    alt: "Beauty artist preparing a client's look during an appointment",
    position: "center 45%",
  },
  makeupApplication: {
    src: "/images/portfolio/makeup-application.webp",
    alt: "Makeup artist applying makeup during a client session",
    position: "center 34%",
  },
  longWavePortrait: {
    src: "/images/portfolio/long-wave-portrait.webp",
    alt: "Long dark waves and soft makeup in a side portrait",
    position: "center 32%",
  },
  floralPinnedHair: {
    src: "/images/portfolio/floral-pinned-hair.webp",
    alt: "Long dark hair with floral details, viewed from behind",
    position: "center 32%",
  },
  blondeUpdoDetail: {
    src: "/images/portfolio/blonde-updo-detail.webp",
    alt: "Blonde hair styled into a polished updo",
    position: "center 40%",
  },
  bridalJeweledUpdo: {
    src: "/images/portfolio/bridal-jeweled-updo.webp",
    alt: "Bridal updo finished with a jeweled hair accessory",
    position: "center 36%",
  },
  makeupHairUpBridalPortrait: {
    src: "/images/portfolio/makeup-hair-up-bridal-portrait.webp",
    alt: "Bridal makeup with softly pinned hair and a lace gown",
    position: "center 24%",
  },
  bridalTrialSoftGlam: {
    src: "/images/portfolio/bridal-trial-soft-glam.webp",
    alt: "Soft-glam makeup with long waves for a bridal trial",
    position: "center 30%",
  },
  creativeFloralMakeup: {
    src: "/images/portfolio/creative-floral-makeup.webp",
    alt: "Creative makeup with purple floral detail",
    position: "center 30%",
  },
  outdoorLowBun: {
    src: "/images/portfolio/outdoor-low-bun.webp",
    alt: "Low bun hairstyle viewed from behind outdoors",
    position: "center 35%",
  },
  classicLowBun: {
    src: "/images/portfolio/classic-low-bun.webp",
    alt: "Classic low bun hairstyle viewed from behind",
    position: "center 38%",
  },
  halfUpLongCurls: {
    src: "/images/portfolio/half-up-long-curls.webp",
    alt: "Long curls styled half-up, shown from behind",
    position: "center 42%",
  },
  makeupHairDownSoftGlam: {
    src: "/images/portfolio/makeup-hair-down-soft-glam.webp",
    alt: "Soft-glam makeup with long, loose dark curls",
    position: "center 25%",
  },
  artistConsultation: {
    src: "/images/portfolio/artist-consultation.webp",
    alt: "Makeup artist speaking with a client during an appointment",
    position: "center 40%",
  },
  artistApplyingMakeup: {
    src: "/images/portfolio/artist-applying-makeup.webp",
    alt: "Makeup artist applying makeup to a seated client",
    position: "center 40%",
  },
  pinnedUpdoDetail: {
    src: "/images/portfolio/pinned-updo-detail.webp",
    alt: "Pinned updo with loose curls, viewed from behind",
    position: "center 36%",
  },
  softBunBackView: {
    src: "/images/portfolio/soft-bun-back-view.webp",
    alt: "Soft updo with curled ends, viewed from behind",
    position: "center 35%",
  },
  longWavesBackView: {
    src: "/images/portfolio/long-waves-back-view.webp",
    alt: "Long half-up hairstyle finished with polished waves, viewed from behind",
    position: "center 42%",
  },
  flowerDetailLongHair: {
    src: "/images/portfolio/flower-detail-long-hair.webp",
    alt: "Long dark hair styled with decorative flowers",
    position: "center 38%",
  },
  studioSoftGlam: {
    src: "/images/portfolio/studio-soft-glam.webp",
    alt: "Soft-glam makeup portrait in a studio",
    position: "center 30%",
  },
  purpleBridalLook: {
    src: "/images/portfolio/purple-bridal-look.webp",
    alt: "Traditional bridal makeup and outfit in mauve tones",
    position: "center 35%",
  },
  braidedHalfUp: {
    src: "/images/portfolio/braided-half-up.webp",
    alt: "Half-up hairstyle with a braid, viewed from behind",
    position: "center 40%",
  },
  brideWithBouquet: {
    src: "/images/portfolio/bride-with-bouquet.webp",
    alt: "Bridal portrait holding a bouquet in a lace dress",
    position: "center 25%",
  },
  softGlamBlackBlazer: {
    src: "/images/portfolio/soft-glam-black-blazer.webp",
    alt: "Soft-glam makeup portrait with long waves",
    position: "center 30%",
  },
  softGlamBlackTopCloseup: {
    src: "/images/portfolio/soft-glam-black-top-closeup.webp",
    alt: "Close-up soft-glam portrait with straight brown hair and a black top",
    position: "center 28%",
  },
  makeupOnlySoftGlam: {
    src: "/images/portfolio/makeup-only-soft-glam.webp",
    alt: "Soft-glam makeup with loose blonde waves",
    position: "center 35%",
  },
  makeupOnlyCleanBg: {
    src: "/images/portfolio/makeup-only-clean-bg.jpg",
    alt: "Soft-glam makeup portrait in a white robe",
    position: "center 28%",
  },
  heroStraightHairSoftGlam: {
    src: "/images/portfolio/hero-straight-hair-soft-glam.webp",
    alt: "Soft-glam portrait with long, straight brown hair",
    position: "center 28%",
  },
  blondeBobGlam: {
    src: "/images/portfolio/blonde-bob-glam.webp",
    alt: "Soft makeup portrait with a blonde bob",
    position: "center 34%",
  },
  smilingLongWaveGlam: {
    src: "/images/portfolio/smiling-long-wave-glam.webp",
    alt: "Smiling makeup portrait with long dark waves and statement earrings",
    position: "center 30%",
  },
  longBlondeWaveGlam: {
    src: "/images/portfolio/long-blonde-wave-glam.webp",
    alt: "Soft-glam portrait with long blonde waves",
    position: "center 32%",
  },
  longCurledPonytail: {
    src: "/images/portfolio/long-curled-ponytail.webp",
    alt: "Long ponytail styled in loose curls, viewed from behind",
    position: "center 42%",
  },
  jeweledBridalHalfUp: {
    src: "/images/portfolio/jeweled-bridal-half-up.webp",
    alt: "Bridal half-up hairstyle with jeweled hair ornaments",
    position: "center 38%",
  },
} satisfies Record<string, PortfolioPhoto>;

export const SERVICE_PHOTOS = {
  hairDown: photos.makeupHairDownSoftGlam,
  hairUp: photos.makeupHairUpBridalPortrait,
  makeupOnly: photos.makeupOnlyCleanBg,
  hairstyleOnly: {
    ...photos.longWavesBackView,
    src: hairstyleOnlyPhoto,
    position: "center top",
  },
  homepageHairstyleOnly: { ...photos.longHalfUp, position: "center top" },
  bridalTrial: photos.bridalTrialSoftGlam,
  bridalMakeupHair: { ...photos.brideWithBouquet, position: "center 45%" },
} as const;

export const SERVICE_PHOTOS_BY_SLUG: Partial<Record<string, PortfolioPhoto>> = {
  "hair-down": SERVICE_PHOTOS.hairDown,
  "hair-up": SERVICE_PHOTOS.hairUp,
  "makeup-only": SERVICE_PHOTOS.makeupOnly,
  "hairstyle-only": SERVICE_PHOTOS.hairstyleOnly,
  "bridal-trial": SERVICE_PHOTOS.bridalTrial,
  "bridal-makeup-hair": SERVICE_PHOTOS.bridalMakeupHair,
};

export const PORTFOLIO_PHOTOS = {
  hero: [
    photos.creativeFloralMakeup,
    photos.purpleBridalLook,
    photos.brideWithBouquet,
    photos.goldenHourGlam,
    photos.classicSoftGlam,
    photos.softCurlsPortrait,
    photos.softGlamSmile,
    photos.curlGlam,
    photos.longBlondeWaveGlam,
  ],
  inSession: [photos.artistConsultation, photos.artistApplyingMakeup],
  homeGallery: [
    photos.brideWithBouquet,
    photos.softGlamSmile,
    photos.purpleBridalLook,
    photos.softGlamBlackTopCloseup,
  ],
  instagram: [
    photos.longHalfUp,
    photos.bridalHeadpiece,
    photos.classicSoftGlam,
    photos.softCurlsPortrait,
    photos.laceBridalSmile,
    photos.windowLight,
    photos.brideWithBouquet,
    photos.longWavePortrait,
    photos.purpleBridalLook,
  ],
  gallery: [
    photos.bridalTrialSoftGlam,
    photos.artistConsultation,
    photos.artistApplyingMakeup,
    photos.makeupHairUpBridalPortrait,
    photos.makeupHairDownSoftGlam,
    photos.makeupOnlySoftGlam,
    photos.smilingLongWaveGlam,
    photos.heroStraightHairSoftGlam,
    photos.blondeBobGlam,
    photos.longBlondeWaveGlam,
    photos.longCurledPonytail,
    photos.jeweledBridalHalfUp,
    photos.brideWithBouquet,
    photos.purpleBridalLook,
    photos.softGlamBlackBlazer,
    photos.longWavePortrait,
    photos.bridalJeweledUpdo,
    photos.halfUpLongCurls,
    photos.outdoorLowBun,
    photos.classicLowBun,
    photos.pinnedUpdoDetail,
    photos.softBunBackView,
    photos.floralPinnedHair,
    photos.creativeFloralMakeup,
    photos.flowerDetailLongHair,
    photos.blondeUpdoDetail,
    photos.longWavesBackView,
    photos.braidedHalfUp,
    photos.studioSoftGlam,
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
