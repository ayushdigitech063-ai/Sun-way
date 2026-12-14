'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

const SHOWCASE_SLIDES = [
  {
    src: 'https://images.unsplash.com/photo-1581578731548-c64642725985?auto=format&fit=crop&w=1200&q=80',
    alt: 'Trained Sunway Home Service housekeeping specialist',
    label: 'Maid & Housekeeping',
  },
  {
    src: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1200&q=80',
    alt: 'Sunway Home Service cook preparing fresh home meals',
    label: 'Cook / Cooking Services',
  },
  {
    src: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1200&q=80',
    alt: 'Sunway Home Service family and child care support',
    label: 'Babysitting & Child Care',
  },
  {
    src: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=1200&q=80',
    alt: 'Sunway Home Service deep cleaning and senior care',
    label: 'Elderly & Home Care',
  },
];

export default function AboutMediaShowcase() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % SHOWCASE_SLIDES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative rounded-2xl overflow-hidden border-4 border-white shadow-lg aspect-[4/3] bg-[#082B50]">
      {SHOWCASE_SLIDES.map((slide, idx) => (
        <div
          key={slide.src}
          className={`absolute inset-0 transition-all duration-1000 ${
            idx === index ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
          }`}
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      ))}
      <div className="absolute bottom-3 left-3 bg-[#082B50]/85 text-white text-xs font-semibold px-3 py-1.5 rounded-full border border-[#D99A20]/50">
        {SHOWCASE_SLIDES[index].label}
      </div>
    </div>
  );
}
