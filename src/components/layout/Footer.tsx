import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin, Globe, Share2, MessageCircle } from 'lucide-react';
import { Service, SiteSettings } from '@/types';

interface FooterProps {
  settings?: Partial<SiteSettings>;
  services?: Service[];
}

export default function Footer({ settings, services = [] }: FooterProps) {
  const phone = settings?.phone || '+1 (555) 234-5678';
  const email = settings?.email || 'info@sunwayhomeservice.com';
  const address = settings?.address || '1240 Sunway Boulevard, Suite 200, Austin, TX 78701';
  const description =
    settings?.footerDescription ||
    'Sunway Home Service delivers reliable, vetted, and affordable home care solutions to keep your residence spotless, comfortable, and well-maintained.';

  return (
    <footer className="bg-[#082B50] text-slate-200 pt-16 pb-8">
      <div className="container-sunway">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/15">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-14 w-14 rounded-lg overflow-hidden bg-white border border-white/20 shrink-0">
                <Image
                  src="/images/sunway-logo.jpg"
                  alt="Sunway Home Service Logo"
                  width={56}
                  height={56}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="block font-heading text-xl font-bold text-white">Sunway</span>
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#D99A20]">
                  Home Service
                </span>
              </div>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed mb-5">{description}</p>
            <div className="flex items-center gap-3">
              {[
                { icon: Globe, href: settings?.socialLinks?.facebook || 'https://facebook.com', label: 'Facebook' },
                { icon: Share2, href: settings?.socialLinks?.instagram || 'https://instagram.com', label: 'Instagram' },
                { icon: MessageCircle, href: settings?.socialLinks?.twitter || 'https://twitter.com', label: 'Twitter' },
                { icon: Mail, href: settings?.socialLinks?.linkedin || 'https://linkedin.com', label: 'LinkedIn' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#D99A20] text-white flex items-center justify-center transition-colors"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-lg font-bold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/#home" className="hover:text-[#D99A20] transition-colors">Home</Link></li>
              <li><Link href="/#services" className="hover:text-[#D99A20] transition-colors">Our Services</Link></li>
              <li><Link href="/#about" className="hover:text-[#D99A20] transition-colors">About Us</Link></li>
              <li><Link href="/#why-choose-us" className="hover:text-[#D99A20] transition-colors">Why Choose Us</Link></li>
              <li><Link href="/#reviews" className="hover:text-[#D99A20] transition-colors">Customer Reviews</Link></li>
              <li><Link href="/#booking" className="hover:text-[#D99A20] transition-colors">Book a Service</Link></li>
            </ul>
          </div>

          {/* Service Links */}
          <div>
            <h3 className="font-heading text-lg font-bold text-white mb-4">Our Services</h3>
            <ul className="space-y-2.5 text-sm">
              {(services.length > 0
                ? services.slice(0, 6)
                : [
                    { title: 'Home Cleaning', slug: 'home-cleaning' },
                    { title: 'Deep Cleaning', slug: 'deep-cleaning' },
                    { title: 'Laundry Services', slug: 'laundry' },
                    { title: 'Pest Control', slug: 'pest-control' },
                    { title: 'Gardening', slug: 'gardening' },
                    { title: 'Home Maintenance', slug: 'home-maintenance' },
                  ]
              ).map((svc) => (
                <li key={svc.slug}>
                  <Link href={`/services/${svc.slug}`} className="hover:text-[#D99A20] transition-colors">
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading text-lg font-bold text-white mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#D99A20] shrink-0 mt-1" />
                <a href={`tel:${phone.replace(/[^+\d]/g, '')}`} className="hover:text-white transition-colors">
                  {phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#D99A20] shrink-0 mt-1" />
                <a href={`mailto:${email}`} className="hover:text-white transition-colors">
                  {email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D99A20] shrink-0 mt-1" />
                <span>{address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>&copy; {new Date().getFullYear()} Sunway Home Service. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link href="/admin/login" className="hover:text-white transition-colors">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
