import { create } from 'zustand';
import { AppState, CategoryKey } from './types';

export const useAppStore = create<AppState>((set) => {
  // Safe initializers reading from localStorage
  const getInitialFavorites = (): string[] => {
    try {
      const saved = localStorage.getItem('moonlighter_favs');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  };

  const getInitialTheme = (): 'dark' | 'light' => {
    try {
      const saved = localStorage.getItem('moonlighter_theme') as 'dark' | 'light';
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  };

  const getInitialViewMode = (): 'grid' | 'compact' => {
    try {
      const saved = localStorage.getItem('moonlighter_view') as 'grid' | 'compact';
      return saved === 'compact' ? 'compact' : 'grid';
    } catch {
      return 'grid';
    }
  };

  return {
    searchQuery: '',
    activeCategory: 'All',
    favorites: getInitialFavorites(),
    newGamePlus: false,
    themeMode: getInitialTheme(),
    viewMode: getInitialViewMode(),
    priceFilter: 'all',
    sortBy: 'name',
    sortOrder: 'asc',
    calculatorItemId: 'mer_01', // rich jelly defaults
    calculatorQuantity: 5,
    comparatorItemId: 'mer_05', // power crystal defaults

    setSearchQuery: (query) => set({ searchQuery: query }),
    
    setActiveCategory: (category) => set({ activeCategory: category }),
    
    toggleFavorite: (id) => set((state) => {
      const isFav = state.favorites.includes(id);
      const newFavs = isFav 
        ? state.favorites.filter((fId) => fId !== id)
        : [...state.favorites, id];
      
      try {
        localStorage.setItem('moonlighter_favs', JSON.stringify(newFavs));
      } catch (e) {
        console.error('Failed to save favorites to localStorage', e);
      }
      
      return { favorites: newFavs };
    }),

    toggleNewGamePlus: () => set((state) => ({ newGamePlus: !state.newGamePlus })),

    toggleThemeMode: () => set((state) => {
      const nextTheme = state.themeMode === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem('moonlighter_theme', nextTheme);
      } catch (e) {
        console.error(e);
      }
      return { themeMode: nextTheme };
    }),

    setViewMode: (mode) => set(() => {
      try {
        localStorage.setItem('moonlighter_view', mode);
      } catch (e) {
        console.error(e);
      }
      return { viewMode: mode };
    }),

    setPriceFilter: (filter) => set({ priceFilter: filter }),

    setSortBy: (sortBy) => set({ sortBy }),

    toggleSortOrder: () => set((state) => ({ 
      sortOrder: state.sortOrder === 'asc' ? 'desc' : 'asc' 
    })),

    setCalculatorItemId: (id) => set({ calculatorItemId: id }),

    setCalculatorQuantity: (qty) => set({ calculatorQuantity: isNaN(qty) || qty < 1 ? 1 : qty }),

    setComparatorItemId: (id) => set({ comparatorItemId: id }),
  };
});
