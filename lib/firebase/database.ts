import { Appointment, Psychologist } from '@/types/psychologist';
import { db } from './firebase';
import {
  ref,
  get,
  query,
  orderByKey,
  orderByChild,
  limitToFirst,
  limitToLast,
  startAfter,
  endBefore,
  set,
  remove,
  push,
} from 'firebase/database';

type SortCursor = {
  value: string | number;
  key: string;
};

export async function getPsychologists(
  sort = 'all',
  cursor?: SortCursor,
  limit?: number
): Promise<Psychologist[]> {
  const dbRef = ref(db, 'psychologists');

  const isDescending = ['z-a', 'greater', 'popular'].includes(sort);

  const isByKey = sort === 'all';

  const sortField =
    sort === 'a-z' || sort === 'z-a'
      ? 'name'
      : sort === 'less' || sort === 'greater'
        ? 'price_per_hour'
        : 'rating';
  let dbQuery;
  if (limit === undefined) {
    dbQuery = query(dbRef, isByKey ? orderByKey() : orderByChild(sortField));
  } else if (isByKey) {
    dbQuery = cursor
      ? query(
          dbRef,
          orderByKey(),
          startAfter(cursor.value),
          limitToFirst(limit)
        )
      : query(dbRef, orderByKey(), limitToFirst(limit));
  } else if (isDescending) {
    dbQuery = cursor
      ? query(
          dbRef,
          orderByChild(sortField),
          endBefore(cursor.value, cursor.key),
          limitToLast(limit)
        )
      : query(dbRef, orderByChild(sortField), limitToLast(limit));
  } else {
    dbQuery = cursor
      ? query(
          dbRef,
          orderByChild(sortField),
          startAfter(cursor.value, cursor.key),
          limitToFirst(limit)
        )
      : query(dbRef, orderByChild(sortField), limitToFirst(limit));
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

  if (isDescending) {
    items.reverse();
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

export async function addAppointment(data: Appointment) {
  const appointmentsRef = ref(db, 'appointments');
  const newAppointmentRef = push(appointmentsRef);

  await set(newAppointmentRef, data);

  return newAppointmentRef.key;
}
