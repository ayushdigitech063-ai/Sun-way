'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function Preloader() {
  const [stage, setStage] = useState<'show' | 'fade' | 'done'>('show');

  useEffect(() => {
    const fadeTimer = setTimeout(() => setStage('fade'), 500);
    const doneTimer = setTimeout(() => setStage('done'), 850);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (stage === 'done') return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center gap-3 bg-[#FAF6F0] transition-opacity duration-350 ease-out ${
        stage === 'fade' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="relative w-28 h-28 overflow-hidden rounded-2xl">
        <Image
          src="/images/sunway-logo.png"
          alt="Sunway Home Service"
          fill
          sizes="112px"
          className="object-contain"
          priority
        />
        <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/70 to-transparent skew-x-[-20deg] animate-[shine_0.85s_ease-in-out_infinite]" />
      </div>

      <p className="text-sm sm:text-base font-bold tracking-[0.2em] uppercase text-[#082B50]">
        Sunway <span className="text-[#D99A20]">Home Service</span>
      </p>

      <style jsx>{`
        @keyframes shine {
          0% {
            transform: translateX(-140%) skewX(-20deg);
          }
          100% {
            transform: translateX(180%) skewX(-20deg);
          }
        }
      `}</style>
    </div>
  );
}
