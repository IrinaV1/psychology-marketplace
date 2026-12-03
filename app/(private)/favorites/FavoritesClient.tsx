'use client';

import css from './Favorites.module.css';
import { useQuery } from '@tanstack/react-query';
import Filters from '@/components/Filters/Filters';
import Card from '@/components/Card/Card';
import Button from '@/components/Button/Button';
import { useAuthStore } from '@/lib/store/authStore';

import { useRouter } from 'next/navigation';
import Modal from '@/components/Modal/Modal';

import { useState } from 'react';

import { getFavorites, getPsychologists } from '@/lib/firebase/database';

export default function FavoritesClient() {
  const [selectedSort, setSelectedSort] = useState('popular');
  const router = useRouter();

  const user = useAuthStore(state => state.user);
  const isAuthLoading = useAuthStore(state => state.isLoading);
  // const favoritesIds = useFavoritesStore(state => state.favorites);
  // const setFavorites = useFavoritesStore(state => state.setFavorites);

  const { data: favoritesIds = [], isLoading: isFavoritesLoading } = useQuery({
    queryKey: ['favorites', user?.localId],
    queryFn: () => getFavorites(user!.localId),
    enabled: !!user,
  });
  const { data: psychologists = [], isLoading: isPsychologistsLoading } =
    useQuery({
      queryKey: ['psychologists'],
      queryFn: getPsychologists,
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
    return <p>Loading...</p>;
  }

  const favorites = psychologists
    .filter(psychologist => favoritesIds.includes(psychologist.id))
    .sort((a, b) => {
      switch (selectedSort) {
        case 'a-z':
          return a.name.localeCompare(b.name);
        case 'z-a':
          return b.name.localeCompare(a.name);
        case 'less-10':
          return a.price_per_hour - b.price_per_hour;
        case 'greater-10':
          return b.price_per_hour - a.price_per_hour;
        case 'not-popular':
          return a.rating - b.rating;
        case 'popular':
        default:
          return b.rating - a.rating;
      }
    });

  return (
    <main className={css.main}>
      <div className="container">
        <Filters selectedSort={selectedSort} onSortChange={setSelectedSort} />
        {favorites.length === 0 ? (
          <p>You haven&apos;t added any psychologists to your favorites yet.</p>
        ) : (
          favorites.map(psychologist => (
            <Card key={psychologist.id} psychologist={psychologist} />
          ))
        )}
        {favorites.length > 0 && (
          <Button className={css.loadMoreBtn}>Load more</Button>
        )}
      </div>
    </main>
  );
}
