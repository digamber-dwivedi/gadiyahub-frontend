// src/components/account/ProfileAvatar.tsx
"use client";

import { useRef, useState, useEffect } from "react";
import { FaCamera } from "react-icons/fa";
import ImageWrapper from "@/components/comman/ImageWrapper";
import { ProfileAvatarProps } from "../type";

const ProfileAvatar = ({
  src = "/avatar.png",
  alt = "avatar",
  onUpload,
  onSelect,
  firstName = "",
  lastName = "",
  email = "",
  size = "md:w-24 md:h-24 w-16 h-16",
}: ProfileAvatarProps) => {
  const [preview, setPreview] = useState(src);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setPreview(src);
  }, [src]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      setPreview(result);
      onSelect?.(result);
    };
    reader.readAsDataURL(file);

    if (onUpload) {
      try {
        setLoading(true);
        await onUpload(file);
      } finally {
        setLoading(false);
      }
    }

    e.target.value = "";
  };

  const openFilePicker = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
      fileInputRef.current.click();
    }
  };

  return (
    <div className="flex items-center gap-4 sm:gap-6">
      {/* Avatar */}
      <div className={`relative ${size}`}>
        <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-white shadow">
          <ImageWrapper
            key={preview}
            src={preview}
            alt={alt}
            width={200}
            height={200}
            className="w-full h-full object-cover"
            fallbackSrc="/avatar.png"
          />
        </div>

        {/* Always visible edit button */}
        <button
          type="button"
          onClick={openFilePicker}
          aria-label="Change profile picture"
          className="absolute -bottom-1 -right-1 z-10 h-8 w-8 rounded-full bg-primary text-white flex items-center justify-center shadow-md hover:scale-105 transition"
        >
          {loading ? (
            <span className="loading loading-spinner loading-xs" />
          ) : (
            <FaCamera className="text-sm" />
          )}
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          hidden
          onChange={handleFileChange}
        />
      </div>

      {/* User Info */}
      <div>
        <p className="font-bold text-base md:text-xl text-gray-900 capitalize">
          {firstName} {lastName}
        </p>
        {email && <p className="text-gray-500 text-xs sm:text-sm">{email}</p>}
      </div>
    </div>
  );
};

export default ProfileAvatar;
