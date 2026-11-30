import { Review } from '@/types/psychologist';
import { ReviewCard } from '../ReviewCard/ReviewCard';
import css from './ReviewList.module.css';

interface ReviewListProps {
  reviews: Review[];
}
export default function ReviewList({ reviews }: ReviewListProps) {
  return (
    <ul className={css.reviewList}>
      {reviews.map((review, index) => (
        <ReviewCard key={`${review.reviewer}_${index}`} review={review} />
      ))}
    </ul>
  );
}
