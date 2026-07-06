export default function GridSkeleton() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-6">
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          className="h-[180px] bg-gray-200 rounded-lg animate-pulse"
        />
      ))}
    </div>
  );
}