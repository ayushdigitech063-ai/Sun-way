'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import HTMLFlipBook from 'react-pageflip';
import { ChevronLeft, ChevronRight, ArrowRight, Clock, BookOpen, CalendarCheck } from 'lucide-react';
import { Service } from '@/types';

interface ServicesBookFlipProps {
  services: Service[];
}

const PageWrapper = React.forwardRef<HTMLDivElement, { children: React.ReactNode; className?: string }>(
  ({ children, className = '' }, ref) => (
    <div ref={ref} className={`h-full w-full bg-[#FDFBF7] border border-[#D9CBB5] shadow-inner overflow-hidden ${className}`}>
      {children}
    </div>
  )
);
PageWrapper.displayName = 'PageWrapper';

export default function ServicesBookFlip({ services }: ServicesBookFlipProps) {
  const bookRef = useRef<{ pageFlip: () => { flipNext: () => void; flipPrev: () => void } } | null>(null);
  const [currentPage, setCurrentPage] = useState(0);

  if (!services || services.length === 0) {
    return (
      <div className="text-center py-12 bg-[#F7F0E6] rounded-xl border border-[#E9E1D5]">
        <p className="text-[#082B50] font-semibold">Services are being loaded from the server.</p>
        <p className="text-sm text-[#5A687A] mt-1">
          Ensure the Express backend and MongoDB are running and seeded.
        </p>
      </div>
    );
  }

  const totalPages = services.length + 2; // Front cover + services + back cover

  return (
    <div className="space-y-6">
      <div className="flex justify-center overflow-hidden py-2">
        <div
          className={`w-full max-w-[920px] transition-transform duration-500 ${
            currentPage === 0 ? 'md:-translate-x-1/4' : 'translate-x-0'
          }`}
        >
        <HTMLFlipBook
          ref={bookRef}
          width={440}
          height={520}
          size="stretch"
          minWidth={280}
          maxWidth={460}
          minHeight={400}
          maxHeight={540}
          showCover={true}
          maxShadowOpacity={0.5}
          mobileScrollSupport={true}
          onFlip={(e: { data: number }) => setCurrentPage(e.data)}
          className="mx-auto"
          style={{}}
          startPage={0}
          drawShadow={true}
          flippingTime={750}
          usePortrait={true}
          startZIndex={0}
          autoSize={true}
          clickEventForward={true}
          useMouseEvents={true}
          swipeDistance={30}
          showPageCorners={true}
          disableFlipByClick={false}
        >
          {/* FRONT HARDCOVER */}
          <PageWrapper className="!bg-gradient-to-br !from-[#082B50] !to-[#051D38] text-white p-8 flex flex-col justify-between border-l-8 border-l-[#D99A20]">
            <div className="border border-[#D99A20]/50 rounded-xl p-6 h-full flex flex-col items-center justify-center text-center space-y-5">
              <div className="w-16 h-16 rounded-full bg-white/10 border border-[#D99A20]/60 flex items-center justify-center">
                <BookOpen className="w-8 h-8 text-[#D99A20]" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#D99A20] mb-2">
                  Service Catalog
                </p>
                <h3 className="font-heading text-3xl font-bold !text-white leading-snug">
                  Sunway Home Services
                </h3>
                <p className="text-xs text-slate-300 mt-2">
                  {services.length} Verified Home &amp; Family Care Services
                </p>
              </div>
              <span className="inline-flex items-center gap-2 bg-[#D99A20] text-white text-xs font-semibold px-5 py-2.5 rounded-lg">
                Tap or Drag Corner to Open
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </PageWrapper>

          {/* SERVICE PAGES */}
          {services.map((service, idx) => {
            const pageNum = idx + 1;
            const imageUrl =
              service.image?.url ||
              'https://images.unsplash.com/photo-1581578731548-c64642725985?auto=format&fit=crop&w=1000&q=80';

            return (
              <PageWrapper key={service._id} className="p-6 md:p-7 flex flex-col justify-between">
                <div className="h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold text-[#D99A20] uppercase tracking-wider mb-3 pb-2 border-b border-[#E9E1D5]">
                      <span>Page {pageNum < 10 ? `0${pageNum}` : pageNum}</span>
                      {service.priceRange && (
                        <span className="bg-[#F7F0E6] text-[#082B50] px-2.5 py-0.5 rounded-full border border-[#E9E1D5]">
                          {service.priceRange}
                        </span>
                      )}
                    </div>

                    <div className="relative h-40 w-full rounded-lg overflow-hidden bg-[#F7F0E6] mb-3.5 border border-[#E9E1D5]">
                      <Image
                        src={imageUrl}
                        alt={service.title}
                        fill
                        sizes="420px"
                        className="object-cover"
                      />
                    </div>

                    <h3 className="text-xl font-bold text-[#082B50] mb-1.5 leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-xs md:text-sm text-[#5A687A] leading-relaxed line-clamp-3">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#E9E1D5] flex items-center justify-between gap-2 mt-4">
                    {service.duration ? (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#5A687A]">
                        <Clock className="w-3.5 h-3.5 text-[#D99A20]" />
                        {service.duration}
                      </span>
                    ) : (
                      <span />
                    )}

                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1 text-xs md:text-sm font-semibold text-[#082B50] hover:text-[#D99A20] transition-colors"
                    >
                      View Details
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </PageWrapper>
            );
          })}

          {/* BACK HARDCOVER */}
          <PageWrapper className="!bg-gradient-to-br !from-[#082B50] !to-[#051D38] text-white p-8 flex flex-col items-center justify-center text-center">
            <div className="border border-[#D99A20]/50 rounded-xl p-6 h-full flex flex-col items-center justify-center space-y-5">
              <h3 className="font-heading text-2xl font-bold !text-white">
                Ready to Book Your Service?
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Trusted, background-verified professionals for your home and family.
              </p>
              <Link href="/#booking" className="btn-primary text-xs py-2.5 px-5">
                <CalendarCheck className="w-4 h-4" />
                Book a Service Now
              </Link>
            </div>
          </PageWrapper>
        </HTMLFlipBook>
        </div>
      </div>
    </div>
  );
}
