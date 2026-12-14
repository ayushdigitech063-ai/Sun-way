import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ContactForm from '@/components/forms/ContactForm';

export const metadata = {
  title: 'Contact Us | Sunway Home Service',
  description: 'Get in touch with Sunway Home Service for bookings, inquiries, or custom domestic staffing.',
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="bg-[#F7F0E6] border-b border-[#E9E1D5] py-16">
          <div className="container-sunway text-center max-w-3xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D99A20] mb-2">
              Get In Touch
            </p>
            <h1 className="text-3xl md:text-5xl font-bold text-[#082B50] mb-4">
              Contact Sunway Home Service
            </h1>
            <p className="text-[#5A687A] text-base md:text-lg">
              Have questions or need a custom home care plan? Reach out to our support team.
            </p>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="container-sunway grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <div className="card-sunway p-6 space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#F7F0E6] text-[#082B50] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-[#D99A20]" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#5A687A]">Phone</p>
                    <a href="tel:+15552345678" className="font-semibold text-[#082B50] hover:text-[#D99A20]">
                      +1 (555) 234-5678
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#F7F0E6] text-[#082B50] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-[#D99A20]" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#5A687A]">Email</p>
                    <a href="mailto:info@sunwayhomeservice.com" className="font-semibold text-[#082B50] hover:text-[#D99A20]">
                      info@sunwayhomeservice.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#F7F0E6] text-[#082B50] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#D99A20]" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#5A687A]">Business Address</p>
                    <p className="text-sm font-medium text-[#263448]">
                      1240 Sunway Boulevard, Suite 200, Austin, TX 78701
                    </p>
                  </div>
                </div>

                <a
                  href="https://wa.me/15552345678"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
