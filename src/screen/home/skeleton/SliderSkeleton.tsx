export default function SliderSkeleton() {
  return (
    <div className="flex gap-4 overflow-hidden py-6">
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className="w-[240px] h-[200px] bg-gray-200 rounded-lg animate-pulse"
        />
      ))}
    </div>
  );
}
