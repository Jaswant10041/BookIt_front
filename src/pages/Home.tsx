import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { fetchExperiences } from '../services/experiences';
import ExperienceCard from '../components/ExperienceCard';
import Loading from '../components/Loading';

export default function Home() {
  const [list, setList] = useState<any[]>([]);
  const [filteredList, setFilteredList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchParams] = useSearchParams();

  useEffect(() => {
    setLoading(true);
    fetchExperiences()
      .then((data) => {
        setList(data);
        setFilteredList(data);
      })
      .catch(() => setError('Failed to load experiences'))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const searchQuery = searchParams.get('q');
    if (!searchQuery) {
      setFilteredList(list);
      return;
    }
    const searchLower = searchQuery.toLowerCase();
    const filtered = list.filter(e => 
      e.title.toLowerCase().includes(searchLower) ||
      e.location.toLowerCase().includes(searchLower) ||
      e.description.toLowerCase().includes(searchLower)
    );
    setFilteredList(filtered);
  }, [searchParams, list]);

  if (loading) return <Loading />;
  if (error) return <div className="p-6 text-red-600">{error}</div>;

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 py-4 sm:py-6 lg:py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
        {filteredList.map((e) => (
          <ExperienceCard
            key={e.id}
            id={e.id}
            title={e.title}
            price={Number(e.price)}
            location={e.location}
            image_url={e.image_url}
          />
        ))}
      </div>
    </div>
  );
}
