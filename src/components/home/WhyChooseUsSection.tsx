'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ShieldCheck, FileCheck, BadgeCheck, UserCheck, Clock, RefreshCw } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';

const REASONS = [
  {
    icon: ShieldCheck,
    title: 'Verified Staff',
    image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=800&q=80',
    desc: 'Every maid, cook, nanny, and caretaker is personally interviewed, skill-tested, and verified before placement.',
  },
  {
    icon: FileCheck,
    title: 'Document Verification',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=800&q=80',
    desc: 'Complete government ID, address proof, and reference documentation verified and maintained on file.',
  },
  {
    icon: BadgeCheck,
    title: 'Police Verification',
    image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80',
    desc: 'Mandatory police clearance checks ensure your family welcomes only trustworthy professionals.',
  },
  {
    icon: UserCheck,
    title: 'Background Verification',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=800&q=80',
    desc: 'Thorough previous employment and family reference checks for complete peace of mind at home.',
  },
  {
    icon: Clock,
    title: 'Flexible Duty Hours',
    image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=800&q=80',
    desc: 'Choose part-time, full-time, 12-hour day/night shifts, or 24-hour live-in support tailored to your schedule.',
  },
  {
    icon: RefreshCw,
    title: 'Replacement Assistance',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80',
    desc: 'Quick, hassle-free replacement support whenever your assigned helper is unavailable.',
  },
];

export default function WhyChooseUsSection() {
  const [flipped, setFlipped] = useState<Record<number, boolean>>({});

  const toggleFlip = (idx: number) => {
    setFlipped((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <section className="py-24 bg-[#F7F0E6] border-t border-[#E9E1D5]">
      <div className="container-sunway">
        <SectionHeading
          eyebrow="Trusted Support for Your Home"
          title="Why Choose Sunway"
          subtitle="Tap any card to flip and see how we ensure safety, reliability, and peace of mind."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {REASONS.map((item, idx) => {
            const Icon = item.icon;
            const isFlipped = !!flipped[idx];

            return (
              <div
                key={item.title}
                onClick={() => toggleFlip(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleFlip(idx);
                  }
                }}
                aria-pressed={isFlipped}
                className="group h-72 cursor-pointer select-none"
                style={{ perspective: '1000px' }}
              >
                <div
                  className="relative w-full h-full transition-transform duration-700"
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                  }}
                >
                  {/* FRONT: Image + Title */}
                  <div
                    className="absolute inset-0 rounded-2xl overflow-hidden border border-[#E9E1D5] shadow-md"
                    style={{ backfaceVisibility: 'hidden' }}
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#061F3B] via-[#082B50]/45 to-transparent" />

                    <div className="absolute inset-x-0 bottom-0 p-6 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#D99A20] text-[#082B50] flex items-center justify-center shrink-0 shadow">
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3 className="text-lg font-bold !text-white" style={{ color: '#ffffff' }}>
                          {item.title}
                        </h3>
                      </div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#F4C152] bg-white/10 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/15 shrink-0">
                        Tap
                      </span>
                    </div>
                  </div>

                  {/* BACK: Details */}
                  <div
                    className="absolute inset-0 rounded-2xl bg-[#082B50] border border-[#D99A20]/40 p-7 flex flex-col justify-between text-white shadow-xl"
                    style={{
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                    }}
                  >
                    <div>
                      <div className="w-11 h-11 rounded-xl bg-[#D99A20] text-[#082B50] flex items-center justify-center mb-4">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-xl font-bold !text-white mb-2.5" style={{ color: '#ffffff' }}>
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-200 leading-relaxed">{item.desc}</p>
                    </div>
                    <span className="text-xs font-semibold text-[#F4C152] uppercase tracking-wider">
                      Tap again to flip back
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
