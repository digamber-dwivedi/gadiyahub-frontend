import { useEffect } from "react";

type Filter = {
  label: string;
  options: string[];
};

type NamedItem = {
  name: string;
};

const usePopulateFilterOptions = (
  data: NamedItem[] | undefined,
  label: string,
  setFilters: React.Dispatch<React.SetStateAction<Filter[]>>
) => {
  useEffect(() => {
    if (!data?.length) return;
    const options = data.map((item) => item.name);
    setFilters((prev) =>
      prev.map((f) => (f.label === label ? { ...f, options } : f))
    );
  }, [data, label, setFilters]);
};

export default usePopulateFilterOptions;
