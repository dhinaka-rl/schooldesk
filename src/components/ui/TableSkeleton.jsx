export default function TableSkeleton({ rows = 6, cols = 4 }) {
  return (
    <div className="space-y-3 rounded-lg border border-line bg-white p-4" aria-busy="true" aria-label="Loading table">
      <div className="skeleton h-9" />
      {Array.from({ length: rows }).map((_, r) => (
        <div key={r} className="flex gap-4">
          {Array.from({ length: cols }).map((_, c) => (
            <div key={c} className="skeleton h-6 flex-1" />
          ))}
        </div>
      ))}
    </div>
  )
}
