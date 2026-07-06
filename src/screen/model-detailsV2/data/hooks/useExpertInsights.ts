import { useEffect, useState } from "react";

type ExpertTab = {
  sectionId: string;
  title: string;
  slug: string;
  displayOrder: number;
};

type ExpertSection = {
  id: string;
  title: string;
  slug: string;
  body: string;
  displayOrder: number;
};

type ExpertInsightsResponse = {
  tabs: ExpertTab[];
  firstSection: ExpertSection;
};

export const useExpertInsights = (modelId?: number) => {
  const [data, setData] = useState<ExpertInsightsResponse | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!modelId) return;

    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `https://coupon-caused-literature-driving.trycloudflare.com/api/blog/web/preview-by-entity?entityType=1&entityId=${modelId}`
        );
        const json = await res.json();

        if (json?.succeeded) {
          setData(json.data);
        }
      } catch (err) {
        console.error("Expert Insights API error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [modelId]);

  return { data, loading };
};