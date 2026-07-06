import { useEffect, useState } from "react";
import { useLazyDealerPointWebFilter } from "@/redux/services/new_vehicle";
import { dealerPointFilterItem } from "@/redux/services/new_vehicle/types";
import showToast from "@/shared/utils/toast";
import { buildDealerPayload } from "../utils";

export const useDealerSearch = (filters: any) => {
  const [dealers, setDealers] = useState<dealerPointFilterItem[]>([]);
  const [isButtonLoading, setIsButtonLoading] = useState(false);
  const [triggerDealerSearch, { isLoading }] = useLazyDealerPointWebFilter();

  // Initial load
  useEffect(() => {
    (async () => {
      try {
        const payload = buildDealerPayload(filters);
        const response = await triggerDealerSearch(payload).unwrap();
        setDealers(response?.data || []);
      } catch (error) {
        console.error("Initial dealer load failed:", error);
      }
    })();
  }, []);

  // Search handler
  const handleSearch = async () => {
    setIsButtonLoading(true);
    try {
      const payload = buildDealerPayload(filters);
      const response = await triggerDealerSearch(payload).unwrap();
      setDealers(response?.data || []);
    } catch (error) {
      showToast.error("Dealer search failed");
      console.error(error);
    } finally {
      setIsButtonLoading(false);
    }
  };

  return { dealers, isLoading, isButtonLoading, handleSearch };
};
