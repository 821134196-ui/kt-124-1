import { Star } from 'lucide-react'

interface StarRatingProps {
  stars: 0 | 1 | 2 | 3
  size?: number
  animated?: boolean
}

const StarRating: React.FC<StarRatingProps> = ({ stars, size = 16, animated = false }) => {
  return (
    <div className="flex gap-1">
      {[0, 1, 2].map((index) => (
        <Star
          key={index}
          size={size}
          fill={index < stars ? '#fbbf24' : '#4b5563'}
          color={index < stars ? '#fbbf24' : '#4b5563'}
          strokeWidth={0}
          className={animated && index < stars ? 'animate-bounce' : ''}
          style={animated && index < stars ? { animationDelay: `${index * 0.1}s` } : undefined}
        />
      ))}
    </div>
  )
}

export { StarRating }
export default StarRating
