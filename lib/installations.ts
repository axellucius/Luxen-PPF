import type { L } from "@/lib/i18n/config";
import { PHOTO_FILES, VIDEO_FILES } from "@/lib/installations-files";

export type ServiceKey = "ppf" | "window-film" | "wrapping-pet" | "ppf-color";

type Base = {
  id: string;
  title: L;
  /** Car name, e.g. "Toyota Alphard" (optional) */
  vehicle?: string;
  /** Used for the service filter + label (optional) */
  service?: ServiceKey;
  /** true = shown in the homepage carousel */
  featured?: boolean;
};

export type InstallItem =
  | (Base & { type: "photo"; src: string })
  | (Base & { type: "video"; src: string; poster?: string });

type Meta = Partial<Pick<Base, "title" | "vehicle" | "service" | "featured">> & { poster?: string };

/**
 * OPTIONAL: give nicer details to specific files (key = file name without extension).
 * Files without an entry still show up with a generic title.
 */
const META: Record<string, Meta> = {
  // "video-01": { title: { en: "Full-body PPF installation", id: "Pemasangan PPF seluruh bodi" }, vehicle: "Toyota Alphard", service: "ppf" },
  // "photo-02": { title: { en: "Satin wrap detail", id: "Detail wrap satin" }, service: "wrapping-pet" },
};

const FEATURED_COUNT = 8; // how many appear on the homepage by default

const stem = (file: string) => file.replace(/\.[^.]+$/, "");
const num = (key: string) => key.split("-")[1] ?? key;

const videos: InstallItem[] = VIDEO_FILES.map((file) => {
  const key = stem(file);
  const m = META[key] ?? {};
  return {
    id: key,
    type: "video",
    src: `/installations/videos/${file}`,
    poster: m.poster,
    title: m.title ?? { en: `Installation ${num(key)}`, id: `Instalasi ${num(key)}` },
    vehicle: m.vehicle,
    service: m.service,
    featured: m.featured,
  };
});

const photos: InstallItem[] = PHOTO_FILES.map((file) => {
  const key = stem(file);
  const m = META[key] ?? {};
  return {
    id: key,
    type: "photo",
    src: `/installations/photos/${file}`,
    title: m.title ?? { en: `Installation ${num(key)}`, id: `Instalasi ${num(key)}` },
    vehicle: m.vehicle,
    service: m.service,
    featured: m.featured,
  };
});

// Alternate video / photo so the mix looks balanced
const mixed: InstallItem[] = [];
for (let i = 0; i < Math.max(videos.length, photos.length); i++) {
  if (videos[i]) mixed.push(videos[i]);
  if (photos[i]) mixed.push(photos[i]);
}

export const INSTALLATIONS: InstallItem[] = mixed.map((item, i) => ({
  ...item,
  featured: item.featured ?? i < FEATURED_COUNT,
}));