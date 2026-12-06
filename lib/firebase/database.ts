import { Psychologist } from '@/types/psychologist';
import { db } from './firebase';
import {
  ref,
  get,
  query,
  orderByKey,
  orderByChild,
  limitToFirst,
  startAfter,
  set,
  remove,
  limitToLast,
} from 'firebase/database';

export async function getPsychologists(
  sort = 'a-z',
  lastKey?: string
): Promise<Psychologist[]> {
  const dbRef = ref(db, 'psychologists');
  let dbQuery;

  switch (sort) {
    case 'a-z':
      dbQuery = query(
        dbRef,
        orderByChild('name'),
        ...(lastKey ? [startAfter(lastKey)] : []),
        limitToFirst(3)
      );
      break;

    case 'z-a':
      dbQuery = query(dbRef, orderByChild('name'), limitToLast(3));
      break;

    case 'less':
      dbQuery = query(dbRef, orderByChild('price_per_hour'), limitToFirst(3));
      break;

    case 'greater':
      dbQuery = query(dbRef, orderByChild('price_per_hour'), limitToLast(3));
      break;

    case 'popular':
      dbQuery = query(dbRef, orderByChild('rating'), limitToLast(3));
      break;

    case 'not-popular':
      dbQuery = query(dbRef, orderByChild('rating'), limitToFirst(3));
      break;

    default:
      dbQuery = query(dbRef, orderByKey(), limitToFirst(3));
  }
  const snapshot = await get(dbQuery);
  const items: Psychologist[] = [];

  if (snapshot.exists()) {
    snapshot.forEach(child => {
      const psychologist = child.val() as Psychologist;

      items.push({
        ...psychologist,
        id: child.key!,
      });
    });
  }
  if (sort === 'z-a' || sort === 'greater' || sort === 'popular') {
    items.reverse();
  }
  return items;
}

export async function getAllPsychologists(): Promise<Psychologist[]> {
  const dbRef = ref(db, 'psychologists');
  const snapshot = await get(dbRef);

  const items: Psychologist[] = [];

  if (snapshot.exists()) {
    snapshot.forEach(child => {
      const psychologist = child.val() as Psychologist;

      items.push({
        ...psychologist,
        id: child.key!,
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
