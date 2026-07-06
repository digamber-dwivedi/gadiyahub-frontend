import { FaUser, FaCar, FaGasPump, FaIdCard, FaShieldAlt, FaCheckCircle, FaBarcode } from "react-icons/fa";

type VehicleDetails = {
  owner: string;
  registrationNumber: string;
  vehicleName: string;
  fuel: string;
  insurance: string;
  fitness: string;
  rcStatus: string;
  chassis: string;
};

type Props = {
  data: VehicleDetails;
    onBack: () => void;
  onClose: () => void;
};

export default function VehicleDetailsModal({ data, onClose, onBack }: Props) {
  const fields = [
    { label: "Owner Name", icon: <FaUser />, value: data.owner },
    { label: "Registration Number", icon: <FaIdCard />, value: data.registrationNumber },
    { label: "Vehicle Name", icon: <FaCar />, value: data.vehicleName },
    { label: "Fuel Type", icon: <FaGasPump />, value: data.fuel },
    { label: "Insurance", icon: <FaShieldAlt />, value: data.insurance },
    { label: "Fitness", icon: <FaCheckCircle />, value: data.fitness },
    { label: "RC Status", icon: <FaIdCard />, value: data.rcStatus },
    { label: "Chassis No.", icon: <FaBarcode />, value: data.chassis },
  ];

  return (
    <>
      <input type="checkbox" id="vehicle-details-modal" className="modal-toggle" defaultChecked />
      <div className="modal modal-open">
        <div className="modal-box max-w-2xl p-3">
          <h3 className="font-bold text-xl mb-4">Vehicle Details</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-sm:h-[60vh] overflow-auto">
            {fields.map(({ label, icon, value }) => (
              <div key={label} className="flex items-start gap-3 bg-base-200 sm:p-3 p-2 rounded shadow-sm">
                <div className="text-primary text-lg">{icon}</div>
                <div>
                  <p className="text-sm text-gray-500">{label}</p>
                  <p className="font-semibold">{value}</p>
                </div>
              </div>
            ))}
          </div>

         <div className="flex justify-between mt-6">
            <button className="btn btn-outline" onClick={onBack}>
              Back
            </button>
            <button onClick={onClose} className="btn btn-primary">
              Continue
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
