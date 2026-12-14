import Image from 'next/image';
import Link from 'next/link';
import {
  ShieldCheck,
  Clock,
  BadgeDollarSign,
  Sparkles,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  CalendarCheck,
  ArrowRight,
  Baby,
  HeartHandshake,
  UtensilsCrossed,
} from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HeroSlider from '@/components/home/HeroSlider';
import ServicesBookFlip from '@/components/home/ServicesBookFlip';
import WhyChooseUsSection from '@/components/home/WhyChooseUsSection';
import AboutMediaShowcase from '@/components/home/AboutMediaShowcase';
import ReviewsMarquee from '@/components/home/ReviewsMarquee';
import FaqSection from '@/components/home/FaqSection';
import SimpleProcessSection from '@/components/home/SimpleProcessSection';
import SoftTiltCard from '@/components/ui/SoftTiltCard';
import SectionHeading from '@/components/ui/SectionHeading';
import ServiceCard from '@/components/ui/ServiceCard';
import ReviewCard from '@/components/ui/ReviewCard';
import BookingForm from '@/components/forms/BookingForm';
import ContactForm from '@/components/forms/ContactForm';
import { ApiResponse, Review, Service, SiteSettings } from '@/types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

const DEFAULT_SERVICES: Service[] = [
  {
    _id: '1',
    title: 'House Maid & Housekeeping',
    slug: 'house-maid',
    shortDescription: 'Trained, verified house maids for daily sweeping, mopping, dusting, utensil washing, and home organization.',
    detailedDescription: '',
    image: { url: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1000&q=80' },
    priceRange: 'Part-Time / Full-Time',
    duration: 'Flexible Plans',
    benefits: [],
    features: [],
    processSteps: [],
    faqs: [],
    isActive: true,
    isFeatured: true,
    displayOrder: 1,
  },
  {
    _id: '2',
    title: 'Cook / Cooking Services',
    slug: 'cooking-services',
    shortDescription: 'Skilled home cooks for hygienic, delicious daily meals (breakfast, lunch, dinner) and special occasions.',
    detailedDescription: '',
    image: { url: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1000&q=80' },
    priceRange: 'Monthly / Visit Plans',
    duration: '1 - 3 Meals / Day',
    benefits: [],
    features: [],
    processSteps: [],
    faqs: [],
    isActive: true,
    isFeatured: true,
    displayOrder: 2,
  },
  {
    _id: '3',
    title: 'Babysitting & Child Care',
    slug: 'babysitting',
    shortDescription: 'Caring, trustworthy babysitters and nannies for infants, toddlers, and school-going children.',
    detailedDescription: '',
    image: { url: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1000&q=80' },
    priceRange: 'Part-Time / Full-Time',
    duration: '8 - 24 Hours',
    benefits: [],
    features: [],
    processSteps: [],
    faqs: [],
    isActive: true,
    isFeatured: true,
    displayOrder: 3,
  },
  {
    _id: '4',
    title: 'Elderly Care',
    slug: 'elderly-care',
    shortDescription: 'Compassionate companions and attendants to support senior citizens with dignity and daily comfort.',
    detailedDescription: '',
    image: { url: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=1000&q=80' },
    priceRange: '12-Hr / 24-Hr Plans',
    duration: 'Day / Night / Live-in',
    benefits: [],
    features: [],
    processSteps: [],
    faqs: [],
    isActive: true,
    isFeatured: true,
    displayOrder: 4,
  },
];

const DEFAULT_REVIEWS: Review[] = [
  {
    _id: 'r1',
    customerName: 'Eleanor Vance',
    rating: 5,
    serviceName: 'House Maid & Housekeeping',
    description: 'Sunway transformed our home. Every room was spotless, punctual, polite, and truly thorough.',
    isApproved: true,
    isFeatured: true,
    createdAt: '',
  },
  {
    _id: 'r2',
    customerName: 'Marcus Sterling',
    rating: 5,
    serviceName: 'Cook / Cooking Services',
    description: 'We have been using Sunway for daily home cooking. Always on time, hygienic, and delicious.',
    isApproved: true,
    isFeatured: true,
    createdAt: '',
  },
  {
    _id: 'r3',
    customerName: 'Priya Nair',
    rating: 5,
    serviceName: 'Babysitting & Child Care',
    description: 'Our nanny is warm, patient, and completely trustworthy. Peace of mind for working parents.',
    isApproved: true,
    isFeatured: true,
    createdAt: '',
  },
  {
    _id: 'r4',
    customerName: 'Daniel Brooks',
    rating: 5,
    serviceName: 'Elderly Care',
    description: 'Compassionate and respectful care for my father. Truly grateful for the Sunway team.',
    isApproved: true,
    isFeatured: false,
    createdAt: '',
  },
];

async function getHomepageData() {
  try {
    const [servicesRes, reviewsRes, settingsRes] = await Promise.all([
      fetch(`${API_URL}/services?activeOnly=true`, { cache: 'no-store' }),
      fetch(`${API_URL}/reviews?approvedOnly=true`, { cache: 'no-store' }),
      fetch(`${API_URL}/settings`, { cache: 'no-store' }),
    ]);

    const servicesJson: ApiResponse<Service[]> = servicesRes.ok ? await servicesRes.json() : { success: false, message: '', data: [] };
    const reviewsJson: ApiResponse<Review[]> = reviewsRes.ok ? await reviewsRes.json() : { success: false, message: '', data: [] };
    const settingsJson: ApiResponse<SiteSettings> = settingsRes.ok ? await settingsRes.json() : { success: false, message: '', data: {} as SiteSettings };

    return {
      services: servicesJson.data?.length ? servicesJson.data : DEFAULT_SERVICES,
      reviews: reviewsJson.data?.length ? reviewsJson.data : DEFAULT_REVIEWS,
      settings: settingsJson.data || ({} as SiteSettings),
    };
  } catch {
    return {
      services: DEFAULT_SERVICES,
      reviews: DEFAULT_REVIEWS,
      settings: {} as SiteSettings,
    };
  }
}

export default async function HomePage() {
  const { services, reviews, settings } = await getHomepageData();

  const phone = settings.phone || '+1 (555) 234-5678';
  const email = settings.email || 'info@sunwayhomeservice.com';
  const address = settings.address || '1240 Sunway Boulevard, Suite 200, Austin, TX 78701';
  const whatsappNumber = settings.whatsappNumber || '15552345678';

  return (
    <>
      <Header phone={phone} />

      <main className="flex-1">
        {/* SECTION 2 — AUTO-SCROLLING 4-SLIDE HERO + OVERLAPPING SERVICE BAR */}
        <HeroSlider services={services} />

        {/* SECTION 3 — OUR HOME SERVICES */}
        <section id="services" className="pt-24 pb-20 bg-white">
          <div className="container-sunway">
            <SectionHeading
              eyebrow="What We Offer"
              title="Our Home Services"
              subtitle="Comprehensive, dependable care for every corner of your home, delivered by trained specialists."
            />

            <ServicesBookFlip services={services} />
          </div>
        </section>

        {/* SECTION 4 — ABOUT US */}
        <section id="about" className="py-20 bg-[#F7F0E6] border-y border-[#E9E1D5]">
          <div className="container-sunway">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6">
                <SoftTiltCard>
                  <AboutMediaShowcase />
                </SoftTiltCard>
              </div>

              <div className="lg:col-span-6 space-y-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D99A20]">
                  About Sunway Home Service
                </p>
                <h2 className="text-3xl md:text-4xl font-bold text-[#082B50]">
                  Dedicated to Keeping Your Home Spotless &amp; Stress-Free
                </h2>
                <p className="text-[#263448] leading-relaxed">
                  At Sunway Home Service, we believe your home deserves consistent, respectful, and detail-oriented care. Our mission is to make professional home maintenance effortless and accessible for busy families and homeowners.
                </p>
                <p className="text-[#5A687A] leading-relaxed">
                  Every technician and housekeeper on our team undergoes thorough background verification, hands-on training, and quality audits so you can welcome us into your home with complete peace of mind.
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {[
                    'Background-verified professionals',
                    'Eco-friendly cleaning solutions',
                    'Transparent upfront pricing',
                    '100% customer satisfaction focus',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm font-medium text-[#082B50]">
                      <CheckCircle2 className="w-4 h-4 text-[#D99A20] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5 — TAILORED AROUND YOUR FAMILY'S ROUTINE */}
        <section className="py-24 bg-white">
          <div className="container-sunway">
            <SectionHeading
              eyebrow="Care That Makes Everyday Life Easier"
              title="Tailored Around Your Family's Routine"
              subtitle="Whether you need daily housekeeping, attentive childcare, dignified senior support, or fresh home-cooked meals, we match you with the right specialist."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: Sparkles,
                  title: 'Reliable Maid Services for a Pristine Home',
                  desc: 'Daily sweeping, mopping, dusting, utensil sanitizing, and organized upkeep on your schedule.',
                  tag: 'Home Cleaning',
                  href: '/services/home-cleaning',
                },
                {
                  icon: Baby,
                  title: 'Loving, Attentive Babysitting for Your Children',
                  desc: 'Trained nannies and babysitters who support feeding, playtime, and safe daily routines.',
                  tag: 'Child & Baby Care',
                  href: '/services/babysitting',
                },
                {
                  icon: HeartHandshake,
                  title: 'Dignified Elderly Care & Gentle Companionship',
                  desc: 'Compassionate attendants supporting senior citizens with mobility, daily comfort, and care.',
                  tag: 'Senior Support',
                  href: '/services/elderly-care',
                },
                {
                  icon: UtensilsCrossed,
                  title: 'Fresh, Wholesome Home-Cooked Meals Daily',
                  desc: 'Experienced cooks preparing hygienic breakfast, lunch, and dinner tailored to your taste.',
                  tag: 'Home Cooking',
                  href: '/services/cooking',
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <Link
                    key={card.title}
                    href={card.href}
                    className="group relative rounded-2xl border border-[#E9E1D5] bg-[#FDFBF7] p-7 hover:bg-white hover:border-[#D99A20] hover:-translate-y-1.5 hover:shadow-xl hover:shadow-[#082B50]/5 transition-all duration-300 flex flex-col justify-between overflow-hidden"
                  >
                    <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#082B50] via-[#D99A20] to-[#082B50] opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-5">
                        <div className="w-11 h-11 rounded-xl bg-[#082B50]/5 group-hover:bg-[#082B50] text-[#082B50] group-hover:text-[#D99A20] flex items-center justify-center transition-colors">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-[#D99A20] bg-[#D99A20]/10 px-3 py-1 rounded-full">
                          {card.tag}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-[#082B50] group-hover:text-[#D99A20] transition-colors mb-2.5 leading-snug">
                        {card.title}
                      </h3>
                      <p className="text-sm text-[#5A687A] leading-relaxed">{card.desc}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#082B50] mt-6 pt-4 border-t border-[#E9E1D5]/70 group-hover:gap-2.5 transition-all">
                      Explore Service <ArrowRight className="w-3.5 h-3.5 text-[#D99A20]" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 6 — FINDING HELP SHOULD BE SIMPLE (HOW IT WORKS) */}
        <SimpleProcessSection />

        {/* SECTION 7 — ORGANIZED ACROSS THREE DEDICATED PILLARS */}
        <section className="py-24 bg-white">
          <div className="container-sunway">
            <SectionHeading
              eyebrow="Comprehensive Care"
              title="Organized Across Three Dedicated Pillars"
              subtitle="Structured domestic support designed around every aspect of modern family life."
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: Sparkles,
                  title: 'Home Assistance',
                  image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80',
                  desc: 'Routine house cleaning, deep cleaning, housekeeping, and daily kitchen & home maintenance.',
                  points: ['Maid & Housekeeping', 'Deep Cleaning', 'Home Cooking'],
                },
                {
                  icon: ShieldCheck,
                  title: 'Family & Child Care',
                  image: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=900&q=80',
                  desc: 'Warm, attentive caregivers for infants, toddlers, and growing children in a safe environment.',
                  points: ['Babysitter Service', 'Japa Maid / Nanny', 'After-School Support'],
                },
                {
                  icon: Clock,
                  title: 'Personal Care & Support',
                  image: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=900&q=80',
                  desc: 'Respectful 12-hour and 24-hour assistance for senior citizens and recovering family members.',
                  points: ['Elderly Caretaker', 'Patient Caretaker', '24/7 Live-in Support'],
                },
              ].map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="group relative h-[380px] rounded-2xl overflow-hidden border border-[#E9E1D5] shadow-md hover:shadow-2xl hover:shadow-[#082B50]/15 transition-all duration-300"
                  >
                    <Image
                      src={pillar.image}
                      alt={pillar.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#061F3B] via-[#082B50]/45 to-transparent transition-opacity duration-300 group-hover:via-[#082B50]/80" />

                    {/* Bottom Content + Hover Drawer */}
                    <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                      <div className="flex items-center gap-3 mb-1">
                        <div className="w-10 h-10 rounded-xl bg-[#D99A20] text-[#082B50] flex items-center justify-center shrink-0 shadow-md">
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3 className="text-xl font-bold !text-white" style={{ color: '#ffffff' }}>
                          {pillar.title}
                        </h3>
                      </div>

                      {/* Drawer that opens on hover */}
                      <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-300 ease-out">
                        <div className="overflow-hidden">
                          <p className="text-sm text-slate-200 leading-relaxed pt-3 mb-4">
                            {pillar.desc}
                          </p>
                          <ul className="space-y-2 border-t border-white/15 pt-3">
                            {pillar.points.map((pt) => (
                              <li key={pt} className="flex items-center gap-2 text-sm font-medium text-white">
                                <CheckCircle2 className="w-4 h-4 text-[#D99A20] shrink-0" />
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 8 — WHY CHOOSE US (GSAP + ScrollTrigger) */}
        <WhyChooseUsSection />

        {/* SECTION 9 — CUSTOMER REVIEWS */}
        <section id="reviews" className="py-20 bg-[#F7F0E6] border-y border-[#E9E1D5]">
          <div className="container-sunway">
            <SectionHeading
              eyebrow="Trusted by Families"
              title="What Our Customers Say"
              subtitle="Real feedback from homeowners who trust Sunway Home Service."
            />

            <ReviewsMarquee reviews={reviews} />
          </div>
        </section>

        {/* SECTION 10 — FREQUENTLY ASKED QUESTIONS */}
        <FaqSection />

        {/* SECTION 11 — FINAL CTA BANNER */}
        <section className="py-16 bg-white">
          <div className="container-sunway">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#061F3B] via-[#082B50] to-[#0D3B6E] px-8 py-12 md:px-14 md:py-16 text-white shadow-2xl shadow-[#082B50]/15">
              <div className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#D99A20]/20 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#D99A20]/10 blur-3xl" />

              <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
                <div className="max-w-2xl text-center lg:text-left">
                  <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-[#F4C152] mb-3">
                    Get Started Today
                  </span>
                  <h2 className="text-2xl md:text-4xl font-bold !text-white mb-3 leading-tight" style={{ color: '#ffffff' }}>
                    The Right Help Can Change Your Everyday Life.
                  </h2>
                  <p className="text-slate-200/90 text-sm md:text-base leading-relaxed">
                    Book background-verified maids, cooks, nannies, and caretakers with flexible plans and transparent pricing.
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-4 shrink-0">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-[#D99A20] hover:bg-[#e4a62a] text-[#082B50] font-bold px-7 py-4 rounded-xl shadow-lg shadow-[#D99A20]/25 hover:-translate-y-0.5 transition-all"
                  >
                    <CalendarCheck className="w-4 h-4" />
                    Book a Service
                  </Link>
                  <a
                    href={`tel:${phone}`}
                    className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white font-semibold px-7 py-4 rounded-xl transition-all"
                  >
                    <Phone className="w-4 h-4 text-[#D99A20]" />
                    {phone}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>

      <Footer settings={settings} services={services} />
    </>
  );
}
