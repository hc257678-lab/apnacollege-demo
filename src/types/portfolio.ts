export type PhotoCategory = "Portraits" | "Editorial" | "Landscapes" | "Weddings";

export interface Photo {
  id: string;
  title: string;
  category: PhotoCategory;
  location: string;
  year: string;
  aspect: "portrait" | "landscape" | "square";
  /** Path under /public/images or an external URL once configured in next.config.mjs */
  src?: string;
  /** Subtle placeholder gradient used until real photos are added */
  placeholderTone: string;
}
