import { Psychologist } from '@/types/psychologist';
import { db } from './firebase';
import { ref, get } from 'firebase/database';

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
