import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { fetchExperience } from '../services/experiences';
import { validatePromo } from '../services/promo';
import { createBooking } from '../services/bookings';
import Loading from '../components/Loading';
import { IoArrowBack } from "react-icons/io5";

export default function Checkout() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const expId = searchParams.get('exp') || '';

  const [loading, setLoading] = useState(true);
  const [experience, setExperience] = useState<any | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [promo, setPromo] = useState('');
  const [promoApplied, setPromoApplied] = useState<any | null>(null);
  const [promoError, setPromoError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [touched, setTouched] = useState({
    name: false,
    email: false,
    terms: false,
  });

  const errors = {
    name: touched.name && name.trim().length < 2 ? 'Full name is required' : '',
    email: touched.email && !/.+@.+\..+/.test(email) ? 'Valid email is required' : '',
    terms: touched.terms && !agreedToTerms ? 'You must agree to the terms' : '',
  };

  useEffect(() => {
    if (!expId) return;
    setLoading(true);
    fetchExperience(expId)
      .then((d) => setExperience(d))
      .catch(() => console.error('Failed to load experience'))
      .finally(() => setLoading(false));
  }, [expId]);

  if (loading) return <Loading type="checkout" />;
  if (submitting) return <Loading type="result" />;
  if (!experience) return <div className="p-6">Missing experience</div>;

  const quantity = Number(searchParams.get('quantity')) || 1;
  const basePrice = Number(experience.price || 0) * quantity;
  const taxRate = 0.059;
  const taxes = Math.round(basePrice * taxRate);

  let discount = 0;
  if (promoApplied && promoApplied.discount_value) {
    discount =
      promoApplied.discount_type === 'percent'
        ? Math.round(basePrice * (promoApplied.discount_value / 100))
        : promoApplied.discount_value;
  }

  const subtotal = basePrice - discount;
  const total = subtotal + taxes;

  function validateForm() {
    setTouched({ name: true, email: true, terms: true });
    return !errors.name && !errors.email && agreedToTerms;
  }

  async function applyPromo() {
    if (!promo) {
      setPromoError('Please enter a promo code');
      return;
    }
    try {
      setPromoError('');
      const res = await validatePromo(promo, basePrice);
      if (res.discount_value) {
        setPromoApplied(res);
      } else {
        setPromoError('Invalid promo code');
        setPromoApplied(null);
      }
    } catch {
      setPromoError('Invalid promo code');
      setPromoApplied(null);
    }
  }

  async function submit() {
    if (!validateForm()) return;
    setSubmitting(true);
    try {
      const bookingDate = searchParams.get('date')
        ? new Date(searchParams.get('date')!).toISOString().split('T')[0]
        : '';

      const payload = {
        experience_id: Number(expId),
        date: bookingDate,
        time: searchParams.get('time') || '',
        quantity,
        name: name.trim(),
        email: email.trim(),
        promo_code: promoApplied?.code || '',
      };

      const res = await createBooking(payload);
      navigate(`/result?success=true&id=${res.booking_id || 'HUF54830'}`);
    } catch {
      navigate(`/result?success=false`);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-4 lg:px-6 py-4 sm:py-6 lg:py-10">
      <div className="flex items-center gap-2 mb-4 sm:mb-6 lg:mb-8">
        <button
          onClick={() => navigate(-1)}
          className="text-gray-700 hover:text-black active:text-gray-900 transition p-1"
        >
          <IoArrowBack size={20} className="sm:text-[23px]"/>
        </button>
        <h1 className="text-base sm:text-lg font-medium">Checkout</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_0.7fr] gap-4 sm:gap-6 lg:gap-8">
        <div className="bg-[#f8f8f8] rounded-xl sm:rounded-2xl p-4 sm:p-5 lg:p-6 space-y-4 sm:space-y-5 lg:space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div>
              <label className="text-xs sm:text-sm text-gray-700 mb-1 block">Full name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onBlur={() => setTouched((p) => ({ ...p, name: true }))}
                className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg bg-[#e6e6e6] text-gray-800 placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-gray-300 ${
                  errors.name ? 'border border-red-500' : ''
                }`}
                placeholder="Your name"
              />
              {errors.name && (
                <p className="text-red-500 text-[10px] sm:text-xs mt-1">{errors.name}</p>
              )}
            </div>

            <div>
              <label className="text-xs sm:text-sm text-gray-700 mb-1 block">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onBlur={() => setTouched((p) => ({ ...p, email: true }))}
                className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg bg-[#e6e6e6] text-gray-800 placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-gray-300 ${
                  errors.email ? 'border border-red-500' : ''
                }`}
                placeholder="Your email address"
              />
              {errors.email && (
                <p className="text-red-500 text-[10px] sm:text-xs mt-1">{errors.email}</p>
              )}
            </div>
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={promo}
              onChange={(e) => {
                setPromo(e.target.value.toUpperCase());
                setPromoError('');
                if (promoApplied) setPromoApplied(null);
              }}
              className={`flex-1 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg bg-[#e6e6e6] text-gray-800 placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-gray-300 ${
                promoError ? 'border border-red-500' : ''
              }`}
              placeholder="Promo code"
            />
            <button
              onClick={applyPromo}
              disabled={!promo}
              className="px-4 sm:px-5 py-2.5 sm:py-3 bg-black text-white rounded-lg text-xs sm:text-sm font-medium hover:bg-gray-800 active:bg-gray-900 disabled:opacity-50 transition-colors whitespace-nowrap"
            >
              Apply
            </button>
          </div>
          {promoError && (
            <p className="text-red-500 text-[10px] sm:text-xs">{promoError}</p>
          )}
          {promoApplied && (
            <p className="text-green-600 text-sm sm:text-md">
              Promo code applied!{' '}
              {promoApplied.discount_type === 'percent'
                ? `${promoApplied.discount_value}% off`
                : `₹${promoApplied.discount_value} off`}
            </p>
          )}

          <label className="flex items-center gap-2 text-sm text-gray-700">
            <input
              type="checkbox"
              checked={agreedToTerms}
              onChange={(e) => {
                setAgreedToTerms(e.target.checked);
                setTouched((p) => ({ ...p, terms: true }));
              }}
              className="w-4 h-4 border-gray-400 rounded focus:ring-gray-400"
            />
            I agree to the terms and safety policy
          </label>
          {errors.terms && (
            <p className="text-red-500 text-xs">{errors.terms}</p>
          )}
        </div>

        <div className="bg-[#f8f8f8] rounded-xl sm:rounded-2xl p-4 sm:p-5 lg:p-6 shadow-sm space-y-4 sm:space-y-5">
          <div className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm text-gray-700">
            <div className="flex justify-between gap-4">
              <span>Experience</span>
              <span className="text-gray-800 font-medium text-right">
                {experience.title}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Date</span>
              <span>{searchParams.get('date')}</span>
            </div>
            <div className="flex justify-between">
              <span>Time</span>
              <span>{searchParams.get('time')}</span>
            </div>
            <div className="flex justify-between">
              <span>Qty</span>
              <span>{quantity}</span>
            </div>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-gray-700">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>
            <div className="flex justify-between">
              <span>Taxes</span>
              <span>₹{taxes}</span>
            </div>

            <hr className="border-gray-300" />

            <div className="flex justify-between font-semibold text-sm sm:text-base text-gray-900">
              <span>Total</span>
              <span>₹{total}</span>
            </div>
          </div>

          <button
            disabled={submitting || !name || !email || !agreedToTerms}
            onClick={submit}
            className="w-full bg-[#FFD84D] text-gray-900 font-medium text-sm sm:text-base py-2.5 sm:py-3 rounded-lg hover:bg-[#ffcc33] active:bg-[#ffc926] transition-colors disabled:opacity-50"
          >
            Pay and Confirm
          </button>
        </div>
      </div>
    </div>
  );
}
