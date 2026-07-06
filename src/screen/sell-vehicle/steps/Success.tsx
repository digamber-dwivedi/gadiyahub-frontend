import { useEffect } from "react";
import { RippleButton } from "@/components/ui/button";
import { APP_ROUTES } from "@/shared/constants";
import { useRouter } from "next/navigation";
import SuccessCard from "../components/SuccessCard";
import { useDispatch } from "react-redux";
import { resetSellVehicle } from "@/redux/slices/sellVehicleSlice";

export default function Success() {
  const router = useRouter();
  const dispatch = useDispatch();

  useEffect(() => {
    return () => {
      dispatch(resetSellVehicle()); // 🔄 reset on leave
    };
  }, []);

  return (
    <>
      <div className="text-center sm:min-h-[400px] min-h-[350px] space-y-2 flex flex-col items-center justify-center sm:space-y-6 sm:px-4">
        <SuccessCard />
        <div className="flex gap-5 items-center max-w-[500px] sm:mt-8 mt-4 w-full justify-center">
          <button
            className="btn btn-outline btn-primary mb-6 rounded-full"
            onClick={() => dispatch(resetSellVehicle())}
          >
            + Add more vehicle
          </button>
          <RippleButton
            className="btn btn-primary rounded-full mb-6 w-[48%] max-sm:text-xs truncate"
            onClick={() => router.push(APP_ROUTES.VEHICLE_LIST)}
          >
            View My Posted Vehicles
          </RippleButton>
        </div>
      </div>
    </>
  );
}
