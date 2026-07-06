"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FaArrowLeft } from "react-icons/fa";
import { useParams, useRouter } from "next/navigation";
import {
  useDeleteUsedVehicleImage,
  useGetEditVehicle,
  useGetUsedVehicleImage,
  useLazyUsedVehicleImage,
  useSoldStatus,
  useUpdateUsedVehicle,
} from "@/redux/services/used_vehicle";
import showToast from "@/shared/utils/toast";
import VehicleDetailsForm from "../components/VehicleDetailsForm";
import { useDeleteUploadFile } from "@/redux/services/content";
import VehicleMediaForm from "./components/VehicleMediaForm";
import { extractFilePath, isFormChanged, buildFormFromApi } from "./utils";
import { FormState } from "./type";

const EditPostedVehicle: React.FC = () => {
  const { id } = useParams() as { id: string };
  const router = useRouter();

  const { data, refetch } = useGetEditVehicle({ id });
  const { data: getUsedVehicleImage, refetch: refetchImages } =
    useGetUsedVehicleImage({ vehicleId: id });

  const [updateSoldStatus] = useSoldStatus();
  const [updateUsedVehicle] = useUpdateUsedVehicle();
  const [usedVehicleImage] = useLazyUsedVehicleImage();
  const [deleteUsedVehicleImage] = useDeleteUsedVehicleImage();
  const [deleteImage] = useDeleteUploadFile();

  const [form, setForm] = useState<FormState>({
    price: 0,
    odometer: 0,
    description: "",
    images: [],
    video: null,
  });

  const originalValues = useRef<{
    Amount: number;
    OdometerReading: number;
    Description: string;
    VideoUrl: string | null;
  } | null>(null);

  const [mainImageIndex, setMainImageIndex] = useState(0);
  const [isSold, setIsSold] = useState(false);
  const [activeTab, setActiveTab] = useState<"details" | "media">("details");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (data?.succeeded && data.data) {
      const v = data.data;
      setForm(buildFormFromApi(v));
      setIsSold(v.isSold ?? false);
      originalValues.current = {
        Amount: v.amount || 0,
        OdometerReading: v.odometerReading || 0,
        Description: v.description || "",
        VideoUrl: v.videoUrl ?? null,
      };
    }
  }, [data]);

  const checkFormChanged = (checkForm?: FormState): boolean => {
    return isFormChanged(originalValues.current, checkForm ?? form);
  };

  const handleSaveDetails = async (
    navigate = true,
    updatedForm?: FormState
  ): Promise<boolean> => {
    const f = updatedForm ?? form;
    if (!checkFormChanged(f)) {
      if (navigate) router.back();
      return true;
    }

    setIsSaving(true);
    try {
      const res = await updateUsedVehicle({
        id,
        Description: f.description,
        Amount: f.price,
        OdometerReading: f.odometer,
        VideoUrl: typeof f.video === "string" ? (f.video as string) : undefined,
      }).unwrap();

      showToast.success(res?.message?.[0] || "Vehicle updated successfully!");
      originalValues.current = {
        Amount: f.price,
        OdometerReading: f.odometer,
        Description: f.description,
        VideoUrl: typeof f.video === "string" ? f.video || null : null,
      };

      refetch();
      router.back();
      return true;
    } catch (err) {
      showToast.error("Something went wrong!");
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  const handleUploadImages = async (
    updatedForm?: FormState
  ): Promise<boolean> => {
    setIsSaving(true);
    try {
      const f = updatedForm ?? form;
      const uploadedUrls = (f.images || []).filter(
        (img): img is string => typeof img === "string"
      );
      if (uploadedUrls.length === 0) return false;

      const res = await usedVehicleImage({
        VehicleId: id,
        Images: uploadedUrls,
      }).unwrap();
      showToast.success(res.message?.[0] || "Images uploaded successfully!");
      setForm((prev) => ({ ...prev, images: [] }));
      refetchImages();
      return true;
    } catch (err) {
      showToast.error("Image upload failed.");
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteImage = async (imageId: string, imgUrl: string) => {
    const filePath = extractFilePath(imgUrl);
    try {
      await deleteUsedVehicleImage({ imageId }).unwrap();
      await deleteImage({ filePath }).unwrap();
      showToast.success("Image deleted successfully.");
      refetchImages();
    } catch (error) {
      showToast.error("Failed to delete image.");
    }
  };

  const handleSoldToggle = async () => {
    try {
      const newSold = !isSold;
      await updateSoldStatus({ id, issold: newSold }).unwrap();
      setIsSold(newSold);
      refetch();
    } catch {
      showToast.error("Failed to update sold status.");
    }
  };

  const handleMediaFormSave = async (updatedForm?: FormState) => {
    const detailsSaved = await handleSaveDetails(false, updatedForm);
    if (!detailsSaved) return false;
    const imagesSaved = await handleUploadImages(updatedForm);
    if (!imagesSaved) return false;
    router.back();
    return true;
  };

  const handleVideoDelete = async (filePath: string) => {
    try {
      await deleteImage({ filePath }).unwrap();
      showToast.success("Video deleted successfully.");
      setForm((prev) => ({ ...prev, video: null }));
      const updatedForm: FormState = { ...form, video: null };
      const saved = await handleSaveDetails(false, updatedForm);
      if (saved) {
        refetch();
        refetchImages();
      } else showToast.error("Failed to update vehicle after deleting video.");
    } catch (error) {
      showToast.error("Failed to delete video.");
    }
  };

  return (
    <div>
      <Link
        href="/account/vehicle-list"
        className="mb-4 hidden lg:flex items-center gap-2 text-primary font-semibold text-sm"
      >
        <FaArrowLeft /> Back
      </Link>

      <h2 className="text-2xl font-semibold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
        Edit Vehicle
      </h2>
      <p className="text-gray-600 text-sm mb-4">
        Edit vehicle details and media
      </p>

      <div className="tabs tabs-bordered mb-6">
        {["details", "media"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`tab font-semibold ${
              activeTab === tab ? "tab-active !text-primary border-primary" : ""
            }`}
          >
            {tab === "details" ? "Vehicle Info" : "Images & Video"}
          </button>
        ))}
      </div>

      {activeTab === "details" ? (
        <VehicleDetailsForm
          form={form}
          setForm={setForm}
          isSold={isSold}
          onSave={() => handleSaveDetails(true)}
          onNext={() => setActiveTab("media")}
          onSoldToggle={handleSoldToggle}
          isSaving={isSaving}
        />
      ) : (
        <VehicleMediaForm
          handleVideo={handleVideoDelete}
          form={form}
          setForm={setForm}
          mainImageIndex={mainImageIndex}
          setMainImageIndex={setMainImageIndex}
          images={getUsedVehicleImage?.data?.images || []}
          existingCount={getUsedVehicleImage?.data?.images?.length || 0}
          onBack={() => setActiveTab("details")}
          onSave={handleMediaFormSave}
          onDeleteImage={handleDeleteImage}
          isSaving={isSaving}
          videoUrl={getUsedVehicleImage?.data?.video?.videoUrl}
        />
      )}
    </div>
  );
};

export default EditPostedVehicle;
