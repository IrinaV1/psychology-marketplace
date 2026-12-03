import { create } from 'zustand';

interface FavoritesState {
  favorites: string[];
  toggleFavorites: (id: string) => void;
  setFavorites: (favorites: string[]) => void;
}
export const useFavoritesStore = create<FavoritesState>(set => ({
  favorites: [],

  toggleFavorites: id =>
    set(state => ({
      favorites: state.favorites.includes(id)
        ? state.favorites.filter(item => item !== id)
        : [id, ...state.favorites],
    })),

  setFavorites: favorites => set({ favorites }),
}));
