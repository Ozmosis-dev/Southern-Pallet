export const SOCIAL_CARD_SIZE = {
  width: 1200,
  height: 630,
} as const;

export const SOCIAL_CARD_VERSION = "v2";

export const SOCIAL_CARDS = {
  home: {
    eyebrow: "PALLET SUPPLY · SOUTHEAST",
    title: "Southeast wood pallet supplier.",
    image: "/wood-pallet-dispatch-social.jpg",
    alt: "Used wood pallets stacked beside an open warehouse door",
  },
  contact: {
    eyebrow: "QUOTES · DELIVERY · SUPPORT",
    title: "Talk directly with our pallet team.",
    image: "/used-wood-pallets-recycling.jpg",
    alt: "Contact Southern Pallet Recycling for a wood pallet quote",
  },
  recycling: {
    eyebrow: "PALLET RECOVERY · BUYBACK",
    title: "Put used wood pallets back to work.",
    image: "/recycled-pallet-recovery-social.jpg",
    alt: "Used wood pallets with replacement boards stacked in a recovery bay",
  },
  services: {
    eyebrow: "PALLET SERVICES · SOUTHEAST",
    title: "Supply, repair, recycling, and delivery.",
    image: "/inspected-recycled-wood-pallets.jpg",
    alt: "Southern Pallet Recycling pallet manufacturing, repair, recycling, and delivery services",
  },
  supply: {
    eyebrow: "PALLET SUPPLY · NEW · USED · CUSTOM",
    title: "Wood pallets for sale, delivered.",
    image: "/wood-pallet-supply-social.jpg",
    alt: "Clean wood pallets stacked beside a loading bay",
  },
  poplarville: {
    eyebrow: "POPLARVILLE · MISSISSIPPI",
    title: "Your local wood pallet supply and recycling team.",
    image: "/inspected-recycled-wood-pallets.jpg",
    alt: "Southern Pallet Recycling pallet supply and recycling in Poplarville, Mississippi",
  },
  "heat-treated": {
    eyebrow: "EXPORT PALLET SUPPLY",
    title: "Heat-treated pallets for your next shipment.",
    image: "/export-pallet-load-social.jpg",
    alt: "Wood pallet stacks beside wrapped and strapped cargo",
  },
  "pallet-grades": {
    eyebrow: "RECYCLED PALLET BUYING GUIDE",
    title: "Grade A or Grade B? Buy the right specification.",
    image: "/recycled-pallet-grade-comparison-social.jpg",
    alt: "Two wood pallets showing different board wear and replacement wood",
  },
  careers: {
    eyebrow: "CAREERS · POPLARVILLE, MISSISSIPPI",
    title: "Build dependable operations with us.",
    image: "/inspected-recycled-wood-pallets.jpg",
    alt: "Careers in pallet manufacturing and operations at Southern Pallet Recycling",
  },
  resources: {
    eyebrow: "SOUTHERN PALLET RECYCLING FIELD NOTES",
    title: "Wood pallet guides for better operations.",
    image: "/used-wood-pallets-recycling.jpg",
    alt: "Southern Pallet Recycling wood pallet guides and recycling resources",
  },
  "used-pallet-buying": {
    eyebrow: "BUYING GUIDE",
    title: "Where to buy used pallets for your business.",
    image: "/inspected-recycled-wood-pallets.jpg",
    alt: "Guide to buying inspected used wood pallets for a business",
  },
  "recycling-benefits": {
    eyebrow: "SUSTAINABILITY GUIDE",
    title: "The environmental value of pallet recycling.",
    image: "/used-wood-pallets-recycling.jpg",
    alt: "Guide to the environmental benefits of wood pallet recycling",
  },
  "pallet-costs": {
    eyebrow: "OPERATIONS GUIDE",
    title: "Eight practical ways to reduce pallet costs.",
    image: "/inspected-recycled-wood-pallets.jpg",
    alt: "Guide to reducing wood pallet procurement and handling costs",
  },
  "custom-wood-pallets": {
    eyebrow: "CUSTOM PALLET GUIDE",
    title: "How custom wood pallets are designed and built.",
    image: "/custom-pallet-assembly-handling.png",
    alt: "Workers handling a newly built wood pallet beside assembly equipment",
  },
  "request-received": {
    eyebrow: "REQUEST RECEIVED",
    title: "Your pallet request is with our team.",
    image: "/inspected-recycled-wood-pallets.jpg",
    alt: "Southern Pallet Recycling request confirmation",
  },
} as const;

export type SocialCardKey = keyof typeof SOCIAL_CARDS;

export function isSocialCardKey(value: string): value is SocialCardKey {
  return value in SOCIAL_CARDS;
}

export function socialCardPath(card: SocialCardKey) {
  return `/social-card/${SOCIAL_CARD_VERSION}/${card}`;
}

// Approved photographic previews omit baked-in copy. Other cards retain their existing layout.
export const PHOTO_FIRST_CARDS: readonly SocialCardKey[] = ["home", "recycling", "supply", "heat-treated", "pallet-grades"];
