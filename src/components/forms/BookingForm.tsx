'use client';

import { useState, FormEvent } from 'react';
import { CalendarCheck, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { ApiResponse, Booking, Service } from '@/types';

interface BookingFormProps {
  services: Service[];
  defaultServiceId?: string;
}

const TIME_SLOTS = [
  '08:00 AM - 10:00 AM',
  '10:00 AM - 12:00 PM',
  '12:00 PM - 02:00 PM',
  '02:00 PM - 04:00 PM',
  '04:00 PM - 06:00 PM',
];

export default function BookingForm({ services, defaultServiceId = '' }: BookingFormProps) {
  const [formData, setFormData] = useState({
    customerName: '',
    mobileNumber: '',
    emailAddress: '',
    serviceId: defaultServiceId,
    fullAddress: '',
    city: '',
    preferredDate: '',
    preferredTime: TIME_SLOTS[0],
    additionalInstructions: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);

  const todayStr = new Date().toISOString().split('T')[0];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.serviceId) {
      setError('Please select a service.');
      return;
    }

    setLoading(true);
    try {
      const res = await apiFetch<ApiResponse<Booking>>('/bookings', {
        method: 'POST',
        body: JSON.stringify(formData),
      });
      setConfirmedBooking(res.data);
      setFormData({
        customerName: '',
        mobileNumber: '',
        emailAddress: '',
        serviceId: defaultServiceId,
        fullAddress: '',
        city: '',
        preferredDate: '',
        preferredTime: TIME_SLOTS[0],
        additionalInstructions: '',
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit booking. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (confirmedBooking) {
    return (
      <div className="bg-white border border-[#E9E1D5] rounded-xl p-8 text-center shadow-sm">
        <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-bold text-[#082B50] mb-2">Booking Confirmed!</h3>
        <p className="text-sm text-[#5A687A] mb-6">
          Thank you for choosing Sunway Home Service. Our team will contact you shortly to confirm your appointment.
        </p>
        <div className="bg-[#F7F0E6] border border-[#E9E1D5] rounded-lg p-4 max-w-md mx-auto text-left space-y-2 text-sm mb-6">
          <div className="flex justify-between">
            <span className="text-[#5A687A]">Booking Reference:</span>
            <span className="font-bold text-[#082B50]">{confirmedBooking.bookingReference}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#5A687A]">Service:</span>
            <span className="font-semibold text-[#263448]">{confirmedBooking.serviceName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#5A687A]">Date &amp; Time:</span>
            <span className="font-semibold text-[#263448]">
              {new Date(confirmedBooking.preferredDate).toLocaleDateString()} ({confirmedBooking.preferredTime})
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setConfirmedBooking(null)}
          className="btn-outline text-sm"
        >
          Book Another Service
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-[#E9E1D5] rounded-xl p-6 md:p-8 shadow-sm space-y-5">
      {error && (
        <div className="flex items-start gap-2.5 p-3.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-sm">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label htmlFor="customerName" className="block text-sm font-semibold text-[#082B50] mb-1.5">
            Customer Name *
          </label>
          <input
            id="customerName"
            type="text"
            required
            value={formData.customerName}
            onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
            placeholder="John Doe"
            className="input-sunway"
          />
        </div>

        <div>
          <label htmlFor="mobileNumber" className="block text-sm font-semibold text-[#082B50] mb-1.5">
            Mobile Number *
          </label>
          <input
            id="mobileNumber"
            type="tel"
            required
            value={formData.mobileNumber}
            onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
            placeholder="+1 (555) 000-0000"
            className="input-sunway"
          />
        </div>

        <div>
          <label htmlFor="emailAddress" className="block text-sm font-semibold text-[#082B50] mb-1.5">
            Email Address *
          </label>
          <input
            id="emailAddress"
            type="email"
            required
            value={formData.emailAddress}
            onChange={(e) => setFormData({ ...formData, emailAddress: e.target.value })}
            placeholder="john@example.com"
            className="input-sunway"
          />
        </div>

        <div>
          <label htmlFor="serviceId" className="block text-sm font-semibold text-[#082B50] mb-1.5">
            Select Service *
          </label>
          <select
            id="serviceId"
            required
            value={formData.serviceId}
            onChange={(e) => setFormData({ ...formData, serviceId: e.target.value })}
            className="input-sunway"
          >
            <option value="">-- Choose a Service --</option>
            {services.map((svc) => (
              <option key={svc._id} value={svc._id}>
                {svc.title} {svc.priceRange ? `(${svc.priceRange})` : ''}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <label htmlFor="fullAddress" className="block text-sm font-semibold text-[#082B50] mb-1.5">
            Full Address *
          </label>
          <input
            id="fullAddress"
            type="text"
            required
            value={formData.fullAddress}
            onChange={(e) => setFormData({ ...formData, fullAddress: e.target.value })}
            placeholder="Street address, apartment/suite number"
            className="input-sunway"
          />
        </div>

        <div>
          <label htmlFor="city" className="block text-sm font-semibold text-[#082B50] mb-1.5">
            City *
          </label>
          <input
            id="city"
            type="text"
            required
            value={formData.city}
            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
            placeholder="Austin"
            className="input-sunway"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="preferredDate" className="block text-sm font-semibold text-[#082B50] mb-1.5">
              Preferred Date *
            </label>
            <input
              id="preferredDate"
              type="date"
              required
              min={todayStr}
              value={formData.preferredDate}
              onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
              className="input-sunway"
            />
          </div>

          <div>
            <label htmlFor="preferredTime" className="block text-sm font-semibold text-[#082B50] mb-1.5">
              Preferred Time *
            </label>
            <select
              id="preferredTime"
              required
              value={formData.preferredTime}
              onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
              className="input-sunway"
            >
              {TIME_SLOTS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="md:col-span-2">
          <label htmlFor="additionalInstructions" className="block text-sm font-semibold text-[#082B50] mb-1.5">
            Additional Instructions (Optional)
          </label>
          <textarea
            id="additionalInstructions"
            rows={3}
            value={formData.additionalInstructions}
            onChange={(e) => setFormData({ ...formData, additionalInstructions: e.target.value })}
            placeholder="Gate code, pet details, or specific areas to focus on..."
            className="input-sunway"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="btn-primary w-full py-3.5 text-base disabled:opacity-60"
      >
        {loading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Submitting Booking...
          </>
        ) : (
          <>
            <CalendarCheck className="w-5 h-5" />
            Confirm Service Booking
          </>
        )}
      </button>
    </form>
  );
}
