"use client";

import React, { useState, useEffect } from "react";
import { formatRcForAPI, formatRcInput } from "@/shared/utils/rcUtils";
import RcStepsGuide from "../components/RcStepsGuide";
import RcForm from "../components/RcForm";
import RcResultModal from "../components/RcResultModal";
import {
  setRcLoading,
  setRcSuccess,
  setRcFailed,
  setStep,
} from "@/redux/slices/sellVehicleSlice";

import { useDispatch, useSelector } from "react-redux";
import { vehicleApi } from "@/api-client/used-vehicle";
import { skipToken } from "@reduxjs/toolkit/query";
import RcSideBanner from "../components/RcSideBanner";
import BottomNav from "../components/ui/BottomNav";

export default function RcInput() {
  const dispatch = useDispatch();
  const { rcRaw } = useSelector((state: any) => state.sellVehicle);

  const [rc, setRc] = useState<string>(rcRaw?.rc_number || "");
  const [error, setError] = useState("");
  const [searchRc, setSearchRc] = useState<string | null>(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("");
  const [modalMessage, setModalMessage] = useState("");

  const { data, isLoading, isError } = vehicleApi.getVehicleInfo(
    searchRc ? { rcNumber: formatRcForAPI(searchRc) } : skipToken,
  );

  const handleSearch = () => {
    const formattedRC = formatRcInput(rc);

    if (!formattedRC) {
      setError("Please enter a valid RC number");
      return;
    }

    if (formattedRC === rcRaw?.rc_number) {
      dispatch(setStep(3));
      return;
    }

    setError("");
    dispatch(setRcLoading());
    setSearchRc(formattedRC);
  };

  // ✅ API success / vehicle not found
  useEffect(() => {
    if (!data || isError) return;

    if (data?.succeeded && data?.data) {
      // ✅ Success → Direct step 3
      dispatch(setRcSuccess({ raw: data.data }));
      dispatch(setStep(3));
    } else {
      // ❌ Vehicle not found
      dispatch(
        setRcFailed({
          rc_number: searchRc || rc,
        }),
      );

      setModalTitle("Oops! Sorry");
      setModalMessage(
        "Sorry🙏we couldn’t fetch your vehicle data. Please enter the details manually",
      );

      setModalOpen(true);

      const timer = setTimeout(() => {
        setModalOpen(false);
        dispatch(setStep(3));
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [data, isError]);

  // ❌ API error
  useEffect(() => {
    if (!isError) return;

    dispatch(
      setRcFailed({
        rc_number: searchRc || rc,
      }),
    );

    setModalTitle("Oops! Sorry");
    setModalMessage(
      "Sorry🙏we couldn’t fetch your vehicle data. Please enter the details manually",
    );
    setModalOpen(true);
    const timer = setTimeout(() => {
      setModalOpen(false);
      dispatch(setStep(3));
    }, 5000);

    return () => clearTimeout(timer);
  }, [isError]);

  const handleModalClose = () => {
    setModalOpen(false);
    dispatch(setStep(3));
  };

  return (
    <React.Fragment>
      <div className="grid lg:grid-cols-2 gap-8 mb-8">
        <RcForm rc={rc} setRc={setRc} setError={setError} error={error} />
        <div className="hidden lg:block">
          <RcSideBanner />
        </div>

        <RcResultModal
          open={modalOpen}
          onClose={handleModalClose}
          title={modalTitle}
          message={modalMessage}
        />
      </div>
      <BottomNav onNext={handleSearch} loading={isLoading} />
    </React.Fragment>
  );
}
