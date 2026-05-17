import { create } from 'zustand';
import { AIMessage, SearchResult, ProviderType } from './types';

interface JarvisStore {
  messages: AIMessage[];
  addMessage: (message: AIMessage) => void;
  clearMessages: () => void;

  isListening: boolean;
  isSpeaking: boolean;
  setListening: (listening: boolean) => void;
  setSpeaking: (speaking: boolean) => void;

  searchResults: SearchResult[];
  isSearching: boolean;
  setSearchResults: (results: SearchResult[]) => void;
  setSearching: (searching: boolean) => void;

  currentProvider: ProviderType;
  setProvider: (provider: ProviderType) => void;

  isLoading: boolean;
  setLoading: (loading: boolean) => void;
}

export const useJarvisStore = create<JarvisStore>((set) => ({
  messages: [],
  addMessage: (message) =>
    set((state) => ({
      messages: [...state.messages, message],
    })),
  clearMessages: () => set({ messages: [] }),

  isListening: false,
  isSpeaking: false,
  setListening: (listening) => set({ isListening: listening }),
  setSpeaking: (speaking) => set({ isSpeaking: speaking }),

  searchResults: [],
  isSearching: false,
  setSearchResults: (results) => set({ searchResults: results }),
  setSearching: (searching) => set({ isSearching: searching }),

  currentProvider: 'groq' as ProviderType,
  setProvider: (provider) => set({ currentProvider: provider }),

  isLoading: false,
  setLoading: (loading) => set({ isLoading: loading }),
}));
