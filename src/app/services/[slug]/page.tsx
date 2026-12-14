import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CheckCircle2, Clock, BadgeDollarSign, ArrowLeft, ChevronRight } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ServiceCard from '@/components/ui/ServiceCard';
import BookingForm from '@/components/forms/BookingForm';
import { ApiResponse, Service } from '@/types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

async function getServiceDetails(slug: string) {
  try {
    const [detailRes, allServicesRes] = await Promise.all([
      fetch(`${API_URL}/services/${slug}`, { cache: 'no-store' }),
      fetch(`${API_URL}/services?activeOnly=true`, { cache: 'no-store' }),
    ]);

    if (!detailRes.ok) return null;

    const detailJson: ApiResponse<{ service: Service; relatedServices: Service[] }> = await detailRes.json();
    const allJson: ApiResponse<Service[]> = allServicesRes.ok ? await allServicesRes.json() : { success: false, message: '', data: [] };

    return {
      service: detailJson.data.service,
      relatedServices: detailJson.data.relatedServices || [],
      allServices: allJson.data || [],
    };
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const data = await getServiceDetails(slug);
  if (!data) {
    return { title: 'Service Not Found | Sunway Home Service' };
  }
  const { service } = data;
  return {
    title: service.seo?.metaTitle || `${service.title} | Sunway Home Service`,
    description: service.seo?.metaDescription || service.shortDescription,
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = await getServiceDetails(slug);

  if (!data) {
    notFound();
  }

  const { service, relatedServices, allServices } = data;
  const bannerUrl =
    service.bannerImage?.url ||
    service.image?.url ||
    'https://images.unsplash.com/photo-1581578731548-c64642725985?auto=format&fit=crop&w=1600&q=80';

  return (
    <>
      <Header />

      <main className="flex-1">
        {/* Banner */}
        <section className="relative bg-[#061F3B] text-white py-16 md:py-24 overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0">
            <Image
              src={bannerUrl}
              alt={service.title}
              fill
              sizes="100vw"
              className="object-cover object-center scale-105 opacity-40"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#061F3B] via-[#082B50]/90 to-[#082B50]/55" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061F3B]/80 via-transparent to-transparent" />
          </div>

          {/* Subtle Brand Accent Glow */}
          <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#D99A20]/15 blur-3xl" />

          <div className="container-sunway relative z-10">
            <nav className="flex items-center gap-2 text-xs text-slate-300/90 mb-6" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-[#D99A20] transition-colors">Home</Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <Link href="/#services" className="hover:text-[#D99A20] transition-colors">Services</Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-white font-medium">{service.title}</span>
            </nav>

            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase bg-[#D99A20]/20 text-[#F4C152] border border-[#D99A20]/30 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D99A20]" />
                {(typeof service.category === 'object' && service.category?.name) || 'Sunway Verified Service'}
              </span>

              <h1
                className="text-3xl sm:text-5xl font-bold tracking-tight !text-white mb-4 drop-shadow-sm"
                style={{ color: '#ffffff' }}
              >
                {service.title}
              </h1>

              <p className="text-slate-200/95 max-w-2xl text-base md:text-lg leading-relaxed mb-8">
                {service.shortDescription}
              </p>

              <div className="flex flex-wrap items-center gap-3 text-sm">
                {service.priceRange && (
                  <span className="inline-flex items-center gap-2.5 bg-white/10 backdrop-blur-md border border-white/15 px-4 py-2.5 rounded-xl text-white font-medium shadow-sm">
                    <BadgeDollarSign className="w-4 h-4 text-[#D99A20]" />
                    {service.priceRange}
                  </span>
                )}
                {service.duration && (
                  <span className="inline-flex items-center gap-2.5 bg-white/10 backdrop-blur-md border border-white/15 px-4 py-2.5 rounded-xl text-white font-medium shadow-sm">
                    <Clock className="w-4 h-4 text-[#D99A20]" />
                    {service.duration}
                  </span>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16 bg-white">
          <div className="container-sunway grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 space-y-10">
              <div>
                <h2 className="text-2xl font-bold text-[#082B50] mb-3">Service Overview</h2>
                <p className="text-[#263448] leading-relaxed">{service.detailedDescription}</p>
              </div>

              {service.benefits?.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-[#082B50] mb-4">Key Benefits</h2>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {service.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-[#263448]">
                        <CheckCircle2 className="w-4 h-4 text-[#D99A20] shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {service.features?.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-[#082B50] mb-4">What Is Included</h2>
                  <div className="bg-[#F7F0E6] border border-[#E9E1D5] rounded-xl p-6 space-y-2.5">
                    {service.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-sm text-[#082B50] font-medium">
                        <CheckCircle2 className="w-4 h-4 text-[#D99A20] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {service.processSteps?.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-[#082B50] mb-4">Our Service Process</h2>
                  <div className="space-y-4">
                    {service.processSteps.map((step, i) => (
                      <div key={i} className="flex items-start gap-4 p-4 border border-[#E9E1D5] rounded-xl">
                        <span className="w-8 h-8 rounded-full bg-[#082B50] text-[#D99A20] font-bold text-sm flex items-center justify-center shrink-0">
                          {i + 1}
                        </span>
                        <div>
                          <h3 className="font-bold text-[#082B50] text-base">{step.title}</h3>
                          <p className="text-sm text-[#5A687A] mt-0.5">{step.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {service.faqs?.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-[#082B50] mb-4">Frequently Asked Questions</h2>
                  <div className="space-y-3">
                    {service.faqs.map((faq, i) => (
                      <div key={i} className="border border-[#E9E1D5] rounded-xl p-5">
                        <h3 className="font-bold text-[#082B50] text-base mb-1.5">{faq.question}</h3>
                        <p className="text-sm text-[#5A687A]">{faq.answer}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <Link href="/#services" className="inline-flex items-center gap-2 text-sm font-semibold text-[#082B50] hover:text-[#D99A20]">
                <ArrowLeft className="w-4 h-4" />
                Back to All Services
              </Link>
            </div>

            {/* Sidebar Booking Form */}
            <div className="lg:col-span-5">
              <div className="sticky top-24">
                <h2 className="text-2xl font-bold text-[#082B50] mb-4">Book {service.title}</h2>
                <BookingForm services={allServices} defaultServiceId={service._id} />
              </div>
            </div>
          </div>
        </section>

        {/* Related Services */}
        {relatedServices.length > 0 && (
          <section className="py-16 bg-[#F7F0E6] border-t border-[#E9E1D5]">
            <div className="container-sunway">
              <h2 className="text-2xl md:text-3xl font-bold text-[#082B50] mb-8">Related Services</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedServices.map((rel) => (
                  <ServiceCard key={rel._id} service={rel} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer services={allServices} />
    </>
  );
}
