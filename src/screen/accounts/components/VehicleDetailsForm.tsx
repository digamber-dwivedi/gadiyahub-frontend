import React from "react";
import { VehicleDetailsProps } from "../postedUsedVehicle/type";

const VehicleDetailsForm = ({
  form,
  setForm,
  isSold,
  onSave,
  onNext,
  onSoldToggle,
  isSaving,
}: VehicleDetailsProps) => (
  <div className="space-y-4">
    {/* Price */}
    <div>
      <label className="label font-medium">Price</label>
      <input
        type="text"
        value={form.price}
        onChange={(e) => setForm((p: any) => ({ ...p, price: e.target.value }))}
        className="input input-bordered w-full focus:border-primary"
      />
    </div>

    {/* Odometer */}
    <div>
      <label className="label font-medium">Odometer</label>
      <input
        type="text"
        value={form.odometer}
        onChange={(e) =>
          setForm((p: any) => ({ ...p, odometer: e.target.value }))
        }
        className="input input-bordered w-full focus:border-primary"
      />
    </div>

    {/* Description */}
    <div>
      <label className="label font-medium">Description</label>
      <textarea
        rows={3}
        value={form.description}
        onChange={(e) =>
          setForm((p: any) => ({ ...p, description: e.target.value }))
        }
        className="textarea textarea-bordered w-full focus:border-primary"
      />
    </div>

    {/* Status & Sold */}
    <div className="flex gap-3">
      <label className="label gap-2 font-semibold text-sm text-primary">
        <input
          type="checkbox"
          checked={isSold}
          onChange={onSoldToggle}
          className="checkbox checkbox-primary w-[16px] h-[16px]"
        />
        Is Sold
      </label>
    </div>

    {/* Actions */}
    <div className="flex justify-between pt-2">
      <button
        onClick={onSave}
        disabled={isSaving}
        className="btn btn-primary btn-sm"
      >
        {isSaving ? (
          <span className="loading loading-spinner loading-sm" />
        ) : (
          "Save Changes"
        )}
      </button>
      <button onClick={onNext} className="btn btn-outline btn-sm">
        Next
      </button>
    </div>
  </div>
);

export default VehicleDetailsForm;
