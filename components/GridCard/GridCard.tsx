'use client';

import { useState } from 'react';
import Button from '../Button/Button';
import Card from '../Card/Card';
import css from './GridCard.module.css';

import { Psychologist } from '@/types/psychologist';

interface GridCardProps {
  psychologists: Psychologist[];
}
export default function GridCard({ psychologists }: GridCardProps) {
  const [visibleCount, setVisibleCount] = useState(3);
  const visiblePsychologists = psychologists.slice(0, visibleCount);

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
        >
          Load More
        </Button>
      )}
    </div>
  );
}
