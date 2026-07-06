"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import showToast from "@/shared/utils/toast";
import { APP_ROUTES } from "@/shared/constants";
import { RippleButton } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/heading";
import { ConfirmDeleteModal } from "@/components/comman";
import PostedVehicleCard from "../components/PostedVehicleCard";
import { PostedUsedVechicleCardSkeleton } from "@/components/ui";
import { useSoldStatus, useDeleteVehicle } from "@/redux/services/used_vehicle";
import { SectionCard } from "../components/ui/SectionCard";
import Link from "next/link";
import { PageHeader } from "../components/ui/PageHeader";
import { vehicleApi } from "@/api-client/used-vehicle/vehicle/hooks";
import { IoMdAdd } from "react-icons/io";

const TABS = [
  { id: null, name: "All" },
  { id: 0, name: "Pending" },
  { id: 1, name: "Approved" },
  { id: 2, name: "Rejected" },
  { id: 3, name: "Block" },
];

const PostedVehicle = () => {
  const [activeTab, setActiveTab] = useState<number | null>(null);

  const { data, isLoading, refetch, isError } = vehicleApi.getUserVehicles({
    pageNo: 1,
    pageSize: 10,
    ...(activeTab !== null && {
      VehicleVerificationStatus: activeTab,
    }),
  });

  const router = useRouter();

  const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedVehicleId, setSelectedVehicleId] = useState<string | null>(
    null,
  );

  const [updateSoldStatus] = useSoldStatus();
  const [deleteVehicle] = useDeleteVehicle();

  const handleDelete = async () => {
    if (!selectedVehicleId) return;
    try {
      const res = await deleteVehicle({ id: selectedVehicleId }).unwrap();
      showToast.success(res?.message[0] || "Vehicle deleted successfully!");
      refetch();
    } catch {
      showToast.error("Delete failed. Please try again.");
    } finally {
      setDeleteModalOpen(false);
      setSelectedVehicleId(null);
    }
  };

  return (
    <>
      <PageHeader
        title=" Vehicle List"
        breadcrumbs={[{ label: "Posted Vehicles" }]}
      />
      <SectionCard
        title="Posted Vehicles"
        headerRight={
          <Link className="btn btn-primary btn-sm " href="/sell-vehicle">
            <IoMdAdd size={18} /> Add More
          </Link>
        }
      >
        {/* Tabs */}
        <div className="flex gap-6 border-b border-gray-200 mb-4">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.name}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  relative pb-2 text-sm font-medium transition-colors min-w-[100px] cursor-pointer
                  ${
                    isActive
                      ? "text-primary border-b-2 border-primary"
                      : "text-gray-500 border-b-2 border-transparent hover:text-gray-700 hover:border-gray-300"
                  }
                `}
              >
                {tab.name}
              </button>
            );
          })}
        </div>

        {/* Cards */}
        <div className="grid xl:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
          {isLoading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <PostedUsedVechicleCardSkeleton key={i} />
            ))
          ) : data?.data?.length === 0 || isError ? (
            <div className="col-span-full flex justify-center items-center h-40 text-gray-500">
              No vehicles found for this status.
            </div>
          ) : (
            data?.data?.map((vehicle: any) => (
              <PostedVehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                onDelete={(id: React.SetStateAction<string | null>) => {
                  setSelectedVehicleId(id);
                  setDeleteModalOpen(true);
                }}
                onToggleSold={(id: any, status: any) =>
                  updateSoldStatus({ id, issold: !status }).then(() =>
                    refetch(),
                  )
                }
              />
            ))
          )}
        </div>

        <ConfirmDeleteModal
          isOpen={isDeleteModalOpen}
          onCancel={() => setDeleteModalOpen(false)}
          onConfirm={handleDelete}
          title="Confirm Delete"
          message="Are you sure you want to delete this vehicle?"
        />
      </SectionCard>
    </>
  );
};

export default PostedVehicle;
