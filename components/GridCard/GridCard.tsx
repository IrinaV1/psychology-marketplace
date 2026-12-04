'use client';

import { useState } from 'react';
import Button from '../Button/Button';
import Card from '../Card/Card';
import css from './GridCard.module.css';

import { Psychologist } from '@/types/psychologist';

interface GridCardProps {
  // selectedSort: string;
  psychologists: Psychologist[];
}
export default function GridCard({ psychologists }: GridCardProps) {
  const [visibleCount, setVisibleCount] = useState(3);
  const visiblePsychologists = psychologists.slice(0, visibleCount);

  // const sortedPsychologists = [...psychologists].sort((a, b) => {
  //   switch (selectedSort) {
  //     case 'a-z':
  //       return a.name.localeCompare(b.name);

  //     case 'z-a':
  //       return b.name.localeCompare(a.name);

  //     case 'popular':
  //       return b.rating - a.rating;

  //     case 'not-popular':
  //       return a.rating - b.rating;

  //     case 'less':
  //       return a.price_per_hour - b.price_per_hour;

  //     case 'greater':
  //       return b.price_per_hour - a.price_per_hour;

  //     case 'all':
  //     default:
  //       return 0;
  //   }
  // });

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
