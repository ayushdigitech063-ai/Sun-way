import Image from 'next/image';
import { CheckCircle2, ShieldCheck, Clock, BadgeDollarSign } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SoftTiltCard from '@/components/ui/SoftTiltCard';

export const metadata = {
  title: 'About Us | Sunway Home Service',
  description: 'Learn about Sunway Home Service, our mission, vetted professionals, and commitment to quality home care.',
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="bg-[#F7F0E6] border-b border-[#E9E1D5] py-16">
          <div className="container-sunway text-center max-w-3xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D99A20] mb-2">
              About Sunway Home Service
            </p>
            <h1 className="text-3xl md:text-5xl font-bold text-[#082B50] mb-4">
              Dedicated to Keeping Your Home Spotless &amp; Stress-Free
            </h1>
            <p className="text-[#5A687A] text-base md:text-lg">
              Reliable, background-verified domestic staff and home care professionals you can welcome with complete peace of mind.
            </p>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="container-sunway grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <SoftTiltCard>
                <div className="relative rounded-2xl overflow-hidden border-4 border-[#F7F0E6] shadow-lg aspect-[4/3]">
                  <Image
                    src="https://images.unsplash.com/photo-1581578731548-c64642725985?auto=format&fit=crop&w=1200&q=80"
                    alt="Trained Sunway Home Service team"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                    priority
                  />
                </div>
              </SoftTiltCard>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <h2 className="text-2xl md:text-3xl font-bold text-[#082B50]">
                Our Mission &amp; Commitment
              </h2>
              <p className="text-[#263448] leading-relaxed">
                At Sunway Home Service, we believe your home deserves consistent, respectful, and detail-oriented care. Whether you need a daily house maid, a skilled home cook, a caring babysitter, or an elderly care attendant, we match your family with trusted professionals.
              </p>
              <p className="text-[#5A687A] leading-relaxed">
                Every team member undergoes thorough ID verification, background screening, and practical training before joining our network.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  '100% Background-Verified Staff',
                  'Prompt Replacement Guarantee',
                  'Transparent & Affordable Plans',
                  'Dedicated Customer Support',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm font-medium text-[#082B50]">
                    <CheckCircle2 className="w-4 h-4 text-[#D99A20] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="py-16 bg-[#F7F0E6] border-t border-[#E9E1D5]">
          <div className="container-sunway grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: ShieldCheck, title: 'Verified Professionals', desc: 'Strict police and ID verification for every staff member.' },
              { icon: Clock, title: 'On-Time Service', desc: 'Punctual arrivals and dependable daily attendance.' },
              { icon: BadgeDollarSign, title: 'Affordable Pricing', desc: 'Clear monthly and visit-based plans with zero hidden fees.' },
            ].map((item) => (
              <SoftTiltCard key={item.title}>
                <div className="card-sunway p-6 bg-white h-full">
                  <item.icon className="w-8 h-8 text-[#D99A20] mb-3" />
                  <h3 className="text-lg font-bold text-[#082B50] mb-1.5">{item.title}</h3>
                  <p className="text-sm text-[#5A687A]">{item.desc}</p>
                </div>
              </SoftTiltCard>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
