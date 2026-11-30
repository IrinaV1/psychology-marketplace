'use client';

import { useState } from 'react';
import Button from '../Button/Button';
import Card from '../Card/Card';
import css from './GridCard.module.css';

import { getPsychologists } from '@/lib/firebase/database';
import { useQuery } from '@tanstack/react-query';

export default function GridCard() {
  const [visibleCount, setVisibleCount] = useState(3);

  const {
    data: psychologists = [],

    isLoading,
  } = useQuery({
    queryKey: ['psychologists'],
    queryFn: getPsychologists,
  });
  const visiblePsychologists = psychologists.slice(0, visibleCount);
  if (isLoading) return <p>Loading...</p>;
  return (
    <div className={css.containerCards}>
      {visiblePsychologists.map(psychologist => (
        <Card key={psychologist.id} psychologist={psychologist} />
      ))}
      {visibleCount < psychologists.length && (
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
