import { User } from '@/types/user';
import { create } from 'zustand';

interface AuthState {
  user: User | null;
  setUser: (user: User) => void;

  clearUser: () => void;
  isLoading: boolean;
  setIsLoading: (value: boolean) => void;
}

export const useAuthStore = create<AuthState>(set => ({
  user: null,
  setUser: user => set({ user }),
  clearUser: () => set({ user: null }),
  isLoading: true,
  setIsLoading: value => set({ isLoading: value }),
}));
