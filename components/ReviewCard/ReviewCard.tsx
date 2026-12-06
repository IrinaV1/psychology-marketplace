import { Review } from '@/types/psychologist';
import css from './ReviewCard.module.css';

interface ReviewCardProps {
  review: Review;
}

export function ReviewCard({ review }: ReviewCardProps) {
  return (
    <li className={css.containerReviewCard}>
      <div className={css.wrapperReviewInfo}>
        <div className={css.reviewUserImage}>
          <p className={css.userImg}>M</p>
        </div>
        <div className={css.reviewUserInfo}>
          <h3 className={css.userName}>{review.reviewer}</h3>
          <div className={css.rating}>
            <svg className={css.ratingIcon} width="16" height="16">
              <use href="/icons.svg#icon-star" />
            </svg>
            <span className={css.ratingNum}>{review.rating.toFixed(1)}</span>
          </div>
        </div>
      </div>
      <div className={css.wrapperReviewDescription}>
        <p className={css.reviewDescription}>{review.comment}</p>
      </div>
    </li>
  );
}
