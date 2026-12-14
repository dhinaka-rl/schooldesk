export default function getErrorMessage(error) {
  if (error?.code === 'ECONNABORTED') {
    return 'The request took too long. Check your connection and try again.'
  }
  if (!error?.response) {
    return 'Network error. Please check your internet connection.'
  }
  const status = error.response.status
  if (status === 401) return 'Your session has expired. Please log in again.'
  if (status === 403) return "You don't have permission to view this."
  if (status === 404) return 'The requested data was not found.'
  if (status >= 500) return 'Something went wrong on our server. Please try again.'
  return 'Something went wrong. Please try again.'
}
