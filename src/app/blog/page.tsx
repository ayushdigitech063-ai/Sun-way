import Image from 'next/image';
import Link from 'next/link';
import { Calendar, ArrowRight } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SoftTiltCard from '@/components/ui/SoftTiltCard';

export const metadata = {
  title: 'Blog | Sunway Home Service',
  description: 'Home care tips, housekeeping guides, and family care advice from Sunway Home Service.',
};

const BLOG_POSTS = [
  {
    title: 'How to Choose a Verified House Maid for Your Family',
    date: 'December 2026',
    category: 'Housekeeping',
    excerpt: 'Key background checks, trial-period tips, and clear task checklists to ensure a smooth and trustworthy hiring experience.',
    image: 'https://images.unsplash.com/photo-1581578731548-c64642725985?auto=format&fit=crop&w=900&q=80',
    href: '/services/house-maid',
  },
  {
    title: 'Benefits of Hiring a Trained Home Cook for Daily Meals',
    date: 'December 2026',
    category: 'Cooking Services',
    excerpt: 'Save hours every week while enjoying hygienic, nutritious, home-cooked meals customized to your family’s taste.',
    image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80',
    href: '/services/cooking-services',
  },
  {
    title: 'Essential Safety Tips for In-Home Elderly & Patient Care',
    date: 'December 2026',
    category: 'Elderly Care',
    excerpt: 'Creating a comfortable, fall-safe home environment with compassionate, trained attendants for senior citizens.',
    image: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=900&q=80',
    href: '/services/elderly-care',
  },
];

export default function BlogPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="bg-[#F7F0E6] border-b border-[#E9E1D5] py-16">
          <div className="container-sunway text-center max-w-3xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D99A20] mb-2">
              Sunway Journal
            </p>
            <h1 className="text-3xl md:text-5xl font-bold text-[#082B50] mb-4">
              Home Care Tips &amp; Guides
            </h1>
            <p className="text-[#5A687A] text-base md:text-lg">
              Practical advice on housekeeping, healthy home cooking, child care, and senior support.
            </p>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="container-sunway grid grid-cols-1 md:grid-cols-3 gap-8">
            {BLOG_POSTS.map((post) => (
              <SoftTiltCard key={post.title} className="h-full">
                <article className="card-sunway overflow-hidden flex flex-col h-full">
                  <div className="relative h-48 bg-[#F7F0E6]">
                    <Image src={post.image} alt={post.title} fill sizes="400px" className="object-cover" />
                  </div>
                  <div className="p-6 flex flex-col flex-1 justify-between">
                    <div>
                      <div className="flex items-center justify-between text-xs text-[#D99A20] font-semibold mb-2">
                        <span>{post.category}</span>
                        <span className="inline-flex items-center gap-1 text-[#5A687A]">
                          <Calendar className="w-3.5 h-3.5" />
                          {post.date}
                        </span>
                      </div>
                      <h2 className="text-xl font-bold text-[#082B50] mb-2">{post.title}</h2>
                      <p className="text-sm text-[#5A687A] leading-relaxed mb-4">{post.excerpt}</p>
                    </div>
                    <Link
                      href={post.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#082B50] hover:text-[#D99A20]"
                    >
                      Explore Related Service
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </article>
              </SoftTiltCard>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
