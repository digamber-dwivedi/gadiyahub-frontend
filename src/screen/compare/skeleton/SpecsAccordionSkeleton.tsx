const SpecsAccordionSkeleton = () => (
  <div className="animate-pulse mt-6 space-y-4">
    <div className="h-6 bg-gray-300 rounded w-1/3"></div>
    {[...Array(5)].map((_, i) => (
      <div key={i} className="h-16 bg-gray-200 rounded w-full"></div>
    ))}
  </div>
);
export default SpecsAccordionSkeleton;
