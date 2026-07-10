import { Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';

const StarRating = ({ rating = 0, totalReviews = 0, size = 'md', showCount = true }) => {
  const sizes = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
    xl: 'w-6 h-6'
  };

  const textSizes = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
    xl: 'text-lg'
  };

  const stars = [];
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;

  // Full stars
  for (let i = 0; i < fullStars; i++) {
    stars.push(
      <Star
        key={`full-${i}`}
        className={`${sizes[size]} text-yellow-400 fill-yellow-400`}
      />
    );
  }

  // Half star
  if (hasHalfStar) {
    stars.push(
      <div key="half" className="relative">
        <Star className={`${sizes[size]} text-yellow-400`} />
        <div className="absolute inset-0 overflow-hidden w-1/2">
          <Star className={`${sizes[size]} text-yellow-400 fill-yellow-400`} />
        </div>
      </div>
    );
  }

  // Empty stars
  const emptyStars = 5 - Math.ceil(rating);
  for (let i = 0; i < emptyStars; i++) {
    stars.push(
      <Star
        key={`empty-${i}`}
        className={`${sizes[size]} text-slate-300`}
      />
    );
  }

  return (
    <div className="flex items-center space-x-2">
      <div className="flex items-center space-x-0.5">
        {stars}
      </div>
      {showCount && (
        <span className={`${textSizes[size]} text-slate-600 font-medium`}>
          {rating.toFixed(1)} {totalReviews > 0 && `(${totalReviews})`}
        </span>
      )}
    </div>
  );
};

export const InteractiveStarRating = ({ rating, onRatingChange, size = 'lg' }) => {
  const [hoverRating, setHoverRating] = useState(0);

  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
    xl: 'w-10 h-10'
  };

  return (
    <div className="flex items-center space-x-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <motion.button
          key={star}
          type="button"
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => onRatingChange(star)}
          onMouseEnter={() => setHoverRating(star)}
          onMouseLeave={() => setHoverRating(0)}
          className="focus:outline-none"
        >
          <Star
            className={`${sizes[size]} transition-colors ${
              star <= (hoverRating || rating)
                ? 'text-yellow-400 fill-yellow-400'
                : 'text-slate-300'
            }`}
          />
        </motion.button>
      ))}
    </div>
  );
};

export default StarRating;
