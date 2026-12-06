'use client';

import Filters from '@/components/Filters/Filters';
import GridCard from '@/components/GridCard/GridCard';
import { getPsychologists } from '@/lib/firebase/database';
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';

export default function PsychologistsClient() {
  const [selectedSort, setSelectedSort] = useState('a-z');
  const {
    data: psychologists = [],

    isLoading,
  } = useQuery({
    queryKey: ['psychologists'],
    queryFn: getPsychologists,
  });
  if (isLoading) return <p>Loading...</p>;

  return (
    <>
      <Filters selectedSort={selectedSort} onSortChange={setSelectedSort} />
      <GridCard psychologists={psychologists} />
    </>
  );
}
