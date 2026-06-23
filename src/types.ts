export interface MoonlighterItem {
  id: string;
  name_es: string;
  name_en: string;
  category: string;
  low_price: number;
  perfect_price: number;
  high_price: number;
  mirror_price: string;
}

export type CategoryKey = 
  | 'Cultura Mercader'
  | 'Mazmorra Golem'
  | 'Mazmorra Forestal'
  | 'Mazmorra Desértica'
  | 'Mazmorra Tecnológica'
  | 'Mazmorra Interdimensional'
  | 'Cultura TCI (DLC)';

export interface CategoryInfo {
  key: CategoryKey;
  label: string;
  icon: string;
  color: string;
}

export interface AppState {
  searchQuery: string;
  activeCategory: CategoryKey | 'All' | 'Favorites';
  favorites: string[];
  newGamePlus: boolean;
  themeMode: 'dark' | 'light';
  viewMode: 'grid' | 'compact'; // compact = "Modo Mercader"
  priceFilter: 'all' | 'low' | 'medium' | 'high'; // UX filters: low (< 500), medium (500 - 5000), high (> 5000)
  sortBy: 'name' | 'price' | 'category';
  sortOrder: 'asc' | 'desc';
  calculatorItemId: string;
  calculatorQuantity: number;
  comparatorItemId: string;
  
  // Actions
  setSearchQuery: (query: string) => void;
  setActiveCategory: (category: CategoryKey | 'All' | 'Favorites') => void;
  toggleFavorite: (id: string) => void;
  toggleNewGamePlus: () => void;
  toggleThemeMode: () => void;
  setViewMode: (mode: 'grid' | 'compact') => void;
  setPriceFilter: (filter: 'all' | 'low' | 'medium' | 'high') => void;
  setSortBy: (sortBy: 'name' | 'price' | 'category') => void;
  toggleSortOrder: () => void;
  setCalculatorItemId: (id: string) => void;
  setCalculatorQuantity: (qty: number) => void;
  setComparatorItemId: (id: string) => void;
}
