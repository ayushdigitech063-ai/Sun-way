import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export const metadata = {
  title: 'Privacy Policy | Sunway Home Service',
  description: 'Privacy Policy for Sunway Home Service.',
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-16 bg-white">
        <div className="container-sunway max-w-3xl space-y-6">
          <h1 className="text-3xl md:text-4xl font-bold text-[#082B50]">Privacy Policy</h1>
          <p className="text-[#263448] leading-relaxed">
            Sunway Home Service respects your privacy and is committed to protecting your personal information.
            We collect only the details required to schedule, confirm, and deliver your requested home services.
          </p>
          <h2 className="text-xl font-bold text-[#082B50]">Information We Collect</h2>
          <p className="text-[#5A687A] leading-relaxed">
            When you book a service or submit an inquiry, we collect your name, phone number, email address,
            service address, and scheduling preferences. We never sell or rent your personal data to third parties.
          </p>
          <h2 className="text-xl font-bold text-[#082B50]">Data Security</h2>
          <p className="text-[#5A687A] leading-relaxed">
            We implement industry-standard security measures to safeguard your information against unauthorized access.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
