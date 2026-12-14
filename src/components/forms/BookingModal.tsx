'use client';

import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import BookingForm from '@/components/forms/BookingForm';
import { Service } from '@/types';

interface BookingModalProps {
  services: Service[];
}

export default function BookingModal({ services }: BookingModalProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    window.addEventListener('open-booking-modal', handleOpen);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('open-booking-modal', handleOpen);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      onClick={() => setIsOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Book a Home Service"
    >
      <div
        className="relative w-full max-w-2xl bg-[#F7F0E6] border border-[#E9E1D5] rounded-2xl shadow-2xl p-5 md:p-7 my-8 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D99A20]">
              Schedule Online
            </p>
            <h2 className="text-2xl font-bold text-[#082B50]">Book a Home Service</h2>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="p-2 rounded-lg bg-white border border-[#E9E1D5] text-[#5A687A] hover:text-[#082B50]"
            aria-label="Close booking modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <BookingForm services={services} />
      </div>
    </div>
  );
}
