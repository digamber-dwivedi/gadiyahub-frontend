"use client";

import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import ImageGridSection from "./components/ImageGridSection";
import ImageViewerModal from "./components/ImageViewerModal";
import PickerModal from "./components/PickerModal";
import { setStep, updateFormFields } from "@/redux/slices/sellVehicleSlice";
import BottomNav from "../../components/ui/BottomNav";

const MAX_IMAGES = 15;
const MAX_VIDEO_DURATION = 60;

export default function MediaUpload({
  imageFilesRef,
}: {
  imageFilesRef: React.MutableRefObject<File[]>;
}) {
  const dispatch = useDispatch();

  // 🔥 Redux images (ONLY preview data)
  const images = useSelector(
    (state: any) => state.sellVehicle.formFields.images || [],
  );

  const imageUrls = images.map((i: any) => i.previewUrl);
  const imageOrders = images.map((i: any) => i.sortOrder);

  const [sortMode, setSortMode] = useState(false);
  const [showPicker, setShowPicker] = useState(false);
  const [replaceIndex, setReplaceIndex] = useState<number | null>(null);
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);

  const cameraInputRef = React.useRef<HTMLInputElement | null>(null);
  const galleryInputRef = React.useRef<HTMLInputElement | null>(null);
  const replaceGalleryInputRef = React.useRef<HTMLInputElement | null>(null);
  const videoInputRef = React.useRef<HTMLInputElement | null>(null);

  const nextIndex = imageUrls.length;

  /* ================= IMAGE SELECT ================= */
  const onSelectImages = (files: FileList | null) => {
    if (!files) return;
    const remaining = MAX_IMAGES - imageUrls.length;
    if (remaining <= 0) return;

    const selected = Array.from(files).slice(0, remaining);

    // ✅ FILES parent ref me
    imageFilesRef.current.push(...selected);

    // ✅ PREVIEW redux me
    const newImages = selected.map((file, idx) => ({
      previewUrl: URL.createObjectURL(file),
      sortOrder: imageUrls.length + idx + 1,
    }));

    dispatch(
      updateFormFields({
        images: [...images, ...newImages],
      }),
    );

    setShowPicker(false);
  };

  /* ================= REMOVE ================= */
  const removeImage = (index: number) => {
    imageFilesRef.current.splice(index, 1);

    const updated = images
      .filter((_: any, i: number) => i !== index)
      .map((img: any, i: number) => ({ ...img, sortOrder: i + 1 }));

    dispatch(updateFormFields({ images: updated }));
  };

  /* ================= REPLACE ================= */
  const onReplaceImage = (files: FileList | null) => {
    if (!files || replaceIndex === null) return;

    const file = files[0];
    imageFilesRef.current[replaceIndex] = file;

    const url = URL.createObjectURL(file);

    const updated = images.map((img: any, i: number) =>
      i === replaceIndex ? { ...img, previewUrl: url } : img,
    );

    dispatch(updateFormFields({ images: updated }));

    setReplaceIndex(null);
    setShowPicker(false);
  };

  /* ================= SORT ================= */
  const startSortMode = () => {
    dispatch(
      updateFormFields({
        images: images.map((img: any) => ({ ...img, sortOrder: 0 })),
      }),
    );
    setSortMode(true);
  };

  const handleSortClick = (index: number) => {
    if (!sortMode) return;

    const current = imageOrders[index];
    let updated = [...images];

    if (current > 0) {
      updated = updated.map((img) =>
        img.sortOrder > current
          ? { ...img, sortOrder: img.sortOrder - 1 }
          : img,
      );
      updated[index] = { ...updated[index], sortOrder: 0 };
    } else {
      const nextOrder = Math.max(0, ...imageOrders) + 1;
      updated[index] = { ...updated[index], sortOrder: nextOrder };
    }

    dispatch(updateFormFields({ images: updated }));
  };

  const applySort = () => {
    const combined = [...images].sort(
      (a, b) => (a.sortOrder || 999) - (b.sortOrder || 999),
    );

    const reordered = combined.map((img, i) => ({
      ...img,
      sortOrder: i + 1,
    }));

    dispatch(updateFormFields({ images: reordered }));
    setSortMode(false);
  };

  /* ================= VIDEO ================= */
  const onSelectVideo = (files: FileList | null) => {
    if (!files || !files[0]) return;
    const file = files[0];
    const url = URL.createObjectURL(file);

    const videoEl = document.createElement("video");
    videoEl.preload = "metadata";
    videoEl.src = url;
    videoEl.onloadedmetadata = () => {
      if (videoEl.duration > MAX_VIDEO_DURATION) {
        dispatch(updateFormFields({ videoUrl: "" }));
        return;
      }
      dispatch(updateFormFields({ videoUrl: url }));
    };
  };

  return (
    <div className="space-y-5  sm:px-4">
      <ImageGridSection
        images={imageUrls}
        imageOrders={imageOrders}
        sortMode={sortMode}
        nextIndex={nextIndex}
        onAdd={() => setShowPicker(true)}
        onImageClick={(i: number) => {
          if (sortMode) handleSortClick(i);
          else setViewerIndex(i);
        }}
        onRemove={removeImage}
        onReplace={(i: number) => {
          setReplaceIndex(i);
          setShowPicker(true);
        }}
        onToggleSort={sortMode ? applySort : startSortMode}
      />

      <ImageViewerModal
        images={imageUrls}
        viewerIndex={viewerIndex}
        onClose={() => setViewerIndex(null)}
      />
      {/* CAMERA */}
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        hidden
        onChange={(e) =>
          replaceIndex !== null
            ? onReplaceImage(e.target.files)
            : onSelectImages(e.target.files)
        }
      />

      {/* GALLERY */}
      <input
        ref={galleryInputRef}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={(e) => onSelectImages(e.target.files)}
      />

      {/* REPLACE */}
      <input
        ref={replaceGalleryInputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => onReplaceImage(e.target.files)}
      />

      {/* VIDEO */}
      <input
        ref={videoInputRef}
        type="file"
        accept="video/*"
        hidden
        onChange={(e) => onSelectVideo(e.target.files)}
      />
      <PickerModal
        show={showPicker}
        replaceIndex={replaceIndex}
        onClose={() => {
          setShowPicker(false);
          setReplaceIndex(null);
        }}
        onCamera={() => cameraInputRef.current?.click()}
        onGallery={() =>
          replaceIndex !== null
            ? replaceGalleryInputRef.current?.click()
            : galleryInputRef.current?.click()
        }
      />
      <BottomNav onNext={() => dispatch(setStep(8))} />
    </div>
  );
}
