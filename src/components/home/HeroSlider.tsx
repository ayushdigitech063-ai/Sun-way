'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import {
  CalendarCheck,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Utensils,
  Home,
  Baby,
  HeartHandshake,
  Clock,
  Car,
  Briefcase,
  BadgeDollarSign,
} from 'lucide-react';
import { Service } from '@/types';

const IsometricHouse3D = dynamic(() => import('@/components/home/IsometricHouse3D'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[380px] sm:h-[460px] lg:h-[520px] flex items-center justify-center">
      <div className="w-12 h-12 rounded-full border-4 border-[#E9E1D5] border-t-[#D99A20] animate-spin" />
    </div>
  ),
});

interface HeroSliderProps {
  services: Service[];
}

const ROOM_SERVICES = [
  {
    id: 'all',
    label: 'All Home Services',
    room: 'Full Home',
    title: 'Your Home Deserves the',
    highlight: 'Best Care.',
    description:
      'From everyday housekeeping to expert home assistance, find trusted professionals for every need, all in one place.',
    slug: '',
    icon: Home,
  },
  {
    id: 'kitchen',
    label: 'Cook / Chef',
    room: 'Kitchen',
    title: 'Hygienic Daily Meals by',
    highlight: 'Trained Home Cooks.',
    description:
      'Enjoy fresh, nutritious breakfast, lunch, and dinner prepared in your own kitchen by verified, experienced cooks.',
    slug: 'cooking-services',
    icon: Utensils,
  },
  {
    id: 'living',
    label: 'Maid & Housekeeping',
    room: 'Living Room',
    title: 'Spotless Living Spaces with',
    highlight: 'Verified Housemaids.',
    description:
      'Consistent daily sweeping, mopping, dusting, and kitchen upkeep by background-checked housekeeping professionals.',
    slug: 'house-maid',
    icon: Home,
  },
  {
    id: 'bedroom',
    label: 'Nanny & Babysitter',
    room: 'Bedroom',
    title: 'Safe, Loving Care with',
    highlight: 'Trusted Nannies.',
    description:
      'Experienced, patient babysitters and nannies for infants, toddlers, and school-going children in your home.',
    slug: 'babysitting',
    icon: Baby,
  },
  {
    id: 'care',
    label: 'Elderly & Home Care',
    room: 'Care Suite',
    title: 'Compassionate Support for',
    highlight: 'Senior Family Members.',
    description:
      'Dedicated male and female attendants for elderly companionship, mobility assistance, and post-surgery recovery.',
    slug: 'elderly-care',
    icon: HeartHandshake,
  },
];

const BG_PARTICLES = [
  { Icon: Utensils, top: '8%', left: '46%', delay: '0s', gold: false },
  { Icon: Home, top: '16%', left: '62%', delay: '0.8s', gold: true },
  { Icon: Baby, top: '78%', left: '48%', delay: '1.5s', gold: true },
  { Icon: HeartHandshake, top: '86%', left: '66%', delay: '2.1s', gold: false },
  { Icon: Sparkles, top: '12%', left: '88%', delay: '0.4s', gold: true },
  { Icon: ShieldCheck, top: '42%', left: '46%', delay: '1.2s', gold: false },
  { Icon: Clock, top: '64%', left: '93%', delay: '1.8s', gold: true },
  { Icon: Car, top: '86%', left: '82%', delay: '0.6s', gold: false },
  { Icon: Briefcase, top: '28%', left: '94%', delay: '2.4s', gold: false },
  { Icon: BadgeDollarSign, top: '7%', left: '76%', delay: '1.0s', gold: true },
  { Icon: Sparkles, top: '48%', left: '92%', delay: '1.6s', gold: true },
  { Icon: Utensils, top: '88%', left: '56%', delay: '2.0s', gold: false },
  { Icon: Home, top: '22%', left: '90%', delay: '0.3s', gold: false },
  { Icon: ShieldCheck, top: '74%', left: '90%', delay: '1.4s', gold: true },
];

const ARROW_SERVICES = [
  {
    label: 'Maid Service',
    slug: 'home-cleaning',
    pos: 'top-[34%] left-[10%] sm:left-[13%]',
    room: 'Living Room & Housekeeping',
    title: 'Reliable Maids for a',
    highlight: 'Pristine Home.',
    description: 'Daily sweeping, mopping, dusting, and organized household upkeep by background-verified professionals.',
  },
  {
    label: 'Elderly Care',
    slug: 'elderly-care',
    pos: 'top-[12%] left-[18%] sm:left-[22%]',
    room: 'Senior Care & Support',
    title: 'Dignified Care &',
    highlight: 'Gentle Support.',
    description: 'Compassionate attendants supporting senior citizens with mobility, daily comfort, and 12-hr / 24-hr care.',
  },
  {
    label: 'Babysitting',
    slug: 'babysitting',
    pos: 'top-[18%] right-[6%] sm:right-[10%]',
    room: 'Child & Baby Care',
    title: 'Loving Care for',
    highlight: 'Your Little Ones.',
    description: 'Trained nannies and babysitters who support feeding, playtime, and safe daily routines at home.',
  },
  {
    label: 'Home Cooking',
    slug: 'cooking',
    pos: 'top-[51%] right-[1%] sm:right-[3%]',
    room: 'Kitchen & Daily Meals',
    title: 'Fresh, Wholesome',
    highlight: 'Home-Cooked Meals.',
    description: 'Experienced cooks preparing hygienic breakfast, lunch, and dinner tailored to your family’s taste.',
  },
  {
    label: 'Housekeeping',
    slug: 'home-cleaning',
    pos: 'top-[81%] left-[8%] sm:left-[11%]',
    room: 'Laundry & Upkeep',
    title: 'Structured Daily',
    highlight: 'Home Upkeep.',
    description: 'Complete laundry, folding, room organization, and daily home maintenance on your schedule.',
  },
  {
    label: 'Deep Cleaning',
    slug: 'deep-cleaning',
    pos: 'bottom-[6%] left-[18%] sm:left-[22%]',
    room: 'Bathroom & Sanitization',
    title: 'Spotless, Hygienic',
    highlight: 'Deep Cleaning.',
    description: 'Thorough scrubbing, sanitization, and stain removal for bathrooms, kitchens, and hard-to-reach corners.',
  },
  {
    label: 'Gardening',
    slug: 'gardening',
    pos: 'bottom-[12%] right-[8%] sm:right-[12%]',
    room: 'Outdoor & Porch Care',
    title: 'Fresh, Well-Kept',
    highlight: 'Garden & Outdoors.',
    description: 'Regular watering, pruning, lawn care, and outdoor upkeep to keep your home welcoming.',
  },
];

