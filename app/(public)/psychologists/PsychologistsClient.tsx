'use client';

import Filters from '@/components/Filters/Filters';
import GridCard from '@/components/GridCard/GridCard';
import { useState } from 'react';

export default function PsychologistsClient() {
  const [selectedSort, setSelectedSort] = useState('a-z');
  return (
    <>
      <Filters selectedSort={selectedSort} onSortChange={setSelectedSort} />
      <GridCard selectedSort={selectedSort} />
    </>
  );
}
