import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Category } from '../data/prompts';

const SAVED_PROMPTS_KEY = '@h2h:saved_prompts';
const PROMPT_NOTES_KEY = '@h2h:prompt_notes';
const HUMAN_HOURS_KEY = '@h2h:human_hours';
const BATTERY_LEVEL_KEY = '@h2h:battery_level';
const CONNECTIONS_KEY = '@h2h:connections';
const ONBOARDING_KEY = '@h2h:onboarding_complete';

export interface Connection {
  id: string;
  name: string;
  feeling?: string;
  timestamp: number;
}

interface AppState {
  savedPromptIds: Set<string>;
  promptNotes: Record<string, string>;
  activeCategory: Category | null;
  categoryProgress: Record<Category, number>;
  humanHours: number;
  batteryLevel: 'green' | 'amber' | 'blue' | null;
  connections: Connection[];
  hasCompletedOnboarding: boolean;
  isHydrated: boolean;
  
  toggleSaved: (id: string) => void;
  isSaved: (id: string) => boolean;
  setPromptNote: (id: string, note: string) => void;
  getPromptNote: (id: string) => string;
  setActiveCategory: (category: Category) => void;
  setCategoryProgress: (category: Category, index: number) => void;
  setHumanHours: (count: number) => void;
  setBatteryLevel: (level: 'green' | 'amber' | 'blue' | null) => void;
  addConnection: (connection: Omit<Connection, 'id' | 'timestamp'>) => void;
  completeOnboarding: () => void;
  hydrate: () => Promise<void>;
}

export const useAppStore = create<AppState>((set, get) => ({
  savedPromptIds: new Set(),
  promptNotes: {},
  activeCategory: null,
  categoryProgress: {
    'personal-growth': 0,
    icebreakers: 0,
    deep: 0,
    play: 0,
    intimacy: 0,
  },
  humanHours: 0,
  batteryLevel: null,
  connections: [],
  hasCompletedOnboarding: false,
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

  setPromptNote: async (id: string, note: string) => {
    const { promptNotes } = get();
    const newNotes = { ...promptNotes, [id]: note };
    set({ promptNotes: newNotes });
    try {
      await AsyncStorage.setItem(PROMPT_NOTES_KEY, JSON.stringify(newNotes));
    } catch (error) {
      console.error('Failed to save note:', error);
    }
  },

  getPromptNote: (id: string) => {
    return get().promptNotes[id] || '';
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

  setHumanHours: async (count: number) => {
    set({ humanHours: count });
    try {
      await AsyncStorage.setItem(HUMAN_HOURS_KEY, count.toString());
    } catch (error) {
      console.error('Failed to save human hours:', error);
    }
  },

  setBatteryLevel: async (level: 'green' | 'amber' | 'blue' | null) => {
    set({ batteryLevel: level });
    try {
      if (level) {
        await AsyncStorage.setItem(BATTERY_LEVEL_KEY, level);
      }
    } catch (error) {
      console.error('Failed to save battery level:', error);
    }
  },

  addConnection: async (connection: Omit<Connection, 'id' | 'timestamp'>) => {
    const newConnection: Connection = {
      ...connection,
      id: Date.now().toString(),
      timestamp: Date.now(),
    };
    const { connections, humanHours } = get();
    const newConnections = [newConnection, ...connections];
    set({ 
      connections: newConnections,
      humanHours: humanHours + 1,
    });
    try {
      await AsyncStorage.setItem(CONNECTIONS_KEY, JSON.stringify(newConnections));
      await AsyncStorage.setItem(HUMAN_HOURS_KEY, (humanHours + 1).toString());
    } catch (error) {
      console.error('Failed to save connection:', error);
    }
  },

  completeOnboarding: async () => {
    set({ hasCompletedOnboarding: true });
    try {
      await AsyncStorage.setItem(ONBOARDING_KEY, 'true');
    } catch (error) {
      console.error('Failed to save onboarding status:', error);
    }
  },

  hydrate: async () => {
    try {
      const [saved, notes, hours, battery, connections, onboarding] = await Promise.all([
        AsyncStorage.getItem(SAVED_PROMPTS_KEY),
        AsyncStorage.getItem(PROMPT_NOTES_KEY),
        AsyncStorage.getItem(HUMAN_HOURS_KEY),
        AsyncStorage.getItem(BATTERY_LEVEL_KEY),
        AsyncStorage.getItem(CONNECTIONS_KEY),
        AsyncStorage.getItem(ONBOARDING_KEY),
      ]);

      set({
        savedPromptIds: saved ? new Set(JSON.parse(saved)) : new Set(),
        promptNotes: notes ? JSON.parse(notes) : {},
        humanHours: hours ? parseInt(hours, 10) : 0,
        batteryLevel: battery as 'green' | 'amber' | 'blue' | null,
        connections: connections ? JSON.parse(connections) : [],
        hasCompletedOnboarding: onboarding === 'true',
        isHydrated: true,
      });
    } catch (error) {
      console.error('Failed to hydrate store:', error);
      set({ isHydrated: true });
    }
  },
}));
