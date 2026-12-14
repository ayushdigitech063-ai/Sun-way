import { Star, Quote } from 'lucide-react';
import SoftTiltCard from '@/components/ui/SoftTiltCard';
import { Review } from '@/types';

interface ReviewCardProps {
  review: Review;
}

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <SoftTiltCard className="h-full">
      <article className="card-sunway p-6 flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, idx) => (
              <Star
                key={idx}
                className={`w-4 h-4 ${
                  idx < review.rating ? 'text-[#D99A20] fill-[#D99A20]' : 'text-slate-300'
                }`}
              />
            ))}
          </div>
          <Quote className="w-5 h-5 text-[#E9E1D5]" />
        </div>

        <p className="text-sm md:text-base text-[#263448] leading-relaxed mb-6">
          &ldquo;{review.description}&rdquo;
        </p>
      </div>

      <div className="flex items-center gap-3 pt-4 border-t border-[#E9E1D5]">
        <div className="w-10 h-10 rounded-full bg-[#082B50] text-white flex items-center justify-center font-semibold text-sm shrink-0">
          {review.customerName.charAt(0).toUpperCase()}
        </div>
        <div>
          <p className="font-semibold text-sm text-[#082B50]">{review.customerName}</p>
          {review.serviceName && (
            <p className="text-xs text-[#5A687A]">{review.serviceName}</p>
          )}
        </div>
      </div>
    </article>
    </SoftTiltCard>
  );
}
