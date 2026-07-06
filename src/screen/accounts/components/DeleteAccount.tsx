"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { signOut } from "next-auth/react";
import { useDelete_accountMutation } from "@/redux/services/account/query";
import showToast from "@/shared/utils/toast";
import { useSelector } from "react-redux";

const DeleteAccount = ({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) => {
  const [mounted, setMounted] = useState(false);
  const [deleteAccount, { isLoading }] = useDelete_accountMutation();
  const { user: userData } = useSelector((state: any) => state.auth);
  const userId = userData?.userId;

  useEffect(() => {
    setMounted(true); // ensures portal runs only on client
  }, []);

  const handleDelete = async () => {
    if (!userId) {
      showToast.error("User ID not found.");
      return;
    }

    try {
      await deleteAccount({ userId }).unwrap();
      signOut({ callbackUrl: "/login" });
      showToast.success("Your account has been deleted.");
    } catch (err: any) {
      const errorMessage =
        err?.data?.messages?.[0] ||
        "Something went wrong while deleting your account.";
      showToast.error(errorMessage);
    }
  };

  if (!mounted) return null; // avoid SSR crash

  return createPortal(
    <dialog
      id="delete_account_modal"
      className={`modal ${open ? "modal-open" : ""}`}
    >
      <div className="modal-box">
        <h1 className="text-xl font-semibold text-primary mt-4">
          Deleting your GadiyaHub account
        </h1>
        <p className="text-sm text-gray-600 mt-2">
          Once you delete your account, you will lose access to all your data
          and settings permanently.
        </p>
        <div className="modal-action">
          <button
            className="btn btn-error text-white flex items-center gap-2 w-42"
            onClick={handleDelete}
            disabled={isLoading}
          >
            {isLoading ? (
              <span className="loading loading-spinner loading-sm"></span>
            ) : (
              "Delete My Account"
            )}
          </button>
          <button className="btn" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </dialog>,
    document.body,
  );
};

export default DeleteAccount;

export const DaisyToast = ({
  message,
  onClose,
}: {
  message: string;
  onClose: () => void;
}) => {
  return (
    <div className="toast toast-top toast-end z-50">
      <div className="alert alert-success">
        <span>{message}</span>
        <button onClick={onClose} className="btn btn-sm btn-ghost">
          ✕
        </button>
      </div>
    </div>
  );
};
