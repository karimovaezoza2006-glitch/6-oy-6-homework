export default function SkeletonCard() {
  return (
    <div className="p-5 rounded-xl shadow-md animate-pulse bg-gray-100">
      <div className="w-full h-48 bg-gray-300 rounded-lg"></div>
      <div className="h-4 bg-gray-300 rounded mt-4 w-3/4"></div>
      <div className="h-4 bg-gray-300 rounded mt-2 w-1/2"></div>
    </div>
  );
}
