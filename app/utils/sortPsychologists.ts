import { Psychologist } from '@/types/psychologist';

export function sortPsychologists(
  psychologists: Psychologist[],
  selectedSort: string
): Psychologist[] {
  return [...psychologists].sort((a, b) => {
    switch (selectedSort) {
      case 'a-z':
        return a.name.localeCompare(b.name);

      case 'z-a':
        return b.name.localeCompare(a.name);

      case 'less':
        return a.price_per_hour - b.price_per_hour;

      case 'greater':
        return b.price_per_hour - a.price_per_hour;

      case 'not-popular':
        return a.rating - b.rating;

      case 'popular':
        return b.rating - a.rating;

      case 'all':
      default:
        return 0;
    }
  });
}
