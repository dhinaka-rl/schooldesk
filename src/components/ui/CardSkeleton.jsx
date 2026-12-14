export default function CardSkeleton({ count = 3 }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="rounded-lg border border-line border-t-2 border-t-gold/40 bg-white p-6">
          <div className="skeleton h-4 w-24" />
          <div className="skeleton mt-5 h-10 w-20" />
        </div>
      ))}
    </div>
  )
}
