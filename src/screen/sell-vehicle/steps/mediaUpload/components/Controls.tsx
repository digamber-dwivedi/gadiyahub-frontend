import React from "react";

export default function Controls({
  imagesCount,
  isSequencing,
  setIsSequencing,
  onSaveSequence,
}: {
  imagesCount: number;
  isSequencing: boolean;
  setIsSequencing: (v: boolean) => void;
  onSaveSequence: () => void;
}) {
  return (
    <div className="flex justify-between items-center sticky top-1 mt-2 mb-3">
      <p className="text-sm text-gray-500">
        Total Images: <strong>{imagesCount}</strong>
      </p>

      <button
        className="btn btn-primary"
        onClick={isSequencing ? onSaveSequence : () => setIsSequencing(true)}
        type="button"
      >
        {isSequencing ? "Save Sequence" : "Reorder Images"}
      </button>
    </div>
  );
}
