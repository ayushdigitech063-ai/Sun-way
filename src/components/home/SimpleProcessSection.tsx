'use client';

import { useEffect, useRef, useState } from 'react';
import SectionHeading from '@/components/ui/SectionHeading';

const STEPS = [
  {
    step: 'Step 1',
    title: 'Choose Your Service',
    desc: 'Browse our range of cleaning, cooking, childcare, elderly care, and home support services.',
  },
  {
    step: 'Step 2',
    title: 'Tell Us Your Requirements',
    desc: 'Pick a convenient date, time slot, and duty preference that fits your household routine.',
  },
  {
    step: 'Step 3',
    title: 'Confirm & Relax',
    desc: 'Our vetted professionals arrive on time, fully equipped, and leave your home spotless.',
  },
];

export default function SimpleProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-[#F7F0E6] border-y border-[#E9E1D5]">
      <div className="container-sunway">
        <SectionHeading
          eyebrow="Simple Process"
          title="Finding Help Should Be Simple"
          subtitle="Book trusted home care in three straightforward steps."
        />

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="hidden md:block absolute top-11 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-[#D99A20]/20 via-[#D99A20] to-[#D99A20]/20" />
          {STEPS.map((item, idx) => (
            <div
              key={item.step}
              style={{ transitionDelay: `${idx * 220}ms` }}
              className={`relative rounded-2xl border border-[#E9E1D5] bg-white p-8 shadow-sm hover:shadow-xl hover:shadow-[#082B50]/5 hover:-translate-y-1 transition-all duration-700 ease-out text-center md:text-left ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <span
                className="relative z-10 inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-[#D99A20] font-bold text-sm tracking-wide uppercase shadow-md shadow-[#D99A20]/25 mb-5"
                style={{ color: '#082B50' }}
              >
                {item.step}
              </span>
              <h3 className="text-xl font-bold text-[#082B50] mb-2.5">{item.title}</h3>
              <p className="text-sm text-[#5A687A] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
