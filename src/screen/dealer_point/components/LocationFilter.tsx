import {
  useGetState,
  useGetDistrict,
  useGetCity,
} from "@/redux/services/account";

const LocationFilter = ({ filters, setFilters }: any) => {
  const { data: stateData } = useGetState();

  const { data: districtData } = useGetDistrict(
    { stateId: filters.stateId || 0 },
    { skip: !filters.stateId } // Skip if stateId is not selected
  );

  const { data: cityData } = useGetCity(
    { districtId: filters.districtId || 0 },
    { skip: !filters.districtId } // Skip if districtId is not selected
  );

  return (
    <div className="space-y-3">
      {/* State Dropdown */}
      <select
        value={filters.state}
        onChange={(e) => {
          const name = e.target.value;
          const item = stateData?.data?.find((s) => s.name === name);
          setFilters((prev: any) => ({
            ...prev,
            state: name,
            stateId: item?.id ?? 0,
            district: "",
            districtId: null,
            city: "",
            cityId: null,
          }));
        }}
        className="select w-full font-semibold focus:outline-0 focus:border-primary text-primary shadow"
      >
        <option value="">Select State</option>
        {stateData?.data?.map((item) => (
          <option key={item.id} value={item.name}>
            {item.name}
          </option>
        ))}
      </select>

      {/* District Dropdown */}
      <select
        value={filters.district}
        onChange={(e) => {
          const name = e.target.value;
          const item = districtData?.data?.find((d) => d.name === name);
          setFilters((prev: any) => ({
            ...prev,
            district: name,
            districtId: item?.id ?? 0,
            city: "",
            cityId: null,
          }));
        }}
        className="select w-full font-semibold focus:outline-0 focus:border-primary text-primary shadow"
        disabled={!filters.stateId}
      >
        <option value="">Select District</option>
        {districtData?.data?.map((item) => (
          <option key={item.id} value={item.name}>
            {item.name}
          </option>
        ))}
      </select>

      {/* City Dropdown */}
      <select
        value={filters.city}
        onChange={(e) => {
          const name = e.target.value;
          const item = cityData?.data?.find((c) => c.name === name);
          setFilters((prev: any) => ({
            ...prev,
            city: name,
            cityId: item?.id ?? 0,
          }));
        }}
        className="select w-full font-semibold focus:outline-0 focus:border-primary text-primary shadow"
        disabled={!filters.districtId}
      >
        <option value="">Select City</option>
        {cityData?.data?.map((item) => (
          <option key={item.id} value={item.name}>
            {item.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default LocationFilter;
