interface ShimmerProps {
  type?: 'card' | 'details' | 'checkout';
}

export default function Loading({ type = 'card' }: ShimmerProps) {
  if (type === 'details') {
    return (
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 py-3 sm:py-6 lg:py-8">
        {/* Back button shimmer */}
        <div className="flex items-center gap-2 mb-3 sm:mb-4 lg:mb-6">
          <div className="w-8 h-8 bg-gray-200 rounded-full animate-pulse relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[shimmer_1.5s_infinite]" />
          </div>
          <div className="h-4 w-16 bg-gray-200 rounded animate-pulse relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[shimmer_1.5s_infinite]" />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-3 sm:gap-4 lg:gap-8 mb-4 sm:mb-6">
          {/* Main image shimmer */}
          <div className="w-full lg:w-9/12 h-[250px] sm:h-[400px] lg:h-[500px] bg-gray-200 rounded-lg sm:rounded-xl animate-pulse relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[shimmer_1.5s_infinite]" />
          </div>

          {/* Price card shimmer */}
          <div className="w-full lg:w-3/12">
            <div className="bg-white p-4 sm:p-5 rounded-lg sm:rounded-xl h-[200px] sm:h-[250px] animate-pulse relative overflow-hidden shadow-sm">
              <div className="space-y-4">
                <div className="h-6 bg-gray-200 w-1/2 rounded" />
                <div className="h-10 bg-gray-200 rounded" />
                <div className="space-y-2">
                  <div className="h-4 bg-gray-200 w-full rounded" />
                  <div className="h-4 bg-gray-200 w-2/3 rounded" />
                </div>
                <div className="h-10 bg-gray-200 w-full rounded mt-auto" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[shimmer_1.5s_infinite]" />
            </div>
          </div>
        </div>

        {/* Content shimmer */}
        <div className="w-full lg:w-9/12 space-y-4 sm:space-y-5">
          <div className="h-6 sm:h-8 bg-gray-200 rounded w-2/3 sm:w-1/2 animate-pulse relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[shimmer_1.5s_infinite]" />
          </div>
          <div className="h-4 bg-gray-200 rounded w-full animate-pulse relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[shimmer_1.5s_infinite]" />
          </div>
          <div className="h-4 bg-gray-200 rounded w-5/6 animate-pulse relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[shimmer_1.5s_infinite]" />
          </div>

          {/* Date/Time selection shimmer */}
          <div className="mt-6 space-y-4">
            <div className="h-5 bg-gray-200 w-24 rounded" />
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 sm:gap-3">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-16 bg-gray-200 rounded-lg animate-pulse relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[shimmer_1.5s_infinite]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'checkout') {
    return (
      <div className="max-w-6xl mx-auto px-3 sm:px-4 lg:px-6 py-4 sm:py-6 lg:py-10">
        {/* Back button and title shimmer */}
        <div className="flex items-center gap-2 mb-4 sm:mb-6 lg:mb-8">
          <div className="w-8 h-8 bg-gray-200 rounded-full animate-pulse relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[shimmer_1.8s_infinite]" />
          </div>
          <div className="h-5 w-20 bg-gray-200 rounded animate-pulse relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[shimmer_1.8s_infinite]" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_0.7fr] gap-4 sm:gap-6 lg:gap-8">
          {/* Form section shimmer */}
          <div className="bg-[#f8f8f8] rounded-lg sm:rounded-xl p-4 sm:p-5 lg:p-6 space-y-4 sm:space-y-5 lg:space-y-6">
            {/* Name and Email fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {[...Array(2)].map((_, i) => (
                <div key={i} className="space-y-1.5">
                  <div className="h-4 bg-gray-200 w-16 rounded animate-pulse relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[shimmer_1.8s_infinite]" />
                  </div>
                  <div className="h-10 sm:h-11 bg-gray-200 rounded-lg animate-pulse relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[shimmer_1.8s_infinite]" />
                  </div>
                </div>
              ))}
            </div>

            {/* Promo code section */}
            <div className="flex gap-2">
              <div className="flex-1 h-10 sm:h-11 bg-gray-200 rounded-lg animate-pulse relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[shimmer_1.8s_infinite]" />
              </div>
              <div className="w-20 sm:w-24 h-10 sm:h-11 bg-gray-200 rounded-lg animate-pulse relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[shimmer_1.8s_infinite]" />
              </div>
            </div>

            {/* Terms checkbox */}
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-gray-200 rounded animate-pulse relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[shimmer_1.8s_infinite]" />
              </div>
              <div className="h-4 bg-gray-200 w-48 rounded animate-pulse relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[shimmer_1.8s_infinite]" />
              </div>
            </div>
          </div>

          {/* Summary section shimmer */}
          <div className="bg-[#f8f8f8] rounded-lg sm:rounded-xl p-4 sm:p-5 lg:p-6 space-y-4 sm:space-y-5">
            {/* Booking details */}
            <div className="space-y-3">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="flex justify-between items-center">
                  <div className="h-4 bg-gray-200 w-20 rounded animate-pulse relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[shimmer_1.8s_infinite]" />
                  </div>
                  <div className="h-4 bg-gray-200 w-24 rounded animate-pulse relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[shimmer_1.8s_infinite]" />
                  </div>
                </div>
              ))}
            </div>

            {/* Price breakdown */}
            <div className="space-y-2">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="flex justify-between items-center">
                  <div className="h-4 bg-gray-200 w-16 rounded animate-pulse relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[shimmer_1.8s_infinite]" />
                  </div>
                  <div className="h-4 bg-gray-200 w-20 rounded animate-pulse relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[shimmer_1.8s_infinite]" />
                  </div>
                </div>
              ))}
            </div>

            {/* Pay button */}
            <div className="h-11 bg-gray-200 rounded-lg animate-pulse relative overflow-hidden mt-6">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[shimmer_1.8s_infinite]" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 py-4 sm:py-6 lg:py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="bg-white rounded-lg sm:rounded-xl border border-gray-200 overflow-hidden h-[350px] sm:h-[400px]">
            {/* Image shimmer */}
            <div className="h-44 sm:h-52 bg-gray-200 animate-pulse relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[shimmer_2.2s_infinite]" />
            </div>

            <div className="p-3 sm:p-4 lg:p-5 space-y-3 sm:space-y-4">
              {/* Title and location */}
              <div className="flex justify-between items-start gap-2 sm:gap-3">
                <div className="h-4 sm:h-5 bg-gray-200 rounded w-3/5 animate-pulse relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[shimmer_2.2s_infinite]" />
                </div>
                <div className="h-4 sm:h-5 bg-gray-200 rounded w-1/4 animate-pulse relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[shimmer_2.2s_infinite]" />
                </div>
              </div>

              {/* Description */}
              <div className="space-y-1.5">
                <div className="h-3 sm:h-4 bg-gray-200 rounded w-full animate-pulse relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[shimmer_2.2s_infinite]" />
                </div>
                <div className="h-3 sm:h-4 bg-gray-200 rounded w-4/5 animate-pulse relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[shimmer_2.2s_infinite]" />
                </div>
              </div>

              {/* Price and button */}
              <div className="flex justify-between items-center pt-2 sm:pt-3 mt-auto">
                <div className="space-y-1">
                  <div className="h-3 bg-gray-200 rounded w-8 animate-pulse relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[shimmer_2.2s_infinite]" />
                  </div>
                  <div className="h-5 bg-gray-200 rounded w-16 animate-pulse relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[shimmer_2.2s_infinite]" />
                  </div>
                </div>
                <div className="h-8 sm:h-9 bg-gray-200 rounded-lg w-24 sm:w-28 animate-pulse relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[shimmer_2.2s_infinite]" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
