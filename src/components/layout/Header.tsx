'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  Phone,
  Menu,
  X,
  CalendarCheck,
  ChevronDown,
  ArrowRight,
  Sparkles,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { apiFetch } from '@/lib/api';
import BookingModal from '@/components/forms/BookingModal';
import { ApiResponse, Category, Service } from '@/types';

interface HeaderProps {
  phone?: string;
}

const STATIC_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Blog', href: '/blog' },
  { label: 'About Us', href: '/about' },
  { label: 'Contact Us', href: '/contact' },
];

export default function Header({ phone = '+1 (555) 234-5678' }: HeaderProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

  const [categories, setCategories] = useState<Category[]>([
    { _id: 'c1', name: 'Housekeeping & Cooking', slug: 'housekeeping-cooking', isActive: true, displayOrder: 1 },
    { _id: 'c2', name: 'Family & Medical Care', slug: 'family-medical-care', isActive: true, displayOrder: 2 },
  ]);
  const [services, setServices] = useState<Service[]>([
    { _id: '1', title: 'House Maid & Housekeeping', slug: 'house-maid', category: 'c1', shortDescription: 'Daily sweeping, mopping, dusting & home upkeep.', detailedDescription: '', image: { url: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=800&q=80' }, benefits: [], features: [], processSteps: [], faqs: [], isActive: true, isFeatured: true, displayOrder: 1 },
    { _id: '2', title: 'Cook / Cooking Services', slug: 'cooking-services', category: 'c1', shortDescription: 'Hygienic daily home-style meals.', detailedDescription: '', image: { url: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80' }, benefits: [], features: [], processSteps: [], faqs: [], isActive: true, isFeatured: false, displayOrder: 2 },
    { _id: '3', title: 'Babysitting & Child Care', slug: 'babysitting', category: 'c2', shortDescription: 'Caring nannies for infants and children.', detailedDescription: '', image: { url: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=800&q=80' }, benefits: [], features: [], processSteps: [], faqs: [], isActive: true, isFeatured: false, displayOrder: 3 },
    { _id: '4', title: 'Elderly Care', slug: 'elderly-care', category: 'c2', shortDescription: 'Compassionate senior citizen support.', detailedDescription: '', image: { url: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=800&q=80' }, benefits: [], features: [], processSteps: [], faqs: [], isActive: true, isFeatured: false, displayOrder: 4 },
  ]);
  const [loadingMenu, setLoadingMenu] = useState(false);
  const [menuError, setMenuError] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let mounted = true;
    const fetchMenuData = async () => {
      try {
        const [catRes, svcRes] = await Promise.all([
          apiFetch<ApiResponse<Category[]>>('/categories?activeOnly=true'),
          apiFetch<ApiResponse<Service[]>>('/services?activeOnly=true'),
        ]);
        if (mounted) {
          const cats = catRes.data || [];
          const svcs = svcRes.data || [];
          setCategories(
            cats.length > 0
              ? cats
              : [
                  { _id: 'c1', name: 'Housekeeping & Cooking', slug: 'housekeeping-cooking', isActive: true, displayOrder: 1 },
                  { _id: 'c2', name: 'Family & Medical Care', slug: 'family-medical-care', isActive: true, displayOrder: 2 },
                ]
          );
          setServices(
            svcs.length > 0
              ? svcs
              : [
                  { _id: '1', title: 'House Maid & Housekeeping', slug: 'house-maid', category: 'c1', shortDescription: 'Daily sweeping, mopping, dusting & home upkeep.', detailedDescription: '', image: { url: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=800&q=80' }, benefits: [], features: [], processSteps: [], faqs: [], isActive: true, isFeatured: true, displayOrder: 1 },
                  { _id: '2', title: 'Cook / Cooking Services', slug: 'cooking-services', category: 'c1', shortDescription: 'Hygienic daily home-style meals.', detailedDescription: '', image: { url: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80' }, benefits: [], features: [], processSteps: [], faqs: [], isActive: true, isFeatured: false, displayOrder: 2 },
                  { _id: '3', title: 'Babysitting & Child Care', slug: 'babysitting', category: 'c2', shortDescription: 'Caring nannies for infants and children.', detailedDescription: '', image: { url: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=800&q=80' }, benefits: [], features: [], processSteps: [], faqs: [], isActive: true, isFeatured: false, displayOrder: 3 },
                  { _id: '4', title: 'Elderly Care', slug: 'elderly-care', category: 'c2', shortDescription: 'Compassionate senior citizen support.', detailedDescription: '', image: { url: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=800&q=80' }, benefits: [], features: [], processSteps: [], faqs: [], isActive: true, isFeatured: false, displayOrder: 4 },
                ]
          );
          setMenuError(false);
        }
      } catch {
        if (mounted) {
          setCategories([
            { _id: 'c1', name: 'Housekeeping & Cooking', slug: 'housekeeping-cooking', isActive: true, displayOrder: 1 },
            { _id: 'c2', name: 'Family & Medical Care', slug: 'family-medical-care', isActive: true, displayOrder: 2 },
          ]);
          setServices([
            { _id: '1', title: 'House Maid & Housekeeping', slug: 'house-maid', category: 'c1', shortDescription: 'Daily sweeping, mopping, dusting & home upkeep.', detailedDescription: '', image: { url: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=800&q=80' }, benefits: [], features: [], processSteps: [], faqs: [], isActive: true, isFeatured: true, displayOrder: 1 },
            { _id: '2', title: 'Cook / Cooking Services', slug: 'cooking-services', category: 'c1', shortDescription: 'Hygienic daily home-style meals.', detailedDescription: '', image: { url: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80' }, benefits: [], features: [], processSteps: [], faqs: [], isActive: true, isFeatured: false, displayOrder: 2 },
            { _id: '3', title: 'Babysitting & Child Care', slug: 'babysitting', category: 'c2', shortDescription: 'Caring nannies for infants and children.', detailedDescription: '', image: { url: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=800&q=80' }, benefits: [], features: [], processSteps: [], faqs: [], isActive: true, isFeatured: false, displayOrder: 3 },
            { _id: '4', title: 'Elderly Care', slug: 'elderly-care', category: 'c2', shortDescription: 'Compassionate senior citizen support.', detailedDescription: '', image: { url: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=800&q=80' }, benefits: [], features: [], processSteps: [], faqs: [], isActive: true, isFeatured: false, displayOrder: 4 },
          ]);
          setMenuError(false);
        }
      } finally {
        if (mounted) setLoadingMenu(false);
      }
    };
    fetchMenuData();
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const openMega = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setMegaOpen(true);
  };

  const scheduleCloseMega = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = setTimeout(() => setMegaOpen(false), 160);
  };

  const featuredService = services.find((s) => s.isFeatured) || services[0];

  const groupedServices = categories.map((cat) => ({
    category: cat,
    items: services.filter((svc) => {
      const catId = typeof svc.category === 'object' && svc.category ? svc.category._id : svc.category;
      return catId === cat._id;
    }),
  }));

  const uncategorizedServices = services.filter((svc) => !svc.category);

  return (
    <>
    <header className="sticky top-0 z-50 bg-[#FAF6F0]/95 backdrop-blur-md text-[#082B50]">
      <div className="container-sunway">
        <div className="flex items-center justify-between h-24">
          {/* Official Sunway Home Service Logo */}
          <Link href="/" className="flex items-center shrink-0" aria-label="Sunway Home Service Home">
            <div className="h-[92px] w-[92px] rounded-lg overflow-hidden shrink-0">
              <Image
                src="/images/sunway-logo.png"
                alt="Sunway Home Service Logo"
                width={92}
                height={92}
                className="w-full h-full object-contain"
                priority
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main Navigation">
            <Link
              href="/#home"
              className={`text-sm font-medium transition-colors ${
                pathname === '/' ? 'text-[#082B50] font-semibold' : 'text-[#263448] hover:text-[#D99A20]'
              }`}
            >
              Home
            </Link>

            {/* Services Mega Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={openMega}
              onMouseLeave={scheduleCloseMega}
            >
              <button
                type="button"
                onClick={() => setMegaOpen((prev) => !prev)}
                aria-expanded={megaOpen}
                aria-haspopup="true"
                className={`inline-flex items-center gap-1 text-sm font-medium py-2 transition-colors ${
                  pathname.startsWith('/services') || megaOpen
                    ? 'text-[#D99A20]'
                    : 'text-[#263448] hover:text-[#D99A20]'
                }`}
              >
                <span>Services</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${megaOpen ? 'rotate-180' : ''}`} />
              </button>

              {megaOpen && (
                <div
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[780px] max-w-[92vw] z-50"
                  onMouseEnter={openMega}
                  onMouseLeave={scheduleCloseMega}
                >
                  <div className="bg-white border border-[#E9E1D5] rounded-lg shadow-xl p-6 grid grid-cols-12 gap-6">
                    <div className="col-span-8">
                      {loadingMenu ? (
                        <div className="flex items-center justify-center py-10 text-sm text-[#5A687A] gap-2">
                          <Loader2 className="w-4 h-4 animate-spin text-[#D99A20]" />
                          <span>Loading services...</span>
                        </div>
                      ) : menuError ? (
                        <div className="flex items-center gap-2 py-8 text-sm text-rose-600">
                          <AlertCircle className="w-4 h-4" />
                          <span>Unable to load services right now.</span>
                        </div>
                      ) : services.length === 0 ? (
                        <p className="text-sm text-[#5A687A] py-8">No services available.</p>
                      ) : (
                        <div className="grid grid-cols-2 gap-x-6 gap-y-5">
                          {groupedServices
                            .filter((g) => g.items.length > 0)
                            .map((group) => (
                              <div key={group.category._id}>
                                <p className="text-xs font-bold uppercase tracking-wider text-[#082B50] border-b border-[#E9E1D5] pb-1.5 mb-2">
                                  {group.category.name}
                                </p>
                                <ul className="space-y-1.5">
                                  {group.items.map((svc) => (
                                    <li key={svc._id}>
                                      <Link
                                        href={`/services/${svc.slug}`}
                                        onClick={() => setMegaOpen(false)}
                                        className={`group flex items-center gap-2 text-sm py-1 transition-colors ${
                                          pathname === `/services/${svc.slug}`
                                            ? 'text-[#D99A20] font-semibold'
                                            : 'text-[#263448] hover:text-[#D99A20]'
                                        }`}
                                      >
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#D99A20] opacity-60 group-hover:opacity-100" />
                                        <span>{svc.title}</span>
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}

                          {uncategorizedServices.length > 0 && (
                            <div>
                              <p className="text-xs font-bold uppercase tracking-wider text-[#082B50] border-b border-[#E9E1D5] pb-1.5 mb-2">
                                More Services
                              </p>
                              <ul className="space-y-1.5">
                                {uncategorizedServices.map((svc) => (
                                  <li key={svc._id}>
                                    <Link
                                      href={`/services/${svc.slug}`}
                                      onClick={() => setMegaOpen(false)}
                                      className="group flex items-center gap-2 text-sm py-1 text-[#263448] hover:text-[#D99A20]"
                                    >
                                      <span className="w-1.5 h-1.5 rounded-full bg-[#D99A20] opacity-60 group-hover:opacity-100" />
                                      <span>{svc.title}</span>
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Featured Service Panel */}
                    <div className="col-span-4 bg-[#F7F0E6] border border-[#E9E1D5] rounded-md p-4 flex flex-col justify-between">
                      {featuredService ? (
                        <div>
                          <div className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-[#D99A20] mb-2">
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>Featured Service</span>
                          </div>
                          <div className="relative h-28 w-full rounded overflow-hidden mb-3 bg-[#082B50]">
                            <Image
                              src={
                                featuredService.image?.url ||
                                'https://images.unsplash.com/photo-1581578731548-c64642725985?auto=format&fit=crop&w=600&q=80'
                              }
                              alt={featuredService.title}
                              fill
                              sizes="240px"
                              className="object-cover"
                            />
                          </div>
                          <p className="font-heading font-bold text-sm text-[#082B50] mb-1">
                            {featuredService.title}
                          </p>
                          <p className="text-xs text-[#5A687A] line-clamp-2 mb-3">
                            {featuredService.shortDescription}
                          </p>
                        </div>
                      ) : null}

                      <button
                        type="button"
                        onClick={() => {
                          setMegaOpen(false);
                          window.dispatchEvent(new CustomEvent('open-booking-modal'));
                        }}
                        className="btn-primary w-full text-xs py-2.5"
                      >
                        Book a Service
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {STATIC_LINKS.slice(1).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#263448] hover:text-[#D99A20] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-5">
            <a
              href={`tel:${phone.replace(/[^+\d]/g, '')}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#082B50] hover:text-[#D99A20] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#D99A20]" />
              <span>{phone}</span>
            </a>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('open-booking-modal'))}
              className="btn-primary text-sm py-2.5 px-5"
            >
              <CalendarCheck className="w-4 h-4" />
              Book a Service
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg text-[#082B50] hover:bg-[#F7F0E6] transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E9E1D5] bg-white max-h-[85vh] overflow-y-auto">
          <div className="container-sunway py-5 flex flex-col gap-2">
            <Link
              href="/#home"
              onClick={() => setMobileOpen(false)}
              className="py-2 text-base font-medium text-[#263448] hover:text-[#D99A20] border-b border-[#F7F0E6]"
            >
              Home
            </Link>

            {/* Mobile Services Accordion */}
            <div className="border-b border-[#F7F0E6]">
              <button
                type="button"
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                aria-expanded={mobileServicesOpen}
                className="w-full py-2.5 flex items-center justify-between text-base font-medium text-[#263448]"
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {mobileServicesOpen && (
                <div className="pb-3 pl-3 space-y-2">
                  {services.map((svc) => (
                    <Link
                      key={svc._id}
                      href={`/services/${svc.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="block py-1 text-sm text-[#5A687A] hover:text-[#D99A20]"
                    >
                      {svc.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {STATIC_LINKS.slice(1).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 text-base font-medium text-[#263448] hover:text-[#D99A20] border-b border-[#F7F0E6]"
              >
                {link.label}
              </Link>
            ))}

            <div className="pt-3 flex flex-col gap-3">
              <a
                href={`tel:${phone.replace(/[^+\d]/g, '')}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#082B50]"
              >
                <Phone className="w-4 h-4 text-[#D99A20]" />
                {phone}
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  window.dispatchEvent(new CustomEvent('open-booking-modal'));
                }}
                className="btn-primary w-full text-center"
              >
                <CalendarCheck className="w-4 h-4" />
                Book a Service
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
    <BookingModal services={services} />
    </>
  );
}
