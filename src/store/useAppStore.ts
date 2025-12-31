import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Category } from '../data/prompts';

const SAVED_PROMPTS_KEY = '@h2h:saved_prompts';

interface AppState {
  savedPromptIds: Set<string>;
  activeCategory: Category | null;
  categoryProgress: Record<Category, number>;
  isHydrated: boolean;
  toggleSaved: (id: string) => void;
  isSaved: (id: string) => boolean;
  setActiveCategory: (category: Category) => void;
  setCategoryProgress: (category: Category, index: number) => void;
  hydrate: () => Promise<void>;
}

export const useAppStore = create<AppState>((set, get) => ({
  savedPromptIds: new Set(),
  activeCategory: null,
  categoryProgress: {
    'personal-growth': 0,
    icebreakers: 0,
    deep: 0,
    play: 0,
    intimacy: 0,
  },
  isHydrated: false,

  toggleSaved: async (id: string) => {
    const { savedPromptIds } = get();
    const newSet = new Set(savedPromptIds);
    if (newSet.has(id)) {
      newSet.delete(id);
    } else {
      newSet.add(id);
    }
    set({ savedPromptIds: newSet });
    try {
      await AsyncStorage.setItem(SAVED_PROMPTS_KEY, JSON.stringify([...newSet]));
    } catch (error) {
      console.error('Failed to save prompts:', error);
    }
  },

  isSaved: (id: string) => {
    return get().savedPromptIds.has(id);
  },

  setActiveCategory: (category: Category) => {
    set({ activeCategory: category });
  },

  setCategoryProgress: (category: Category, index: number) => {
    set(state => ({
      categoryProgress: {
        ...state.categoryProgress,
        [category]: index,
      },
    }));
  },

  hydrate: async () => {
    try {
      const saved = await AsyncStorage.getItem(SAVED_PROMPTS_KEY);
      if (saved) {
        const ids = JSON.parse(saved) as string[];
        set({ savedPromptIds: new Set(ids), isHydrated: true });
      } else {
        set({ isHydrated: true });
      }
    } catch (error) {
      console.error('Failed to hydrate store:', error);
      set({ isHydrated: true });
    }
  },
}));
