import { Link } from "react-router-dom";

type Props = {
  id: number;
  title: string;
  price: number;
  location: string;
  image_url?: string;
};

export default function ExperienceCard({
  id,
  title,
  price,
  location,
  image_url,
}: Props) {
  return (
    <div className="flex flex-col bg-white rounded-lg sm:rounded-xl shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden h-[350px] sm:h-[400px]">
      <div className="h-44 sm:h-52 bg-gray-100">
        {image_url ? (
          <img
            src={image_url}
            alt={title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            No image
          </div>
        )}
      </div>

      <div className="flex flex-col flex-1 p-3 sm:p-4 lg:p-5">
        <div className="flex-1 min-h-0 flex flex-col">
          <div className="flex justify-between items-start gap-2 sm:gap-3 mb-2 sm:mb-3">
            <h3 className="text-base sm:text-lg font-medium text-gray-900 leading-tight max-w-[70%] line-clamp-2">
              {title}
            </h3>
            <span className="text-[10px] sm:text-xs font-medium px-1.5 sm:px-2 py-1 bg-gray-100 rounded text-gray-600 shrink-0 text-right whitespace-nowrap">
              {location}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-gray-600 line-clamp-2 leading-relaxed">
            Curated small-group experience, Certified guide, Safety first with gear included
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-gray-100 mt-3 pt-3 sm:mt-4 sm:pt-4">
          <div className="flex items-baseline">
            <span className="text-xs sm:text-sm text-gray-500">From</span>
            <span className="ml-1 text-base sm:text-lg font-semibold">₹{price}</span>
          </div>
          <Link
            to={`/experience/${id}`}
            className="text-xs sm:text-sm bg-yellow-400 text-gray-900 px-3 sm:px-4 py-1.5 sm:py-2 rounded-md sm:rounded-lg font-medium hover:bg-yellow-500 active:bg-yellow-600 transition-colors"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
