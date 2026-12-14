import { Link } from 'react-router-dom'
import getErrorMessage from '../../utils/getErrorMessage'

export default function ErrorState({ error, onRetry }) {
  const status = error?.response?.status
  // 401/403-la retry panni payan illa, so Try Again-ku badhula "Go to dashboard"
  const canRetry = status !== 401 && status !== 403 && onRetry

  return (
    <div role="alert" className="animate-rise flex flex-col items-center justify-center rounded-lg border border-wine/25 bg-white px-4 py-16 text-center">
      <svg className="mb-4 h-11 w-11 text-wine" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v4m0 4h.01M10.3 3.9L2.4 17.5A2 2 0 004.1 20.5h15.8a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z" />
      </svg>
      <p className="max-w-md font-serif text-wine">{getErrorMessage(error)}</p>
      {canRetry ? (
        <button
          onClick={onRetry}
          className="mt-5 rounded-md bg-wine px-5 py-2.5 text-sm font-medium text-white transition duration-150 hover:brightness-110 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine"
        >
          Try Again
        </button>
      ) : (
        <Link to="/" className="mt-5 rounded-md bg-navy px-5 py-2.5 text-sm font-medium text-white transition hover:bg-navy-dark">
          Go to dashboard
        </Link>
      )}
    </div>
  )
}
