export default function EmptyState({ message = 'No data found.', hint, action }) {
  return (
    <div className="animate-rise flex flex-col items-center justify-center rounded-lg border border-dashed border-line bg-white px-4 py-16 text-center">
      <svg className="mb-4 h-11 w-11 text-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20 13V7a2 2 0 00-2-2H6a2 2 0 00-2 2v6m16 0v4a2 2 0 01-2 2H6a2 2 0 01-2-2v-4m16 0h-4l-1 2H9l-1-2H4" />
      </svg>
      <p className="font-serif text-lg text-navy">{message}</p>
      {hint && <p className="mt-2 max-w-sm text-sm text-muted">{hint}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}
