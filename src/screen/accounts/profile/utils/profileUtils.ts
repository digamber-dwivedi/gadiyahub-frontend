import { MEDIA_BASE } from "@/shared/constants";

export const getProfileImageUrl = (
  selectedImage: string,
  user: any
): string => {
  if (selectedImage) return selectedImage;
  if (user?.profilePic) return `${MEDIA_BASE.ACCOUNT}${user.profilePic}`;
  return "/avatar.png";
};
