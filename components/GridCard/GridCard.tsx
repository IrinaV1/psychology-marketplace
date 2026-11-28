'use client';

import Button from '../Button/Button';
import Card from '../Card/Card';
import css from './GridCard.module.css';

import { getPsychologists } from '@/lib/firebase/database';
import { useInfiniteQuery } from '@tanstack/react-query';

export default function GridCard() {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } =
    useInfiniteQuery({
      queryKey: ['psychologists'],
      queryFn: ({ pageParam }) => getPsychologists(3, pageParam),
      initialPageParam: null as string | null,
      getNextPageParam: lastPage => lastPage.nextCursor ?? undefined,
    });
  const psychologists = data?.pages.flatMap(page => page.items) ?? [];
  if (isLoading) return <p>Loading...</p>;
  return (
    <div className={css.containerCards}>
      {psychologists.map(psychologist => (
        <Card key={psychologist.id} psychologist={psychologist} />
      ))}
      {hasNextPage && (
        <Button
          type="button"
          className={css.loadMoreBtn}
          onClick={() => fetchNextPage()}
          disabled={isFetchingNextPage}
        >
          Load More
        </Button>
      )}
    </div>
  );
}
