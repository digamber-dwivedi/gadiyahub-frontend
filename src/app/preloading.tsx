export default function Preloading() {
  return (
    <>
      {/* Custom Loader with #20569c (oklch(65% 0.241 354.308)) */}
      <div className="flex items-center justify-center h-screen bg-white">
        <div className="flex-col gap-4 w-full flex items-center justify-center">
          <div className="w-20 h-20 border-4 border-transparent text-primary text-4xl animate-spin flex items-center justify-center border-t-primary rounded-full">
            <div className="w-16 h-16 border-4 border-transparent text-red-400 text-2xl animate-spin flex items-center justify-center border-t-red-400 rounded-full"></div>
          </div>
        </div>
      </div>
    </>
  );
}
