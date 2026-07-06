"use client";

const ProfileSkeleton = () => {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Avatar + Name */}
      <div className="flex items-center gap-4">
        <div className="w-20 h-20 rounded-full bg-gray-300" />
        <div className="flex-1 space-y-2">
          <div className="h-5 w-40 bg-gray-300 rounded" />
          <div className="h-4 w-32 bg-gray-200 rounded" />
        </div>
      </div>

      {/* Form fields skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {Array(5)
          .fill(0)
          .map((_, i) => (
            <div key={i} className="h-15 bg-gray-200 rounded" />
          ))}
      </div>

      {/* Save button */}
      <div className="h-10 w-40 bg-gray-300 rounded-full" />
    </div>
  );
};

export default ProfileSkeleton;
