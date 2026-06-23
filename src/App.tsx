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
  Coins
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

  // Handle setting/removing "dark" class on body element if needed
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.add('dark');
    root.style.backgroundColor = '#0f1115'; // charcoal deep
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
    <div className="min-h-screen bg-[#0f1115] text-[#e0e0e0] font-sans">
      
      {/* Decorative medieval framing */}
      <div className="pointer-events-none fixed inset-x-0 top-0 h-1 z-50 bg-[#c5a059]" />

      {/* Main Header */}
      <header className="border-b sticky top-0 z-40 bg-[#161a21]/95 border-[#2d3139] backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 py-3 sm:py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          
          {/* Logo & Subtitle */}
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded bg-[#1e232b] border ${
              newGamePlus ? 'border-[#c5a059] shadow-[0_0_10px_rgba(197,160,89,0.3)]' : 'border-[#2d3139]'
            } flex items-center justify-center text-2xl select-none`}>
              🏪
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-serif font-extrabold text-xl sm:text-2xl tracking-tight text-[#f3e6c8] flex items-center gap-1.5 text-gold-glow">
                  Moonlighter Price Guide
                </h1>
                {newGamePlus && (
                  <span className="animate-pulse bg-[#c5a059] text-[#161a21] text-[10px] sm:text-xs font-extrabold px-1.5 py-0.5 rounded uppercase leading-none">
                    NG+ x10
                  </span>
                )}
              </div>
              <p className="font-sans text-[11px] sm:text-xs text-[#5a5a66]">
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
                  ? 'bg-[#c5a059] text-[#161a21] border-[#c5a059] shadow-[0_0_15px_rgba(197,160,89,0.3)] hover:bg-[#f3e6c8]'
                  : 'bg-[#1e232b] border-[#2d3139] hover:border-[#c5a059]/40 text-[#5a5a66] hover:text-[#e0e0e0]'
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
              className="p-1.5 rounded bg-[#1e232b] border border-[#2d3139] hover:border-[#c5a059]/40 text-[#e0e0e0] transition-all cursor-pointer"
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
              className="p-2 rounded bg-[#1e232b] border border-[#2d3139] hover:border-[#c5a059]/40 text-[#c5a059] transition-all cursor-pointer"
              title="Cambiar tema visual"
              id="theme-toggle"
            >
              {themeMode === 'dark' ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
            </button>

          </div>

        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 py-5 sm:py-7">
        
        {/* Navigation Tabs (Libro de Mercader antiguo bookmarks) */}
        <div className="flex justify-center sm:justify-start items-center border-b border-[#2d3139] mb-6 gap-2 flex-wrap">
          <button
            onClick={() => setActiveTab('catalog')}
            className={`flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-extrabold uppercase tracking-wide border-t-2 border-x transition-all rounded-t-lg -mb-[1px] cursor-pointer ${
              activeTab === 'catalog'
                ? 'bg-[#161a21] border-[#2d3139] text-[#f3e6c8] border-t-[#c5a059] border-x-[#2d3139] font-extrabold'
                : 'bg-[#0f1115]/50 hover:bg-[#161a21] text-[#5a5a66] hover:text-[#e0e0e0] border-transparent'
            }`}
            id="tab-catalog"
          >
            <Search className="w-4 h-4" />
            <span>Inventario / Buscador</span>
          </button>

          <button
            onClick={() => setActiveTab('tools')}
            className={`flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-extrabold uppercase tracking-wide border-t-2 border-x transition-all rounded-t-lg -mb-[1px] cursor-pointer ${
              activeTab === 'tools'
                ? 'bg-[#161a21] border-[#2d3139] text-[#f3e6c8] border-t-[#c5a059] border-x-[#2d3139] font-extrabold'
                : 'bg-[#0f1115]/50 hover:bg-[#161a21] text-[#5a5a66] hover:text-[#e0e0e0] border-transparent'
            }`}
            id="tab-tools"
          >
            <Calculator className="w-4 h-4" />
            <span>Comparador y Calculadora</span>
          </button>

          <button
            onClick={() => setActiveTab('stats')}
            className={`flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-extrabold uppercase tracking-wide border-t-2 border-x transition-all rounded-t-lg -mb-[1px] cursor-pointer ${
              activeTab === 'stats'
                ? 'bg-[#161a21] border-[#2d3139] text-[#f3e6c8] border-t-[#c5a059] border-x-[#2d3139] font-extrabold'
                : 'bg-[#0f1115]/50 hover:bg-[#161a21] text-[#5a5a66] hover:text-[#e0e0e0] border-transparent'
            }`}
            id="tab-stats"
          >
            <BarChart3 className="w-4 h-4" />
            <span>Estadísticas</span>
          </button>

          <button
            onClick={() => setActiveTab('tips')}
            className={`flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-extrabold uppercase tracking-wide border-t-2 border-x transition-all rounded-t-lg -mb-[1px] cursor-pointer ${
              activeTab === 'tips'
                ? 'bg-[#161a21] border-[#2d3139] text-[#f3e6c8] border-t-[#c5a059] border-x-[#2d3139] font-extrabold'
                : 'bg-[#0f1115]/50 hover:bg-[#161a21] text-[#5a5a66] hover:text-[#e0e0e0] border-transparent'
            }`}
            id="tab-tips"
          >
            <BookOpen className="w-4 h-4" />
            <span>Consejos del Mercader</span>
          </button>
        </div>

        {/* Dynamic Screens */}
        <div className="space-y-6">

          {/* Tab 1: Catalog view */}
          {activeTab === 'catalog' && (
            <div className="space-y-6">
              
              {/* Search & filters panel wrapper */}
              <div className="p-4 rounded-xl border bg-[#161a21] border-[#2d3139]">
                
                {/* Search upper area */}
                <div className="relative mb-4">
                  <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-[#5a5a66] w-5 h-5" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar por Nombre en Español, Inglés o Golem, Gelatina, Crystal, Rich..."
                    className="w-full font-sans pl-11 pr-4 py-3 text-sm rounded-lg border transition-colors outline-none bg-[#1e232b] border-[#3f3f46] text-[#e0e0e0] focus:border-[#c5a059]"
                    id="global-search-input"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3.5 top-1/2 transform -translate-y-1/2 text-xs text-[#5a5a66] hover:text-[#c5a059] bg-[#0f1115]/50 px-2 py-0.5 rounded cursor-pointer border border-[#3f3f46]"
                      id="clear-search-btn"
                    >
                      Limpiar
                    </button>
                  )}
                </div>

                {/* Categories Scrollable Container/List */}
                <div className="mb-4">
                  <span className="block text-[11px] uppercase tracking-wider text-[#5a5a66] mb-2 font-bold font-sans">
                    Filtrar por Categoría / Mazmorra
                  </span>

                  <div className="flex flex-wrap gap-1.5">
                    {/* All categories */}
                    <button
                      onClick={() => setActiveCategory('All')}
                      className={`px-3 py-2 text-xs font-bold rounded-lg border transition-all cursor-pointer ${
                        activeCategory === 'All'
                          ? 'bg-[#c5a059] text-[#161a21] border-[#c5a059] font-extrabold'
                          : 'bg-[#1e232b] border-[#2d3139] text-[#5a5a66] hover:text-[#e0e0e0] hover:bg-[#242933]'
                      }`}
                      id="cat-button-all"
                    >
                      🎪 Todo el Inventario
                    </button>

                    {/* Favorites */}
                    <button
                      onClick={() => setActiveCategory('Favorites')}
                      className={`px-3 py-2 text-xs font-bold rounded-lg border transition-all flex items-center gap-1.5 cursor-pointer ${
                        activeCategory === 'Favorites'
                          ? 'bg-[#c5a059] text-[#161a21] border-[#c5a059] font-extrabold'
                          : 'bg-[#1e232b] border-[#2d3139] text-[#5a5a66] hover:text-[#c5a059] hover:bg-[#242933]'
                      }`}
                      id="cat-button-favorites"
                    >
                      <Star className="w-3.5 h-3.5 fill-current text-[#c5a059]" />
                      <span>Mis Favoritos ({favorites.length})</span>
                    </button>

                    {/* Rest of categories list */}
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat.key}
                        onClick={() => setActiveCategory(cat.key)}
                        className={`px-3 py-2 text-xs font-bold rounded-lg border transition-all flex items-center gap-1.5 cursor-pointer ${
                          activeCategory === cat.key
                            ? 'bg-[#c5a059]/10 text-[#c5a059] border-[#c5a059]/40 font-extrabold shadow-sm'
                            : 'bg-[#1e232b] border-[#2d3139] text-[#5a5a66] hover:text-[#e0e0e0] hover:bg-[#242933]'
                        }`}
                        id={`cat-button-${cat.key}`}
                      >
                        <span className="text-sm select-none">{cat.icon}</span>
                        <span>{cat.label === 'DLC Between Dimensions' ? 'Between Dimensions' : cat.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Filters Row: Sort order, level etc. */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-3 border-t border-[#2d3139]/40">
                  
                  {/* Price Tier Filters */}
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[10px] uppercase font-bold text-[#5a5a66]">
                      Rango de Precios:
                    </span>
                    <div className="inline-flex rounded-lg p-0.5 bg-[#12141a] border border-[#2d3139]">
                      {(['all', 'low', 'medium', 'high'] as const).map((tier) => (
                        <button
                          key={tier}
                          onClick={() => setPriceFilter(tier)}
                          className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-all cursor-pointer ${
                            priceFilter === tier
                              ? 'bg-[#c5a059]/10 text-[#c5a059] border border-[#c5a059]/20 font-bold'
                              : 'text-[#5a5a66] hover:text-[#e0e0e0]'
                          }`}
                          id={`filter-tier-${tier}`}
                        >
                          {tier === 'all' && 'Todos'}
                          {tier === 'low' && 'Bajo (< 500)'}
                          {tier === 'medium' && 'Medio (500-5000)'}
                          {tier === 'high' && 'Alto (> 5000)'}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Ordering Buttons */}
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] uppercase font-bold text-[#5a5a66]">
                      Ordenar por:
                    </span>
                    <div className="inline-flex rounded-lg p-0.5 bg-[#12141a] border border-[#2d3139]">
                      {(['name', 'price', 'category'] as const).map((sort) => (
                        <button
                          key={sort}
                          onClick={() => setSortBy(sort)}
                          className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-all cursor-pointer ${
                            sortBy === sort
                              ? 'bg-[#c5a059]/10 text-[#c5a059] border border-[#c5a059]/20 font-bold'
                              : 'text-[#5a5a66] hover:text-[#e0e0e0]'
                          }`}
                          id={`sort-by-${sort}`}
                        >
                          {sort === 'name' && 'Nombre'}
                          {sort === 'price' && 'Precio Perfecto'}
                          {sort === 'category' && 'Categoría'}
                        </button>
                      ))}
                    </div>

                    {/* Order Asc/Desc Icon button */}
                    <button
                      onClick={toggleSortOrder}
                      className="p-1.5 rounded bg-[#1e232b] border border-[#2d3139] hover:border-[#c5a059] text-[#5a5a66] hover:text-[#e0e0e0] transition-colors cursor-pointer"
                      title={sortOrder === 'asc' ? 'Orden Ascendente' : 'Orden Descendente'}
                      id="toggle-sort-order"
                    >
                      <ArrowUpDown className="w-4 h-4" />
                    </button>
                  </div>

                </div>

              </div>

              {/* Status Header */}
              <div className="flex items-center justify-between text-xs text-[#5a5a66]">
                <span>
                  Mostrando <strong className="text-[#e0e0e0] font-bold">{filteredAndSortedItems.length}</strong> objetos encontrados.
                </span>
                {(searchQuery || activeCategory !== 'All' || priceFilter !== 'all') && (
                  <button
                    onClick={resetFilters}
                    className="text-[#c5a059] hover:underline cursor-pointer font-bold"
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
                <div className="text-center py-12 bg-[#161a21] border border-[#2d3139] rounded-xl p-8">
                  <HelpCircle className="w-12 h-12 text-[#5a5a66] mx-auto mb-3" />
                  <p className="font-serif font-bold text-[#e0e0e0]">No se encontraron artículos</p>
                  <p className="text-xs text-[#5a5a66] mt-1">Prueba a buscar con otra combinación de palabras o restabla los filtros.</p>
                  <button
                    onClick={resetFilters}
                    className="mt-4 px-4 py-2 bg-[#242933] hover:bg-[#1e232b] text-[#e0e0e0] text-xs font-semibold rounded border border-[#3f3f46] hover:border-[#c5a059] transition-colors cursor-pointer"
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
      <footer className="mt-16 border-t py-8 text-center text-xs text-[#5a5a66] bg-[#161a21]/50 border-[#2d3139]">
        <p className="mb-2">
          <strong className="text-[#f3e6c8]">Moonlighter Price Guide</strong> © {new Date().getFullYear()} — Diseñado para el aventurero mercader inteligente de Rynoka.
        </p>
        <p className="text-[10px] text-[#5a5a66]">
          Esta útil enciclopedia cubre las tasaciones del Juego Base, la Mazmorra Interdimensional, el DLC Between Dimensions y los multiplicadores de New Game+.
        </p>
      </footer>

    </div>
  );
}
