import Spinner from './Spinner'

export default function LoadingButton({ loading = false, children, className = '', disabled, ...props }) {
  return (
    <button
      disabled={loading || disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-md bg-navy px-5 py-2.5 text-sm
        font-medium text-white transition duration-150 hover:bg-navy-dark active:scale-[0.97]
        focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold
        disabled:cursor-not-allowed disabled:opacity-60 disabled:active:scale-100 ${className}`}
      {...props}
    >
      {loading && <Spinner className="h-4 w-4" />}
      {children}
    </button>
  )
}
