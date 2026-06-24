import React, { useMemo, useState, useEffect } from 'react';
import { useAppStore } from './store';
import { MOONLIGHTER_ITEMS, CATEGORIES } from './data';
import { ItemCard } from './components/ItemCard';
import { PriceComparator } from './components/PriceComparator';
import { InventoryCalculator } from './components/InventoryCalculator';
import { StatsPage } from './components/StatsPage';
import { MerchantTips } from './components/MerchantTips';
import { 
  Search, 
  Sparkles, 
  Menu, 
  BookOpen, 
  TrendingUp, 
  Calculator, 
  BarChart3, 
  Layers, 
  Grid, 
  List, 
  Star, 
  Award, 
  Moon, 
  Sun, 
  ArrowUpDown, 
  Filter,
  CheckCircle,
  HelpCircle,
  Coins,
  Maximize,
  Minimize
} from 'lucide-react';

export default function App() {
  const {
    searchQuery,
    setSearchQuery,
    activeCategory,
    setActiveCategory,
    favorites,
    newGamePlus,
    toggleNewGamePlus,
    themeMode,
    toggleThemeMode,
    viewMode,
    setViewMode,
    priceFilter,
    setPriceFilter,
    sortBy,
    setSortBy,
    sortOrder,
    toggleSortOrder
  } = useAppStore();

  const [activeTab, setActiveTab] = useState<'catalog' | 'tools' | 'stats' | 'tips'>('catalog');
  const [isImmersive, setIsImmersive] = useState(false);

  // Sync fullscreen state if exited via Escape key
  useEffect(() => {
    const handleFullscreenChange = () => {
      const isCurrentlyFullscreen = !!document.fullscreenElement;
      setIsImmersive(isCurrentlyFullscreen);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  const toggleImmersive = () => {
    if (!isImmersive) {
      setIsImmersive(true);
      try {
        if (document.documentElement.requestFullscreen) {
          document.documentElement.requestFullscreen();
        }
      } catch (err) {
        console.warn("Fullscreen request not allowed or supported in this context:", err);
      }
    } else {
      setIsImmersive(false);
      try {
        if (document.fullscreenElement && document.exitFullscreen) {
          document.exitFullscreen();
        }
      } catch (err) {
        console.warn("Fullscreen exit error:", err);
      }
    }
  };

  // Handle setting/removing "dark" and "light" classes on document root
  useEffect(() => {
    const root = window.document.documentElement;
    if (themeMode === 'light') {
      root.classList.remove('dark');
      root.classList.add('light');
      root.style.backgroundColor = '#faf8f4'; // Medieval warm parchment background
    } else {
      root.classList.remove('light');
      root.classList.add('dark');
      root.style.backgroundColor = '#0f1115'; // Charcoal deep background
    }
  }, [themeMode]);

  // Filter and Sort Items
  const filteredAndSortedItems = useMemo(() => {
    let list = [...MOONLIGHTER_ITEMS];

    // Filter by category
    if (activeCategory === 'Favorites') {
      list = list.filter(item => favorites.includes(item.id));
    } else if (activeCategory !== 'All') {
      list = list.filter(item => item.category === activeCategory);
    }

    // Filter by search query (name in Spanish, English, or category name)
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter((item) => 
        item.name_es.toLowerCase().includes(q) ||
        item.name_en.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    }

    // Filter by price tier
    if (priceFilter !== 'all') {
      list = list.filter((item) => {
        const p = item.perfect_price * (newGamePlus ? 10 : 1);
        if (priceFilter === 'low') return p < 500;
        if (priceFilter === 'medium') return p >= 500 && p <= 5000;
        if (priceFilter === 'high') return p > 5000;
        return true;
      });
    }

    // Sort items
    list.sort((a, b) => {
      let comparison = 0;
      if (sortBy === 'name') {
        comparison = a.name_es.localeCompare(b.name_es);
      } else if (sortBy === 'price') {
        comparison = a.perfect_price - b.perfect_price;
      } else if (sortBy === 'category') {
        comparison = a.category.localeCompare(b.category);
      }

      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return list;
  }, [activeCategory, searchQuery, priceFilter, sortBy, sortOrder, favorites, newGamePlus]);

  // Reset category filter
  const resetFilters = () => {
    setSearchQuery('');
    setActiveCategory('All');
    setPriceFilter('all');
    setSortBy('name');
  };

  return (
    <div className="min-h-screen bg-bg-deep text-text font-sans">
      
      {/* Decorative medieval framing */}
      <div className="pointer-events-none fixed inset-x-0 top-0 h-1 z-50 bg-accent" />

      {/* Main Header */}
      {!isImmersive && (
        <header className="border-b sticky top-0 z-40 bg-bg-panel/95 border-border-primary backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 py-3 sm:py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            
            {/* Logo & Subtitle */}
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded bg-bg-card border ${
                newGamePlus ? 'border-accent shadow-[0_0_10px_rgba(197,160,89,0.3)]' : 'border-border-primary'
              } flex items-center justify-center text-2xl select-none`}>
                🏪
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="font-serif font-extrabold text-xl sm:text-2xl tracking-tight text-cream flex items-center gap-1.5 text-gold-glow">
                    Moonlighter Price Guide
                  </h1>
                  {newGamePlus && (
                    <span className="animate-pulse bg-accent text-bg-panel text-[10px] sm:text-xs font-extrabold px-1.5 py-0.5 rounded uppercase leading-none">
                      NG+ x10
                    </span>
                  )}
                </div>
                <p className="font-sans text-[11px] sm:text-xs text-muted">
                  Consulta instantánea de precios perfectos para mercaderes aventureros
                </p>
              </div>
            </div>

            {/* Quick Config Toggles */}
            <div className="flex items-center gap-2 flex-wrap justify-end">
              
              {/* New Game Plus Mode */}
              <button
                onClick={toggleNewGamePlus}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-extrabold border transition-all cursor-pointer ${
                  newGamePlus 
                    ? 'bg-accent text-bg-panel border-accent shadow-[0_0_15px_rgba(197,160,89,0.3)] hover:opacity-90'
                    : 'bg-bg-card border-border-primary hover:border-accent/40 text-muted hover:text-text'
                }`}
                title="Alternar modo de Juego Avanzado (Multiplicador de Precios x10)"
                id="ng-plus-header-toggle"
              >
                <Award className={`w-4.5 h-4.5 ${newGamePlus ? 'fill-current' : ''}`} />
                <span>New Game+</span>
              </button>

              {/* View Mode (Grid vs Compact "Modo Mercader") */}
              <button
                onClick={() => setViewMode(viewMode === 'grid' ? 'compact' : 'grid')}
                className="p-1.5 rounded bg-bg-card border border-border-primary hover:border-accent/40 text-text transition-all cursor-pointer"
                title={viewMode === 'grid' ? 'Activar Modo Mercader (Vista Compacta)' : 'Activar Vista de Rejilla (Completa)'}
                id="view-mode-toggle"
              >
                {viewMode === 'grid' ? (
                  <div className="flex items-center gap-1 px-1 text-xs font-bold uppercase tracking-wider">
                    <List className="w-4 h-4" />
                    <span className="text-[10px]">Modo Mercader</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-1 px-1 text-xs font-bold uppercase tracking-wider">
                    <Grid className="w-4 h-4" />
                    <span className="text-[10px]">Detalle</span>
                  </div>
                )}
              </button>

              {/* Light / Dark Mode switch (aesthetic parchment decoration) */}
              <button
                onClick={toggleThemeMode}
                className="p-2 rounded bg-bg-card border border-border-primary hover:border-accent/40 text-accent transition-all cursor-pointer"
                title="Cambiar tema visual"
                id="theme-toggle"
              >
                {themeMode === 'dark' ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
              </button>

              {/* Immersive / Fullscreen Mode Toggle */}
              <button
                onClick={toggleImmersive}
                className="p-2 rounded bg-bg-card border border-border-primary hover:border-accent/40 text-accent transition-all cursor-pointer flex items-center gap-1.5"
                title="Modo Pantalla Completa (Inmersivo)"
                id="immersive-toggle"
              >
                <Maximize className="w-4.5 h-4.5" />
                <span className="hidden md:inline text-xs font-bold">Pantalla Completa</span>
              </button>

            </div>

          </div>
        </header>
      )}

      {/* Main Container */}
      <main className={isImmersive ? "w-full max-w-none px-2 sm:px-4 py-3" : "max-w-7xl mx-auto px-4 py-5 sm:py-7"}>
        
        {/* Navigation Tabs (Libro de Mercader antiguo bookmarks) */}
        {!isImmersive && (
          <div className="flex overflow-x-auto scrollbar-none justify-start sm:justify-start items-center border-b border-border-primary mb-6 gap-1 sm:gap-2 -mx-4 px-4 sm:mx-0 sm:px-0">
            <button
              onClick={() => setActiveTab('catalog')}
              className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-extrabold uppercase tracking-wide border-t-2 border-x transition-all rounded-t-lg -mb-[1px] cursor-pointer shrink-0 ${
                activeTab === 'catalog'
                  ? 'bg-bg-panel border-border-primary text-cream border-t-accent border-x-border-primary font-extrabold'
                  : 'bg-bg-deep/50 hover:bg-bg-panel text-muted hover:text-text border-transparent'
              }`}
              id="tab-catalog"
            >
              <Search className="w-4 h-4" />
              <span><span className="hidden sm:inline">Inventario / </span>Buscador</span>
            </button>

            <button
              onClick={() => setActiveTab('tools')}
              className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-extrabold uppercase tracking-wide border-t-2 border-x transition-all rounded-t-lg -mb-[1px] cursor-pointer shrink-0 ${
                activeTab === 'tools'
                  ? 'bg-bg-panel border-border-primary text-cream border-t-accent border-x-border-primary font-extrabold'
                  : 'bg-bg-deep/50 hover:bg-bg-panel text-muted hover:text-text border-transparent'
              }`}
              id="tab-tools"
            >
              <Calculator className="w-4 h-4" />
              <span><span className="hidden sm:inline">Comparador / </span>Calculadora</span>
            </button>

            <button
              onClick={() => setActiveTab('stats')}
              className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-extrabold uppercase tracking-wide border-t-2 border-x transition-all rounded-t-lg -mb-[1px] cursor-pointer shrink-0 ${
                activeTab === 'stats'
                  ? 'bg-bg-panel border-border-primary text-cream border-t-accent border-x-border-primary font-extrabold'
                  : 'bg-bg-deep/50 hover:bg-bg-panel text-muted hover:text-text border-transparent'
              }`}
              id="tab-stats"
            >
              <BarChart3 className="w-4 h-4" />
              <span>Estadísticas</span>
            </button>

            <button
              onClick={() => setActiveTab('tips')}
              className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-extrabold uppercase tracking-wide border-t-2 border-x transition-all rounded-t-lg -mb-[1px] cursor-pointer shrink-0 ${
                activeTab === 'tips'
                  ? 'bg-bg-panel border-border-primary text-cream border-t-accent border-x-border-primary font-extrabold'
                  : 'bg-bg-deep/50 hover:bg-bg-panel text-muted hover:text-text border-transparent'
              }`}
              id="tab-tips"
            >
              <BookOpen className="w-4 h-4" />
              <span><span className="hidden sm:inline">Consejos del Mercader</span><span className="sm:hidden">Consejos</span></span>
            </button>
          </div>
        )}

        {/* Dynamic Screens */}
        <div className="space-y-6">

          {/* Tab 1: Catalog view */}
          {activeTab === 'catalog' && (
            <div className="space-y-6">
              
              {/* Search & filters panel wrapper */}
              <div className="p-4 rounded-xl border bg-bg-panel border-border-primary">
                
                {/* Search upper area */}
                <div className="relative mb-4">
                  <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-muted w-5 h-5" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar por Nombre en Español, Inglés o Golem, Gelatina, Crystal, Rich..."
                    className="w-full font-sans pl-11 pr-4 py-3 text-sm rounded-lg border transition-colors outline-none bg-bg-card border-border-secondary text-text focus:border-accent"
                    id="global-search-input"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3.5 top-1/2 transform -translate-y-1/2 text-xs text-muted hover:text-accent bg-bg-deep/50 px-2 py-0.5 rounded cursor-pointer border border-border-secondary"
                      id="clear-search-btn"
                    >
                      Limpiar
                    </button>
                  )}
                </div>

                {/* Categories Scrollable Container/List */}
                <div className="mb-4">
                  <span className="block text-[11px] uppercase tracking-wider text-muted mb-2 font-bold font-sans">
                    Filtrar por Categoría / Mazmorra
                  </span>

                  <div className="flex overflow-x-auto scrollbar-none gap-1.5 pb-2 -mx-4 px-4 md:mx-0 md:px-0 md:flex-wrap md:pb-0">
                    {/* All categories */}
                    <button
                      onClick={() => setActiveCategory('All')}
                      className={`px-3 py-2 text-xs font-bold rounded-lg border transition-all cursor-pointer shrink-0 ${
                        activeCategory === 'All'
                          ? 'bg-accent text-bg-panel border-accent font-extrabold'
                          : 'bg-bg-card border-border-primary text-muted hover:text-text hover:bg-bg-active'
                      }`}
                      id="cat-button-all"
                    >
                      🎪 Todo el Inventario
                    </button>

                    {/* Favorites */}
                    <button
                      onClick={() => setActiveCategory('Favorites')}
                      className={`px-3 py-2 text-xs font-bold rounded-lg border transition-all flex items-center gap-1.5 cursor-pointer shrink-0 ${
                        activeCategory === 'Favorites'
                          ? 'bg-accent text-bg-panel border-accent font-extrabold'
                          : 'bg-bg-card border-border-primary text-muted hover:text-accent hover:bg-bg-active'
                      }`}
                      id="cat-button-favorites"
                    >
                      <Star className={`w-3.5 h-3.5 fill-current ${activeCategory === 'Favorites' ? 'text-bg-panel' : 'text-accent'}`} />
                      <span>Mis Favoritos ({favorites.length})</span>
                    </button>

                    {/* Rest of categories list */}
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat.key}
                        onClick={() => setActiveCategory(cat.key)}
                        className={`px-3 py-2 text-xs font-bold rounded-lg border transition-all flex items-center gap-1.5 cursor-pointer shrink-0 ${
                          activeCategory === cat.key
                            ? 'bg-accent/10 text-accent border-accent/40 font-extrabold shadow-sm'
                            : 'bg-bg-card border-border-primary text-muted hover:text-text hover:bg-bg-active'
                        }`}
                        id={`cat-button-${cat.key}`}
                      >
                        <span className="text-sm select-none">{cat.icon}</span>
                        <span>{cat.label === 'DLC Between Dimensions' ? 'Between Dimensions' : cat.label}</span>
                      </button>
                    ))}
                  </div>
                </div>



              </div>

              {/* Status Header */}
              <div className="flex items-center justify-between text-xs text-muted">
                <span>
                  Mostrando <strong className="text-text font-bold">{filteredAndSortedItems.length}</strong> objetos encontrados.
                </span>
                {(searchQuery || activeCategory !== 'All' || priceFilter !== 'all') && (
                  <button
                    onClick={resetFilters}
                    className="text-accent hover:underline cursor-pointer font-bold"
                    id="reset-all-filters-btn"
                  >
                    Restablecer Filtros
                  </button>
                )}
              </div>

              {/* Item Grid - Layout is mobile first: 1 col, tablet: 2 col, PC: 4 col as requested! */}
              {filteredAndSortedItems.length > 0 ? (
                <div className={`grid gap-4 ${
                  viewMode === 'compact'
                    ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
                    : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
                }`}>
                  {filteredAndSortedItems.map((item) => (
                    <ItemCard key={item.id} item={item} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-bg-panel border border-border-primary rounded-xl p-8">
                  <HelpCircle className="w-12 h-12 text-muted mx-auto mb-3" />
                  <p className="font-serif font-bold text-text">No se encontraron artículos</p>
                  <p className="text-xs text-muted mt-1">Prueba a buscar con otra combinación de palabras o restabla los filtros.</p>
                  <button
                    onClick={resetFilters}
                    className="mt-4 px-4 py-2 bg-bg-active hover:bg-bg-card text-text text-xs font-semibold rounded border border-border-secondary hover:border-accent transition-colors cursor-pointer"
                    id="not-found-reset-btn"
                  >
                    Mostrar todos los objetos
                  </button>
                </div>
              )}

            </div>
          )}

          {/* Tab 2: Tools view (Price Comparator & Inventory Calculator) */}
          {activeTab === 'tools' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <PriceComparator />
              <InventoryCalculator />
            </div>
          )}

          {/* Tab 3: Stats view */}
          {activeTab === 'stats' && (
            <StatsPage />
          )}

          {/* Tab 4: Merchant Tips view */}
          {activeTab === 'tips' && (
            <MerchantTips />
          )}

        </div>

      </main>

      {/* Footer credits and details */}
      {!isImmersive && (
        <footer className="mt-16 border-t py-8 text-center text-xs text-muted bg-bg-panel/50 border-border-primary">
          <p className="mb-2">
            <strong className="text-cream">Moonlighter Price Guide</strong> © {new Date().getFullYear()} — Diseñado para el aventurero mercader inteligente de Rynoka.
          </p>
          <p className="text-[10px] text-muted">
            Esta útil enciclopedia cubre las tasaciones del Juego Base, la Mazmorra Interdimensional, el DLC Between Dimensions y los multiplicadores de New Game+.
          </p>
        </footer>
      )}

      {/* Floating Exit Fullscreen Button */}
      {isImmersive && (
        <button
          onClick={toggleImmersive}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-2.5 rounded-full bg-accent hover:bg-accent/90 text-bg-panel shadow-2xl transition-all cursor-pointer font-extrabold text-xs uppercase border border-accent/20 tracking-wider font-sans"
          id="floating-exit-immersive"
          title="Salir del Modo Pantalla Completa"
        >
          <Minimize className="w-4 h-4" />
          <span>Salir Pantalla Completa</span>
        </button>
      )}

    </div>
  );
}
