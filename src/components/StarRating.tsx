import { Star } from "lucide-react";

interface StarRatingProps {
  rating: number;
  size?: number;
  showNumber?: boolean;
}

export function StarRating({ rating, size = 16, showNumber = false }: StarRatingProps) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;

  return (
    <div className="flex items-center gap-1">
      {[...Array(5)].map((_, i) => {
        if (i < fullStars) {
          return (
            <Star
              key={i}
              size={size}
              className="fill-yellow-400 text-yellow-400"
            />
          );
        } else if (i === fullStars && hasHalfStar) {
          return (
            <Star
              key={i}
              size={size}
              className="fill-yellow-400/50 text-yellow-400"
            />
          );
        } else {
          return (
            <Star
              key={i}
              size={size}
              className="fill-gray-300 text-gray-300"
            />
          );
        }
      })}
      {showNumber && (
        <span className="text-sm text-muted-foreground ml-1 font-medium">
          ({rating.toFixed(1)})
        </span>
      )}
    </div>
  );
}
