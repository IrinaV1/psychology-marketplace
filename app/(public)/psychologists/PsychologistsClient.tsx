'use client';

import Filters from '@/components/Filters/Filters';
import GridCard from '@/components/GridCard/GridCard';
import { getPsychologists } from '@/lib/firebase/database';
import { useState } from 'react';
import { useInfiniteQuery } from '@tanstack/react-query';
import Loader from '@/components/Loader/Loader';
import css from './Psychologists.module.css';

export default function PsychologistsClient() {
  const [selectedSort, setSelectedSort] = useState('a-z');

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } =
    useInfiniteQuery({
      queryKey: ['psychologists', selectedSort],
      queryFn: ({ pageParam }) => getPsychologists(selectedSort, pageParam, 3),
      initialPageParam: undefined as
        | { value: string | number; key: string }
        | undefined,
      getNextPageParam: lastPage => {
        if (lastPage.length < 3) return undefined;

        const lastPsychologist = lastPage[lastPage.length - 1];

        const value =
          selectedSort === 'a-z' || selectedSort === 'z-a'
            ? lastPsychologist.name
            : selectedSort === 'less' || selectedSort === 'greater'
              ? lastPsychologist.price_per_hour
              : selectedSort === 'popular' || selectedSort === 'not-popular'
                ? lastPsychologist.rating
                : lastPsychologist.id;

        return {
          value,
          key: lastPsychologist.id,
        };
      },
    });
  const psychologists = data?.pages.flatMap(page => page) ?? [];

  if (isLoading) {
    return (
      <div className={css.pageLoader}>
        <Loader />
      </div>
    );
  }

  return (
    <>
      <Filters selectedSort={selectedSort} onSortChange={setSelectedSort} />
      <GridCard
        psychologists={psychologists}
        onLoadMore={fetchNextPage}
        hasNextPage={hasNextPage}
        isFetchingNextPage={isFetchingNextPage}
      />
    </>
  );
}
