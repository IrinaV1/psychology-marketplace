'use client';

import css from './Favorites.module.css';
import { useQuery } from '@tanstack/react-query';
import Filters from '@/components/Filters/Filters';
import { useAuthStore } from '@/lib/store/authStore';

import { useRouter } from 'next/navigation';
import Modal from '@/components/Modal/Modal';
import { useState } from 'react';

import { getFavorites, getPsychologists } from '@/lib/firebase/database';
import GridCard from '@/components/GridCard/GridCard';
import Loader from '@/components/Loader/Loader';

export default function FavoritesClient() {
  const [visibleCount, setVisibleCount] = useState(3);
  const [selectedSort, setSelectedSort] = useState('popular');
  const router = useRouter();

  const user = useAuthStore(state => state.user);
  const isAuthLoading = useAuthStore(state => state.isLoading);

  const { data: favoritesIds = [], isLoading: isFavoritesLoading } = useQuery({
    queryKey: ['favorites', user?.localId],
    queryFn: () => getFavorites(user!.localId),
    enabled: !!user,
  });
  const { data: psychologists = [], isLoading: isPsychologistsLoading } =
    useQuery({
      queryKey: ['psychologists', 'all', selectedSort],
      queryFn: () => getPsychologists(selectedSort),
      enabled: !!user,
    });

  const handleCloseModal = () => {
    router.replace('/');
  };
  if (isAuthLoading) {
    return null;
  }

  if (!user) {
    return (
      <>
        <Modal onClose={handleCloseModal}>
          <h2>Authentication required</h2>
          <p>
            Please sign in or create an account to access your favorite
            psychologists.
          </p>
        </Modal>
      </>
    );
  }

  if (isFavoritesLoading || isPsychologistsLoading) {
    return (
      <div className={css.pageLoader}>
        <Loader />
      </div>
    );
  }

  const favorites = psychologists.filter(psychologist =>
    favoritesIds.includes(psychologist.id)
  );

  const visibleFavorites = favorites.slice(0, visibleCount);
  return (
    <main className={css.main}>
      <div className="container">
        <Filters
          selectedSort={selectedSort}
          onSortChange={value => {
            setSelectedSort(value);
            setVisibleCount(3);
          }}
        />
        {favorites.length > 0 ? (
          <GridCard
            psychologists={visibleFavorites}
            onLoadMore={() => setVisibleCount(prev => prev + 3)}
            hasNextPage={visibleCount < favorites.length}
          />
        ) : (
          <p>You haven&apos;t added any psychologists to your favorites yet.</p>
        )}
      </div>
    </main>
  );
}
