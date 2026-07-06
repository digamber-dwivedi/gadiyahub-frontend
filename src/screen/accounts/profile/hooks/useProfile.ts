import { useState } from "react";
import {
  useGetGenderType,
  useGetRole,
  useUpdateUserDetail,
  useUpdateUserProfilePic,
} from "@/redux/services/account";
import { skipToken } from "@reduxjs/toolkit/query";
import showToast from "@/shared/utils/toast";
import { ROLE_TYPE } from "@/shared/constants";
import { useUpdateRole } from "@/redux/services/account/query";
import { userApi } from "@/api-client/accoount";
import { useSelector } from "react-redux";

export const useProfile = () => {
  const { user: userData } = useSelector((state: any) => state.auth);
  const userId = userData?.userId;
  const [isEditing, setIsEditing] = useState(false);
  const [selectedImage, setSelectedImage] = useState("");
  const { data, refetch, isLoading } = userApi.getUserById(
    userId ? { userId } : skipToken,
  );

  const { data: roles } = useGetRole({ RoleType: ROLE_TYPE.WEBSITE_ROLE_TYPE });
  const { data: genders } = useGetGenderType();
  const [updateUserDetail] = useUpdateUserDetail();
  const [updateUserProfilePic] = useUpdateUserProfilePic();
  const [updateRole] = useUpdateRole();

  const user = data?.data?.userDetail;
  const email = data?.data?.email || "";

  const handleImageUpload = async (file: File) => {
    if (!file || !user?.id) return;
    try {
      await updateUserProfilePic({ id: user.id, ProfilePic: file }).unwrap();
      refetch();
      setSelectedImage("");
      showToast.success("Profile picture updated");
    } catch {
      showToast.error("Image upload failed");
    }
  };

  const handleSubmit = async (values: any, { setSubmitting }: any) => {
    if (!userId) {
      showToast.error("User not found");
      setSubmitting(false);
      return;
    }

    const formFirstName = values.firstName?.trim() ?? "";
    const formLastName = values.lastName?.trim() ?? "";
    const formDob = values.dob ? String(values.dob).substring(0, 10) : "";
    const formGender =
      values.gender === "" || values.gender == null
        ? ""
        : Number(values.gender);
    const formRoleId = values.roleId ?? "";
    const currentFirstName = user?.firstName?.trim() ?? "";
    const currentLastName = user?.lastName?.trim() ?? "";
    const currentDob = user?.dob ? String(user.dob).substring(0, 10) : "";
    const currentGender = user?.gender == null ? "" : Number(user.gender);
    const currentRoleId = data?.data?.userRoleId ?? "";
    const personalChanged =
      formFirstName !== currentFirstName ||
      formLastName !== currentLastName ||
      formDob !== currentDob ||
      (formGender !== "" && formGender !== currentGender);

    const roleChanged = String(formRoleId) !== String(currentRoleId);

    if (!personalChanged && !roleChanged) {
      showToast.info("No changes detected");
      setSubmitting(false);
      setIsEditing(false);
      return;
    }
    try {
      if (personalChanged) {
        const body: any = {
          firstName: formFirstName,
          lastName: formLastName,
          dob: formDob || null,
        };
        if (formGender !== "") {
          body.gender = Number(formGender);
        } else {
        }
        await updateUserDetail({ userId, body }).unwrap();
        showToast.success("Profile details updated");
      }
      if (roleChanged) {
        await updateRole({
          userId: data?.data?.userId || "",
          roleId: formRoleId,
        }).unwrap();
        showToast.success("Role updated");
      }
      refetch();
      setIsEditing(false);
    } catch (err) {
      showToast.error("Update failed");
    } finally {
      setSubmitting(false);
    }
  };

  return {
    userId,
    isEditing,
    setIsEditing,
    selectedImage,
    setSelectedImage,
    data,
    user,
    email,
    roles,
    genders,
    isLoading,
    handleImageUpload,
    handleSubmit,
  };
};