export default function HeroSlider({ services: _services }: HeroSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % ARROW_SERVICES.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const active = ARROW_SERVICES[activeIndex];

  return (
    <section
      id="home"
      className="relative bg-gradient-to-br from-[#F7F0E6] via-[#FDFBF7] to-[#EFE6D8] border-b border-[#E9E1D5] overflow-hidden"
    >
      {/* Subtle decorative radial accents */}
      <div
        className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#D99A20]/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#082B50]/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      {/* 14 Floating Service Particle Icons */}
      <div className="hidden md:block absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {BG_PARTICLES.map((item, idx) => (
          <div
            key={idx}
            className={`absolute animate-sunway-sparkle ${
              item.gold ? 'text-[#D99A20]/35' : 'text-[#082B50]/30'
            }`}
            style={{ top: item.top, left: item.left, animationDelay: item.delay }}
          >
            <item.Icon className="w-8 h-8" />
          </div>
        ))}
      </div>

      <div className="container-sunway pt-6 md:pt-8 lg:pt-6 pb-8 lg:pb-0 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* LEFT SIDE — DYNAMIC CONTENT */}
          <div className="lg:col-span-5 space-y-4 sm:space-y-5 text-center lg:text-left lg:pb-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E9E1D5] text-xs font-semibold text-[#082B50] shadow-xs">
              <ShieldCheck className="w-4 h-4 text-[#D99A20] shrink-0" />
              <span>{active.room} &bull; Trusted Home Services</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#082B50] leading-[1.12]">
              {active.title}{' '}
              <span
                key={active.highlight}
                className="inline-block text-[#D99A20] animate-slide-in-left"
              >
                {active.highlight}
              </span>
            </h1>

            <p className="text-sm sm:text-base text-[#5A687A] leading-relaxed line-clamp-2 max-w-xl mx-auto lg:mx-0">
              {active.description}
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('open-booking-modal'))}
                className="btn-primary text-sm sm:text-base px-5 py-3 whitespace-nowrap"
              >
                <CalendarCheck className="w-4 h-4 shrink-0" />
                Book a Service
              </button>
              <Link
                href={active.slug ? `/services/${active.slug}` : '#services'}
                className="btn-outline text-sm sm:text-base px-5 py-3 bg-white/70 whitespace-nowrap"
              >
                {active.slug ? `Explore ${active.label}` : 'Explore Services'}
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-3 pt-4 border-t border-[#E9E1D5] text-xs sm:text-sm font-semibold text-[#082B50]">
              <ShieldCheck className="w-4 h-4 text-[#D99A20] shrink-0" />
              <span>Verified &amp; Background-Checked Professionals</span>
            </div>
          </div>

          {/* RIGHT SIDE — ISOMETRIC HOUSE ILLUSTRATION */}
          <div
            className="lg:col-span-7 flex justify-center lg:justify-end"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="relative w-full max-w-[340px] sm:max-w-[460px] lg:max-w-[840px] xl:max-w-[900px] aspect-square">
              <Image
                src="/images/hero-house.jpg"
                alt="Sunway Home Service — Complete Home & Family Care"
                fill
                sizes="(max-width: 640px) 340px, (max-width: 1024px) 460px, 540px"
                className="object-contain mix-blend-multiply"
                priority
              />

              {/* Arrow Service Labels */}
              {ARROW_SERVICES.map((tag, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <Link
                    key={tag.label}
                    href={`/services/${tag.slug}`}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className={`absolute ${tag.pos} z-10 inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-[9px] sm:text-[11px] lg:text-xs font-bold transition-all duration-300 ${
                      isActive
                        ? 'bg-[#082B50] text-white border border-[#D99A20] ring-2 ring-[#D99A20]/40 shadow-lg scale-110'
                        : 'bg-white/95 text-[#082B50] border border-[#D99A20]/60 shadow-md hover:scale-105'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                        isActive ? 'bg-[#F4C152]' : 'bg-[#D99A20]'
                      }`}
                    />
                    {tag.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
