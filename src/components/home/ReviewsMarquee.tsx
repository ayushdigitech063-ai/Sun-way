'use client';

import ReviewCard from '@/components/ui/ReviewCard';
import { Review } from '@/types';

interface ReviewsMarqueeProps {
  reviews: Review[];
}

export default function ReviewsMarquee({ reviews }: ReviewsMarqueeProps) {
  if (!reviews || reviews.length === 0) {
    return <p className="text-center text-sm text-[#5A687A]">Customer reviews will appear here.</p>;
  }

  // Duplicate list for seamless infinite loop
  const items = [...reviews, ...reviews];

  return (
    <div className="overflow-hidden py-2">
      <div className="animate-sunway-marquee gap-6">
        {items.map((review, idx) => (
          <div key={`${review._id}-${idx}`} className="w-[310px] sm:w-[360px] shrink-0">
            <ReviewCard review={review} />
          </div>
        ))}
      </div>
    </div>
  );
}
