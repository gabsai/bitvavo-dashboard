export default function SkeletonChart() {
  return (
    <div className="animate-pulse rounded-xl bg-gray-900 p-6 ring-1 ring-gray-800">
      <div className="mb-4 h-5 w-48 rounded bg-gray-700" />
      <div className="space-y-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex items-center gap-3">
            <div className="h-4 w-20 rounded bg-gray-800" />
            <div
              className="h-8 rounded bg-gray-700"
              style={{ width: `${80 - i * 15}%` }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
