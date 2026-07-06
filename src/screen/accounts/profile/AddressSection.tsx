// src/app/profile/AddressSection.tsx
"use client";

import React, { useState } from "react";
import { skipToken } from "@reduxjs/toolkit/query";
import {
  useDeleteUserAddress,
  useGetUserAddress,
} from "@/redux/services/account";
import showToast from "@/shared/utils/toast";
import { AddressSkeleton } from "@/components/ui";
import AddressCard from "./components/AddressCard";
import AddressModal from "./components/addressModel";
import { useAddressMapper } from "./utils/useAddressMapper";

interface AddressSectionProps {
  userId: string;
  isEditing: boolean;
  type: "USER" | "COMPANY";
}

const AddressSection: React.FC<AddressSectionProps> = ({
  userId,
  isEditing,
  type,
}) => {
  const [showModal, setShowModal] = useState(false);
  const [editingAddress, setEditingAddress] = useState<number | null>(null);

  const [deleteAddress] = useDeleteUserAddress();

  const { data, refetch, isFetching } = useGetUserAddress(
    userId
      ? {
          userId,
        }
      : skipToken
  );

  const addressList = useAddressMapper(data?.data);
  const isSingle = type === "USER";

  const handleDelete = async (id: number) => {
    try {
      await deleteAddress({ id }).unwrap();
      showToast.success("Address deleted");
      refetch();
    } catch {
      showToast.error("Delete failed");
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex justify-between">
        <p className="text-sm text-gray-600">
          {type === "USER" ? "Personal Address" : "Company Addresses"}
        </p>

        {isEditing && (!isSingle || addressList.length === 0) && (
          <button
            onClick={() => setShowModal(true)}
            className="text-sm text-primary"
          >
            + Add Address
          </button>
        )}
      </div>

      {isFetching ? (
        <AddressSkeleton count={1} />
      ) : addressList.length === 0 ? (
        <p className="text-sm text-gray-400 italic">No address added.</p>
      ) : (
        addressList.map((addr) => (
          <AddressCard
            key={addr.id}
            addr={addr}
            isEditing={isEditing}
            onEdit={(id) => setEditingAddress(id)}
            onDelete={handleDelete}
          />
        ))
      )}

      {(showModal || editingAddress) && (
        <AddressModal
          userId={userId}
          initialAddress={editingAddress}
          onCloseModel={() => {
            setShowModal(false);
            setEditingAddress(null);
            refetch();
          }}
          onClose={() => {
            setShowModal(false);
            setEditingAddress(null);
          }}
        />
      )}
    </div>
  );
};

export default AddressSection;
