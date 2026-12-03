import { Psychologist } from '@/types/psychologist';
import { db } from './firebase';
import { ref, get, set, remove } from 'firebase/database';

export async function getPsychologists(): Promise<Psychologist[]> {
  const dbRef = ref(db, 'psychologists');

  const snapshot = await get(dbRef);
  const items: Psychologist[] = [];

  if (snapshot.exists()) {
    snapshot.forEach(child => {
      items.push({
        id: child.key!,
        ...(child.val() as Omit<Psychologist, 'id'>),
      });
    });
  }

  return items;
}

export async function getFavorites(uid: string): Promise<string[]> {
  const favoritesRef = ref(db, `favorites/${uid}`);
  const snapshot = await get(favoritesRef);

  if (!snapshot.exists()) {
    return [];
  }
  return Object.keys(snapshot.val());
}

export async function addFavorite(uid: string, id: string) {
  const favoriteRef = ref(db, `favorites/${uid}/${id}`);
  await set(favoriteRef, true);
}

export async function removeFavorite(uid: string, id: string) {
  const favoriteRef = ref(db, `favorites/${uid}/${id}`);
  await remove(favoriteRef);
}
