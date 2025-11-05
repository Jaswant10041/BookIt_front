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
    <div className="group flex flex-col bg-white rounded-lg sm:rounded-xl shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden h-full">
      <div className="relative w-full pt-[75%] bg-gray-100 overflow-hidden">
        {image_url ? (
          <img
            src={image_url}
            alt={title}
            className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        ) : (
          <div className="absolute inset-0 w-full h-full flex items-center justify-center text-gray-400">
            No image
          </div>
        )}
      </div>

      <div className="flex flex-col flex-1 p-4 sm:p-5">
        <div className="flex-1 min-h-0 flex flex-col">
          <div className="flex justify-between items-start gap-3 mb-3">
            <h3 className="text-base sm:text-lg font-medium text-gray-900 leading-tight flex-1 line-clamp-2">
              {title}
            </h3>
            <span className="text-xs sm:text-sm font-medium px-2 py-1 bg-gray-100 rounded-md text-gray-600 shrink-0 text-right whitespace-nowrap">
              {location}
            </span>
          </div>

          <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed mb-4">
            Curated small-group experience, Certified guide, Safety first with gear included
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-gray-100 pt-4">
          <div className="flex items-baseline gap-1">
            <span className="text-sm text-gray-500">From</span>
            <span className="text-lg font-semibold text-gray-900">₹{price}</span>
          </div>
          <Link
            to={`/experience/${id}`}
            className="text-sm bg-yellow-400 text-gray-900 px-4 py-2 rounded-lg font-medium hover:bg-yellow-500 active:bg-yellow-600 transition-colors"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
