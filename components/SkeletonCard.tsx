export default function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-xl bg-gray-900 p-5 ring-1 ring-gray-800">
      <div className="mb-3 flex items-center gap-2">
        <div className="h-3 w-3 rounded-full bg-gray-700" />
        <div className="h-4 w-24 rounded bg-gray-700" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        {[...Array(4)].map((_, i) => (
          <div key={i}>
            <div className="mb-1 h-3 w-16 rounded bg-gray-800" />
            <div className="h-4 w-20 rounded bg-gray-700" />
          </div>
        ))}
      </div>
    </div>
  );
}
