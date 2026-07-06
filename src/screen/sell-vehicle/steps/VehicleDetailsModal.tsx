import { useState } from "react";
import { VehicleFormData } from "@/types/vehicle";
import { VEHICLE_FIELDS } from "../constants/vehicleFields";
import { VehicleDetailProps } from "../type";

export default function VehicleDetailsModal({
  data,
  onClose,
  onBack,
}: VehicleDetailProps) {
  const [editableData, setEditableData] = useState<VehicleFormData>({
    ...data,
  });

  const renderValue = (value: any, key?: keyof VehicleFormData): string => {
    if (value instanceof File) return value.name;
    if (Array.isArray(value)) {
      return value
        .map((v) => (v instanceof File ? v.name : String(v)))
        .join(", ");
    }
    if (typeof value === "boolean") return value ? "Yes" : "No";
    if (key === "chassis" && typeof value === "string") {
      if (value.length > 5) {
        const visible = value.slice(0, value.length - 5);
        const hidden = "*".repeat(5);
        return visible + hidden;
      }
    }
    return value ?? "—";
  };

  const handleChange = (key: keyof VehicleFormData, value: string) => {
    setEditableData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    onClose();
  };

  return (
    <>
      <input
        type="checkbox"
        id="vehicle-details-modal"
        className="modal-toggle"
        defaultChecked
      />
      <div className="modal modal-open">
        <div className="modal-box max-w-2xl p-3">
          <h3 className="font-bold text-xl mb-4">Vehicle Details</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 h-[60vh] overflow-auto">
            {VEHICLE_FIELDS?.map(({ label, icon, key }) => (
              <div
                key={key}
                className="flex items-start gap-3 bg-base-200 sm:p-3 p-2 rounded shadow-sm justify-between"
              >
                <div className="flex gap-3">
                  <div className="text-primary text-lg">{icon}</div>
                  <div>
                    <p className="text-sm text-gray-500">{label}</p>
                    <p className="font-semibold text-sm">
                      {renderValue(editableData[key as keyof typeof editableData], key as keyof VehicleFormData)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-between mt-6">
            <button
              className="btn btn-outline btn-primary h-fit py-[6px] rounded-full"
              onClick={onBack}
            >
              Back
            </button>
            <button
              onClick={handleSave}
              className="btn btn-primary h-fit py-[6px] rounded-full"
            >
              Save & Continue
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
