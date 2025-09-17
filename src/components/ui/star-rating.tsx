
"use client";

import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StarRatingProps extends React.HTMLAttributes<HTMLDivElement> {
    rating: number;
    totalStars?: number;
    size?: number;
}

export function StarRating({ rating, totalStars = 5, size = 20, className, ...props }: StarRatingProps) {
  const fullStars = Math.floor(rating);
  const partialStar = rating % 1 > 0;
  const emptyStars = totalStars - fullStars - (partialStar ? 1 : 0);

  return (
    <div className={cn("flex items-center", className)} {...props}>
      {[...Array(fullStars)].map((_, i) => (
        <Star
          key={`full-${i}`}
          className={cn('text-yellow-400 fill-yellow-400')}
          style={{ width: size, height: size }}
        />
      ))}
      {partialStar && (
         <div className="relative">
            <Star key="partial" className={cn('text-yellow-400 fill-yellow-400')} style={{ width: size, height: size }} />
        </div>
      )}
      {[...Array(emptyStars)].map((_, i) => (
        <Star
          key={`empty-${i}`}
          className={cn('text-gray-300')}
          style={{ width: size, height: size }}
        />
      ))}
    </div>
  );
}
