import { useSearchParams, Link } from 'react-router-dom';

export default function Result() {
  const [searchParams] = useSearchParams();
  const success = searchParams.get('success') === 'true';
  const id = searchParams.get('id');

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-8">
      <div className="max-w-md w-full p-4 sm:p-6 lg:p-8">
        {success ? (
          <div className="text-center space-y-3 sm:space-y-4">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-green-500 rounded-full mx-auto flex items-center justify-center">
              <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-xl sm:text-2xl font-medium text-gray-900">Booking Confirmed</h2>
            <p className="text-xs sm:text-sm text-gray-600">Ref ID: {id || 'HUF54830'}</p>
            <Link 
              to="/"
              className="inline-block px-5 sm:px-6 py-2 bg-gray-200 text-gray-800 text-sm sm:text-base rounded-lg hover:bg-gray-300 active:bg-gray-400 transition-colors"
            >
              Back to Home
            </Link>
          </div>
        ) : (
          <div className="text-center space-y-3 sm:space-y-4">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-red-500 rounded-full mx-auto flex items-center justify-center">
              <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <h2 className="text-xl sm:text-2xl font-medium text-gray-900">Booking Failed</h2>
            <p className="text-xs sm:text-sm text-gray-600">Please try again or contact support</p>
            <Link 
              to="/"
              className="inline-block px-5 sm:px-6 py-2 bg-gray-200 text-gray-800 text-sm sm:text-base rounded-lg hover:bg-gray-300 active:bg-gray-400 transition-colors"
            >
              Back to Home
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
