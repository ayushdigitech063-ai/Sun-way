import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export const metadata = {
  title: 'Terms & Conditions | Sunway Home Service',
  description: 'Terms and Conditions for Sunway Home Service.',
};

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-16 bg-white">
        <div className="container-sunway max-w-3xl space-y-6">
          <h1 className="text-3xl md:text-4xl font-bold text-[#082B50]">Terms &amp; Conditions</h1>
          <p className="text-[#263448] leading-relaxed">
            By booking a service with Sunway Home Service, you agree to the following terms and conditions.
          </p>
          <h2 className="text-xl font-bold text-[#082B50]">Bookings &amp; Scheduling</h2>
          <p className="text-[#5A687A] leading-relaxed">
            Please provide accurate address and contact details when booking. If you need to reschedule or cancel,
            we kindly ask for at least 24 hours advance notice.
          </p>
          <h2 className="text-xl font-bold text-[#082B50]">Service Guarantee</h2>
          <p className="text-[#5A687A] leading-relaxed">
            If any aspect of our service does not meet your expectations, notify us within 24 hours and we will
            promptly address it.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
