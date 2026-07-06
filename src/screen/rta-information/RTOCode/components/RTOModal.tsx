import { FaTimes } from "react-icons/fa";

const RTOModal = ({ rto, state, onClose }: any) => {
  if (!rto) return null;
  return (
    <div className="fixed inset-0 bg-[#000000a3] flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 relative mx-3">
        <button
          onClick={onClose}
          className="absolute top-2 right-3 text-gray-500 hover:text-gray-800"
        >
          <FaTimes />
        </button>

        <img
          src={rto.image}
          alt={rto.city}
          className="w-full h-48 object-cover rounded-xl mb-4"
        />
        <h3 className="text-2xl font-bold text-primary mb-2">{rto.city}</h3>
        <p className="text-gray-700 mb-1">
          <strong>State:</strong> {state}
        </p>
        <p className="text-gray-700 mb-1">
          <strong>Address:</strong> {rto.address}
        </p>
        <p className="text-gray-700 mb-1">
          <strong>Phone:</strong> {rto.phone}
        </p>
        <p className="text-gray-700">
          <strong>Email:</strong> {rto.email}
        </p>
      </div>
    </div>
  );
};

export default RTOModal;
