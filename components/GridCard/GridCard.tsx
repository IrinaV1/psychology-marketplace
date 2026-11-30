'use client';

import { useState } from 'react';
import Button from '../Button/Button';
import Card from '../Card/Card';
import css from './GridCard.module.css';

import { getPsychologists } from '@/lib/firebase/database';
import { useQuery } from '@tanstack/react-query';

interface GridCardProps {
  selectedSort: string;
}
export default function GridCard({ selectedSort }: GridCardProps) {
  const [visibleCount, setVisibleCount] = useState(3);

  const {
    data: psychologists = [],

    isLoading,
  } = useQuery({
    queryKey: ['psychologists'],
    queryFn: getPsychologists,
  });
  const sortedPsychologists = [...psychologists].sort((a, b) => {
    switch (selectedSort) {
      case 'a-z':
        return a.name.localeCompare(b.name);

      case 'z-a':
        return b.name.localeCompare(a.name);

      case 'popular':
        return b.rating - a.rating;

      case 'not-popular':
        return a.rating - b.rating;

      case 'less':
        return a.price_per_hour - b.price_per_hour;

      case 'greater':
        return b.price_per_hour - a.price_per_hour;

      case 'all':
      default:
        return 0;
    }
  });

  const visiblePsychologists = sortedPsychologists.slice(0, visibleCount);
  if (isLoading) return <p>Loading...</p>;
  return (
    <div className={css.containerCards}>
      {visiblePsychologists.map(psychologist => (
        <Card key={psychologist.id} psychologist={psychologist} />
      ))}
      {visibleCount < sortedPsychologists.length && (
        <Button
          type="button"
          className={css.loadMoreBtn}
          onClick={() => setVisibleCount(prev => prev + 3)}
          // disabled={isFetchingNextPage}
        >
          Load More
        </Button>
      )}
    </div>
  );
}
