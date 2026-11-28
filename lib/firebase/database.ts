import { Psychologist } from '@/types/psychologist';
import { db } from './firebase';
import {
  ref,
  get,
  orderByKey,
  limitToFirst,
  query,
  startAfter,
} from 'firebase/database';

interface PaginatedPsychologists {
  items: Psychologist[];
  nextCursor: string | null;
}

export async function getPsychologists(
  pageSize: number = 3,
  pageParam: string | null = null
): Promise<PaginatedPsychologists> {
  const dbRef = ref(db, 'psychologists');

  let q = query(dbRef, orderByKey(), limitToFirst(pageSize));

  if (pageParam) {
    q = query(
      dbRef,
      orderByKey(),
      startAfter(pageParam),
      limitToFirst(pageSize)
    );
  }
  const snapshot = await get(q);
  const items: Psychologist[] = [];

  if (snapshot.exists()) {
    snapshot.forEach(child => {
      items.push({
        id: child.key!,
        ...(child.val() as Omit<Psychologist, 'id'>),
      });
    });
  }
  const nextCursor =
    items.length === pageSize ? items[items.length - 1].id : null;

  return { items, nextCursor };
}
