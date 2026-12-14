import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import FloatingSupport from '@/components/layout/FloatingSupport';
import Preloader from '@/components/layout/Preloader';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Sunway Home Service | Professional Home Services You Can Trust',
  description:
    'Reliable and affordable home cleaning, deep cleaning, laundry, pest control, gardening, pet care, and home maintenance services.',
  keywords: [
    'Sunway Home Service',
    'home cleaning',
    'deep cleaning',
    'laundry service',
    'pest control',
    'gardening',
    'pet care',
    'home maintenance',
  ],
  openGraph: {
    title: 'Sunway Home Service | Professional Home Services You Can Trust',
    description:
      'We provide reliable and affordable home services to keep your home clean, comfortable and well-maintained.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-[#263448]">
        <Preloader />
        {children}
        <FloatingSupport />
      </body>
    </html>
  );
}
