"use client";

import { skipToken } from "@reduxjs/toolkit/query";
import { PageHeader } from "../components/ui/PageHeader";
import { SectionCard } from "../components/ui/SectionCard";
import { RiAddLargeFill, RiEdit2Line } from "react-icons/ri";
import UserProfileInfo from "./components/UserProfileCard";
import UserAddressInfo from "./components/UserAddressCard";
import EditProfileModal from "./components/EditProfileModal";
import EditAddressModal from "./components/EditAddressModal";
import { useState } from "react";
import { userApi } from "@/api-client/accoount";
import UserProfileHeader from "./components/UserProfileHeader";
import { UserAddress } from "@/api-client/accoount/user/types";
import { dealerProfileApi } from "@/api-client/dealer";
import DealerProfileCard from "./components/DealerProfileCard";
import { useSelector } from "react-redux";

const ProfileUI = () => {
  const { user: userData } = useSelector((state: any) => state.auth);
  const userId = userData?.userId;

  /* ================= STATES ================= */
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showAddressModal, setShowAddressModal] = useState(false);

  /* ================= API ================= */
  const { data, isLoading } = userApi.getUserById(
    userId ? { userId } : skipToken,
  );

  const { data: userAddressRes } = userApi.getUserAddress(
    userId ? { userId } : skipToken,
  );

  const { data: dealerProfileRes } = dealerProfileApi.getDealerProfile(
    userId ? { userId } : skipToken,
  );

  /* ================= DATA ================= */
  const user = data?.data?.userDetail ?? null;
  const phone = data?.data?.phoneNumber ?? "";
  const email = data?.data?.email ?? "";
  const roleName = data?.data?.roleName ?? "";

  const isDealer = roleName?.toLowerCase() === "dealer";

  const userAddress: UserAddress | undefined = userAddressRes?.data?.[0];
  const dealerProfile = dealerProfileRes?.data ?? null;

  const showSkeleton = isLoading || !data;

  /* ================= HANDLERS ================= */
  const handleAddressClick = () => setShowAddressModal(true);

  /* ================= UI ================= */
  return (
    <div className="space-y-4">
      <PageHeader title="Profile" breadcrumbs={[{ label: "Profile" }]} />

      <UserProfileHeader
        user={user}
        roleName={roleName}
        isLoading={showSkeleton}
      />

      {/* ================= PERSONAL INFO ================= */}
      <SectionCard
        title="Personal Information"
        headerRight={
          <button
            onClick={() => setShowEditProfile(true)}
            disabled={showSkeleton}
            className="text-gray-500 hover:text-primary p-2 bg-gray-100 rounded"
          >
            <RiEdit2Line size={16} />
          </button>
        }
      >
        <UserProfileInfo
          user={user}
          phone={phone}
          email={email}
          roleName={roleName}
          isLoading={showSkeleton}
        />
      </SectionCard>

      {/* ================= DEALER PROFILE (ONLY IF DEALER) ================= */}
      {isDealer && (
        <SectionCard title="Company Information">
          <DealerProfileCard dealer={dealerProfile} />
        </SectionCard>
      )}

      {/* ================= ADDRESS INFO ================= */}
      <SectionCard
        title="Address Information"
        headerRight={
          <button
            onClick={handleAddressClick}
            disabled={showSkeleton}
            className="text-gray-500 hover:text-primary p-2 bg-gray-100 rounded"
          >
            {userAddress ? (
              <RiEdit2Line size={16} />
            ) : (
              <RiAddLargeFill size={16} />
            )}
          </button>
        }
      >
        <UserAddressInfo
          address={userAddress}
          isLoading={showSkeleton}
          handleAddressClick={handleAddressClick}
        />
      </SectionCard>

      {/* ================= MODALS ================= */}
      <EditProfileModal
        show={showEditProfile}
        onClose={() => setShowEditProfile(false)}
        user={user}
      />

      <EditAddressModal
        show={showAddressModal}
        onClose={() => setShowAddressModal(false)}
        address={userAddress}
      />
    </div>
  );
};
export default ProfileUI;
