import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { fetchExperience } from '../services/experiences';
import Loading from '../components/Loading';
import { IoArrowBack } from "react-icons/io5";

export default function ExperienceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    fetchExperience(id)
      .then((d) => setData(d))
      .catch(() => setError('Failed to load experience'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loading type="details" />;
  if (error) return <div className="p-6 text-red-600">{error}</div>;
  if (!data) return null;

  const basePrice = 999;
  const taxRate = 0.059;
  const subtotal = basePrice * quantity;
  const taxes = Math.round(subtotal * taxRate);
  const total = subtotal + taxes;

  const dates = Array.from({ length: 5 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i);
    return date;
  });

  const timeSlots = [
    { time: '07:00 am', availability: 4 },
    { time: '09:00 am', availability: 2 },
    { time: '11:00 am', availability: 5 },
    { time: '01:00 pm', status: 'Sold out' }
  ];

  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 py-3 sm:py-4 lg:py-8">

        <Link to="/" className="inline-flex items-center text-gray-800 hover:text-gray-600 mb-4 gap-2">
          <IoArrowBack size={20} />
          <span>Details</span>
        </Link>

        <div className="flex flex-col lg:flex-row items-start gap-6 mb-8">

          {/* Image wrapper with fixed ratio */}
          <div className="w-full lg:w-10/12 rounded-xl overflow-hidden ring-2 ring-purple-400 shadow-sm">
            <div className="aspect-video w-full">
              <img
                src={data.image_url}
                alt={data.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Sidebar */}
          <div className="sticky top-4 w-full lg:w-3/12 bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <span className="text-gray-500">Starts at</span>
              <span className="font-semibold text-xl">₹{basePrice}</span>
            </div>

            <div className="flex justify-between items-center mb-5">
              <span className="text-gray-500">Quantity</span>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => quantity > 1 && setQuantity(q => q - 1)}
                  className="w-8 h-8 rounded-md border border-gray-200 flex items-center justify-center"
                >
                  −
                </button>
                <span className="w-6 text-center font-medium">{quantity}</span>
                <button
                  onClick={() => setQuantity(q => q + 1)}
                  className="w-8 h-8 rounded-md border border-gray-200 flex items-center justify-center"
                >
                  +
                </button>
              </div>
            </div>

            <div className="space-y-3 mb-4 text-sm">
              <div className="flex justify-between text-gray-500">
                <span>Subtotal</span><span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>Taxes</span><span>₹{taxes}</span>
              </div>
              <hr />
              <div className="flex justify-between font-semibold text-base">
                <span>Total</span><span>₹{total}</span>
              </div>
            </div>

            <button
              onClick={() => {
                if (selectedDate && selectedTime) {
                  const formattedDate = new Date(selectedDate).toISOString().split('T')[0];
                  const params = new URLSearchParams({
                    exp: id!,
                    date: formattedDate,
                    time: selectedTime,
                    quantity: quantity.toString()
                  }).toString();
                  navigate(`/checkout?${params}`);
                }
              }}
              disabled={!selectedDate || !selectedTime}
              className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-3 rounded-md disabled:opacity-50"
            >
              {!selectedDate || !selectedTime ? 'Select date and time' : 'Confirm'}
            </button>
          </div>
        </div>

        {/* Content card */}
        <div className="w-full lg:w-9/12 bg-white rounded-xl p-6 border-2 border-blue-100 space-y-6 shadow-sm">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{data.title}</h1>
            <p className="text-gray-600 mt-3">
              Curated experience with certified guide. Helmet, life jackets included.
            </p>
          </div>

          <div>
            <h3 className="font-medium mb-3">Choose date</h3>
            <div className="flex gap-3 flex-wrap">
              {dates.map((date, idx) => {
                const iso = date.toISOString().split('T')[0];
                const selected = selectedDate === iso;
                return (
                  <button
                    key={iso}
                    onClick={() => setSelectedDate(iso)}
                    className={`px-3 py-2 rounded-md border text-sm min-w-[68px] flex flex-col items-center ${
                      selected
                        ? 'bg-yellow-400 border-yellow-400 text-black'
                        : 'bg-white border-gray-200 text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <span>
                      {date.toLocaleString('default', { month: 'short' })} {date.getDate()}
                    </span>
                    {idx === 0 && <span className="text-[10px] bg-yellow-300 px-1 rounded mt-1">Today</span>}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="font-medium mb-3">Choose time</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {timeSlots.map(({ time, availability, status }) => {
                const selected = selectedTime === time;
                return (
                  <button
                    key={time}
                    disabled={!!status}
                    onClick={() => !status && setSelectedTime(time)}
                    className={`px-3 py-2 rounded-md border text-center text-sm ${
                      status
                        ? 'bg-gray-100 text-gray-400 border-gray-200'
                        : selected
                        ? 'bg-yellow-400 border-yellow-400 text-black'
                        : 'bg-white border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="font-medium">{time}</div>
                    <div className="text-[11px] text-gray-500">
                      {status || `${availability} left`}
                    </div>
                  </button>
                );
              })}
            </div>
            <div className="text-xs text-gray-500 mt-2">
              All times in IST (GMT +5:30)
            </div>
          </div>

          <div>
            <h3 className="font-medium mb-2">About</h3>
            <div className="bg-gray-100 p-4 rounded-md">
              <p className="text-gray-600 text-sm">
                Scenic routes, trained guides, safety briefing. Minimum age 10.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
