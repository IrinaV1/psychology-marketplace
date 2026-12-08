'use client';

import Button from '../Button/Button';
import Card from '../Card/Card';
import Loader from '../Loader/Loader';
import css from './GridCard.module.css';

import { Psychologist } from '@/types/psychologist';

interface GridCardProps {
  psychologists: Psychologist[];
  onLoadMore?: () => void;
  hasNextPage?: boolean;
  isFetchingNextPage?: boolean;
}
export default function GridCard({
  psychologists,
  onLoadMore,
  hasNextPage = false,
  isFetchingNextPage = false,
}: GridCardProps) {
  return (
    <div className={css.containerCards}>
      {psychologists.map(psychologist => (
        <Card key={psychologist.id} psychologist={psychologist} />
      ))}
      {onLoadMore &&
        hasNextPage &&
        (isFetchingNextPage ? (
          <Loader />
        ) : (
          <Button
            type="button"
            className={css.loadMoreBtn}
            onClick={onLoadMore}
            disabled={isFetchingNextPage}
          >
            Load More
          </Button>
        ))}
    </div>
  );
}
