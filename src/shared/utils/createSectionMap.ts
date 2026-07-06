import { MediaItem, Section } from "@/redux/services/content/types";

export const createSectionMap = (sections: Section[] = []) => {
  return sections.reduce<Record<string, MediaItem[]>>((acc, sec) => {
    acc[sec.sectionKey] = sec.mediaItems;
    return acc;
  }, {});
};