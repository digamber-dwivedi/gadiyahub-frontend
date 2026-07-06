// src/app/profile/ProfileUI.tsx
"use client";

import { useState } from "react";
import { FiEdit, FiLock } from "react-icons/fi";

import { ProfileSkeleton } from "@/components/ui";
import { useProfile } from "./hooks/useProfile";

import ProfileForm from "./components/ProfileForm";
import AddressSection from "./AddressSection";
import DealerVerificationWizard from "./components/DealerVerificationWizard";
import { SectionCard } from "../components/ui/SectionCard";
import { PageHeader } from "../components/ui/PageHeader";

const ProfileUI = () => {
  const {
    userId,
    isEditing,
    setIsEditing,
    data,
    user,
    roles,
    genders,
    isLoading,
    handleSubmit,
  } = useProfile();

  const [isDealerModalOpen, setDealerModalOpen] = useState(false);
  const isDealer = roles?.data?.some((r) => r.name === "Dealer") ?? false;

  if (isLoading) return <ProfileSkeleton />;

  return (
    <>
      <PageHeader
        title="Profile"
        breadcrumbs={[{ label: "Profile", href: "/account/profile" }]}
      />
      <div className="space-y-4">
        {/* ================= PERSONAL INFO ================= */}
        <SectionCard
          title="Personal Information"
          headerRight={
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="btn btn-primary btn-sm"
            >
              {isEditing ? "Cancel" : "Edit Profile"}
            </button>
          }
        >
          <ProfileForm
            user={user}
            data={data}
            genders={genders}
            roles={roles}
            isEditing={isEditing}
            handleSubmit={handleSubmit}
          />
        </SectionCard>

        {/* ================= USER ADDRESS (ONLY 1) ================= */}
        <SectionCard title="Personal Address">
          <AddressSection
            userId={userId || ""}
            isEditing={isEditing}
            type="USER"
          />
        </SectionCard>

        {/* ================= COMPANY ADDRESS (MULTI) ================= */}
        {isDealer && (
          <SectionCard title="Company Address">
            <AddressSection
              userId={userId || ""}
              isEditing={isEditing}
              type="COMPANY"
            />
          </SectionCard>
        )}

        <DealerVerificationWizard
          open={isDealerModalOpen}
          onClose={() => setDealerModalOpen(false)}
        />
      </div>
    </>
  );
};

export default ProfileUI;

/* ================= HELPERS ================= */
