import { APP_ROUTES } from "@/shared/constants";
import Link from "next/link";
import { useSelector } from "react-redux";

interface LoginPopupProps {
  show: boolean;
  onClose: () => void;
  message?: string;
}

const LoginPopup: React.FC<LoginPopupProps> = ({ show, onClose, message }) => {
  const { user: userAuth } = useSelector((state: any) => state.auth);
  const isLoggedIn = !!userAuth?.userId && !!userAuth?.accessToken;

  if (!show || isLoggedIn) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black/60 bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg max-w-sm text-center shadow-lg">
        <h2 className="text-xl font-bold text-red-600 mb-4">Login Required</h2>
        <p className="text-sm text-gray-700 mb-6">
          {message || "You are not logged in. Please log in to continue."}
        </p>
        <div className="flex justify-center gap-4">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
          >
            Cancel
          </button>
          <Link
            href={APP_ROUTES.LOGIN}
            className="px-4 py-2 bg-primary text-white rounded hover:bg-primary-dark"
          >
            Login Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPopup;
