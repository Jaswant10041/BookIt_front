import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useState } from 'react';

export default function Header() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate('/');
    }
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 py-3 sm:py-4 flex items-center gap-3 sm:gap-4">
        <Link to="/" className="flex items-center gap-2 min-w-fit">
          <img
            src="https://play-lh.googleusercontent.com/RN3VChKk58axuJrmnu3-URZ5ZqcIll2hLjE0m4pdZsPnQJjjeMOVnZteKb0hRD1eYuo"
            alt="Highway Delite"
            className="h-8 w-8 sm:h-10 sm:w-10"
          />
          <div className="flex flex-col leading-tight">
            <span className="text-xs sm:text-sm font-semibold text-gray-900">highway</span>
            <span className="text-xs sm:text-sm font-semibold text-gray-900">delite</span>
          </div>
        </Link>

        <div className="flex items-center gap-2 flex-1 max-w-[350px] ml-auto">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Search experiences"
              className="w-full px-3 sm:px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 text-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
          </div>
          <button 
            onClick={handleSearch}
            className="bg-yellow-400 text-gray-900 px-3 sm:px-6 py-2 rounded-lg text-xs sm:text-sm font-medium hover:bg-yellow-500 active:bg-yellow-600 transition-colors whitespace-nowrap"
          >
            Search
          </button>
        </div>
      </div>
    </header>


  );
}
