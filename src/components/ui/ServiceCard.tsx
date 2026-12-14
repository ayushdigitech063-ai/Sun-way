import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Clock } from 'lucide-react';
import { Service } from '@/types';

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  const imageUrl =
    service.image?.url ||
    'https://images.unsplash.com/photo-1581578731548-c64642725985?auto=format&fit=crop&w=1000&q=80';

  return (
    <article className="card-sunway overflow-hidden flex flex-col h-full">
      <div className="relative h-52 w-full bg-[#F7F0E6] overflow-hidden">
        <Image
          src={imageUrl}
          alt={service.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          className="object-cover transition-transform duration-300 hover:scale-105"
        />
        {service.priceRange && (
          <span className="absolute top-3 right-3 bg-[#082B50]/90 text-white text-xs font-semibold px-3 py-1 rounded-full">
            {service.priceRange}
          </span>
        )}
      </div>

      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-xl font-bold text-[#082B50] mb-2">{service.title}</h3>
        <p className="text-sm text-[#5A687A] leading-relaxed flex-1 mb-4">
          {service.shortDescription}
        </p>

        <div className="pt-4 border-t border-[#E9E1D5] flex items-center justify-between">
          {service.duration ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5A687A]">
              <Clock className="w-3.5 h-3.5 text-[#D99A20]" />
              {service.duration}
            </span>
          ) : (
            <span />
          )}

          <Link
            href={`/services/${service.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#082B50] hover:text-[#D99A20] transition-colors"
          >
            View Details
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
