import { ColorOption } from "@/types";

export const getInitialColor = (colors: ColorOption[]): ColorOption | null => {
  return colors.length > 0 ? colors[0] : null;
};
