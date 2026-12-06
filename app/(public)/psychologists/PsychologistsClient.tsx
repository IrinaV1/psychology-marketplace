'use client';

import Filters from '@/components/Filters/Filters';
import GridCard from '@/components/GridCard/GridCard';
import { getPsychologists } from '@/lib/firebase/database';
import { useState } from 'react';
import { useInfiniteQuery } from '@tanstack/react-query';

export default function PsychologistsClient() {
  const [selectedSort, setSelectedSort] = useState('a-z');

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    error,
  } = useInfiniteQuery({
    queryKey: ['psychologists', selectedSort],
    queryFn: ({ pageParam }) => getPsychologists(selectedSort, pageParam),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: lastPage => {
      if (lastPage.length < 3) return undefined;

      return lastPage[lastPage.length - 1].id;
    },
  });
  const psychologists = data?.pages.flatMap(page => page) ?? [];
  if (isLoading) return <p>Loading...</p>;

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
