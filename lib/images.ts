// All site images live here. Change a path/URL in this file only.

const stock = (id: string, w = 1400) =>
  `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`;
const site = (file: string) => `/images/site/${file}`;

// TODO: Wrapping PET photo. Pick a photo of a wrapped car (or a wrap being installed):
// 1) open https://unsplash.com/s/photos/car-wrap
// 2) right-click a photo -> "Copy image address"
// 3) paste it between the quotes below
const WRAPPING_PET = ""; // e.g. "https://images.unsplash.com/photo-....?q=80&w=1400&auto=format&fit=crop"

const ID = {
  gloss: "photo-1619431856706-ca2cc58258f6",
  droplet: "photo-1770750869246-3912b5685709",
  wheel: "photo-1708805283087-cb22474fb88e",
  sport: "photo-1503376780353-7e6692767b70",
  coupe: "photo-1492144534655-ae79c964c9d7",
  muscle: "photo-1494976388531-d1058494cdd8",
  super: "photo-1583121274602-3e2820c69888",
  hatch: "photo-1552519507-da3b142c6e3d",
};

export const IMAGES = {
  hero: site("car-01.jpeg"),
  ppf: stock("photo-1583121274602-3e2820c69888"),
  results: site("window-car-film.jpeg"),
  windowFilm: site("window-car-film.jpeg"),
  ppfColor: stock("photo-1770687506129-e1b0d0e2446e", 2000),

  wrappingPet: stock("photo-1770750869246-3912b5685709", 2400),
  servicesHero: stock("photo-1770750869246-3912b5685709", 2000),
  homeService: "/installations/photos/photo-01.jpeg",
  cta: stock(ID.sport, 2000),
  tiers: [stock(ID.hatch), stock(ID.muscle), stock(ID.sport), stock(ID.super)],
  gallery: [
    stock(ID.gloss, 1200),
    stock(ID.wheel, 1200),
    stock(ID.droplet, 1200),
  ],
} as const;