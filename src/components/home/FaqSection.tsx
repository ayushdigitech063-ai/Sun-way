'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, MessageCircleQuestion, ArrowRight } from 'lucide-react';

const FAQS = [
  {
    q: 'Are all Sunway Home Service staff background and police verified?',
    a: 'Yes. Every maid, cook, nanny, and caretaker undergoes strict identity, document, address, and police verification along with reference checks before joining our team.',
  },
  {
    q: 'Can I book part-time, full-time, or 24-hour live-in help?',
    a: 'Yes, we offer flexible duty hours including part-time daily visits, 12-hour day/night shifts, and 24-hour live-in arrangements tailored to your household schedule.',
  },
  {
    q: 'What happens if my assigned helper is unavailable or I need a replacement?',
    a: 'We provide prompt replacement assistance at no extra hassle so your daily household routine is never disrupted.',
  },
  {
    q: 'How is pricing structured for your home services?',
    a: 'We follow transparent upfront pricing based on the service type, hours required, and household size—with no hidden charges.',
  },
  {
    q: 'How quickly can a service start after I submit a booking?',
    a: 'Once you share your requirements, our team confirms availability and schedules your verified professional, typically within 24 to 48 hours.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-white">
      <div className="container-sunway">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Sticky Intro */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-[0.16em] bg-[#D99A20]/10 text-[#D99A20]">
              <MessageCircleQuestion className="w-3.5 h-3.5" />
              Got Questions?
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#082B50] leading-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-[#5A687A] leading-relaxed">
              Everything you need to know about booking trusted, background-verified home care with Sunway Home Service.
            </p>

            <div className="rounded-2xl bg-[#F7F0E6] border border-[#E9E1D5] p-6 mt-6">
              <p className="text-sm font-semibold text-[#082B50] mb-1">
                Still have a specific requirement?
              </p>
              <p className="text-xs text-[#5A687A] mb-4">
                Our care coordinators are happy to help you choose the right plan.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#082B50] hover:text-[#D99A20] transition-colors"
              >
                Talk to Our Team <ArrowRight className="w-4 h-4 text-[#D99A20]" />
              </Link>
            </div>
          </div>

          {/* Right Accordion */}
          <div className="lg:col-span-7 space-y-3.5">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q}
                  className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                    isOpen
                      ? 'border-[#D99A20] bg-white shadow-lg shadow-[#082B50]/5'
                      : 'border-[#E9E1D5] bg-[#FDFBF7] hover:border-[#D99A20]/50'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left font-semibold text-[#082B50] transition-colors"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base md:text-lg leading-snug">{item.q}</span>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isOpen ? 'bg-[#D99A20] text-[#082B50]' : 'bg-[#082B50]/5 text-[#082B50]'
                      }`}
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-sm md:text-base text-[#5A687A] leading-relaxed border-t border-[#E9E1D5]/60 pt-4">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
