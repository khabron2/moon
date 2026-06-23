import React from 'react';
import { MoonlighterItem } from '../types';
import { useAppStore } from '../store';
import { Star, Eye, Calculator, Columns, Coins, ShieldAlert, Award } from 'lucide-react';
import { motion } from 'motion/react';

interface ItemCardProps {
  item: MoonlighterItem;
}

export const ItemCard: React.FC<ItemCardProps> = ({ item }) => {
  const { 
    favorites, 
    toggleFavorite, 
    newGamePlus, 
    setCalculatorItemId, 
    setComparatorItemId,
    viewMode
  } = useAppStore();

  const isFavorite = favorites.includes(item.id);

  // Apply New Game+ x10 multiplier if active
  const multiplier = newGamePlus ? 10 : 1;
  const lowPrice = item.low_price * multiplier;
  const perfectPrice = item.perfect_price * multiplier;
  const highPrice = item.high_price * multiplier;

  // Process mirror price: if format is "12500~17500" or similar, evaluate multiplier if numeric
  const renderMirrorPrice = () => {
    if (!item.mirror_price) return '0';
    if (!newGamePlus) return item.mirror_price;
    
    // Parse range e.g. "25~35" -> "250~350"
    const parts = item.mirror_price.split('~');
    if (parts.length === 2) {
      const min = parseInt(parts[0].trim(), 10);
      const max = parseInt(parts[1].trim(), 10);
      if (!isNaN(min) && !isNaN(max)) {
        return `${min * 10}~${max * 10}`;
      }
    }
    return item.mirror_price;
  };

  const formattedMirror = renderMirrorPrice();

  // Helper to format large numbers cleanly
  const formatNum = (num: number) => {
    return num.toLocaleString();
  };

  // Assign subtle icons or emojis to items based on categories or keywords
  const getItemIcon = (name: string, cat: string) => {
    const lowerName = name.toLowerCase();
    if (lowerName.includes('poción') || lowerName.includes('potion')) return '🧪';
    if (lowerName.includes('gelatina') || lowerName.includes('jelly')) return '🍯';
    if (lowerName.includes('cristal') || lowerName.includes('crystal')) return '💎';
    if (lowerName.includes('espada') || lowerName.includes('sword') || lowerName.includes('estoque') || lowerName.includes('rapier')) return '⚔️';
    if (lowerName.includes('golem') && lowerName.includes('diseño')) return '📜';
    if (lowerName.includes('historia') || lowerName.includes('history') || lowerName.includes('notas') || lowerName.includes('apuntes') || lowerName.includes('tomo')) return '📖';
    if (lowerName.includes('runas') || lowerName.includes('rune')) return '🪨';
    if (lowerName.includes('metal') || lowerName.includes('hierro') || lowerName.includes('acero') || lowerName.includes('bar')) return '🔗';
    if (lowerName.includes('frutas') || lowerName.includes('seta') || lowerName.includes('mushroom')) return '🍄';
    if (lowerName.includes('semillas') || lowerName.includes('botan')) return '🌱';
    if (lowerName.includes('batería') || lowerName.includes('pila') || lowerName.includes('condensador')) return '🔋';
    if (lowerName.includes('oro') || lowerName.includes('gold') || lowerName.includes('joyas') || lowerName.includes('monedas')) return '💰';
    
    // Fallback based on category
    switch (cat) {
      case 'Cultura Mercader': return '🛍️';
      case 'Mazmorra Golem': return '🧱';
      case 'Mazmorra Forestal': return '🌿';
      case 'Mazmorra Desértica': return '⏳';
      case 'Mazmorra Tecnológica': return '🔧';
      case 'Mazmorra Interdimensional': return '🌀';
      case 'Cultura TCI (DLC)': return '🌌';
      default: return '📦';
    }
  };

  const itemEmoji = getItemIcon(item.name_es, item.category);

  // Compact Mode (Modo Mercader)
  if (viewMode === 'compact') {
    return (
      <motion.div 
        layout
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        className={`relative flex items-center justify-between p-3 rounded-lg border transition-all duration-200 ${
          newGamePlus 
            ? 'bg-[#1e232b] border-[#c5a059] shadow-[0_4px_10px_rgba(0,0,0,0.2)]' 
            : 'bg-[#161a21] border-[#2d3139] hover:border-[#c5a059]/50'
        }`}
        id={`compact-${item.id}`}
      >
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <span className="text-2xl select-none">{itemEmoji}</span>
          <div className="min-w-0 pr-2">
            <h3 className="font-serif font-bold text-sm text-[#f3e6c8] truncate">
              {item.name_es}
            </h3>
            <p className="font-mono text-[11px] text-[#5a5a66] truncate">
              {item.name_en}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <span className="text-[10px] text-[#5a5a66] block uppercase tracking-wider">Perfecto</span>
            <span className="font-mono text-[#c5a059] font-bold text-sm flex items-center justify-end gap-1">
              {formatNum(perfectPrice)} <Coins className="w-3 h-3 text-[#c5a059]" />
            </span>
          </div>

          <div className="flex gap-1">
            <button 
              onClick={() => toggleFavorite(item.id)}
              className={`p-1.5 rounded-md hover:bg-[#242933] transition-colors ${
                isFavorite ? 'text-[#c5a059]' : 'text-[#5a5a66]'
              }`}
              title="Añadir a favoritos"
              id={`fav-compact-btn-${item.id}`}
            >
              <Star className="w-4 h-4 fill-current" />
            </button>
            <button
              onClick={() => {
                setComparatorItemId(item.id);
                const el = document.getElementById('comparator-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="p-1.5 rounded-md hover:bg-[#242933] text-[#5a5a66] hover:text-[#c5a059] transition-colors"
              title="Comparar precios"
              id={`comp-compact-btn-${item.id}`}
            >
              <Eye className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                setCalculatorItemId(item.id);
                const el = document.getElementById('calculator-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="p-1.5 rounded-md hover:bg-[#242933] text-[#5a5a66] hover:text-emerald-400 transition-colors"
              title="Calculadora"
              id={`calc-compact-btn-${item.id}`}
            >
              <Calculator className="w-4 h-4" />
            </button>
          </div>
        </div>

        {newGamePlus && (
          <div className="absolute top-0 right-12 transform -translate-y-1/2">
            <span className="px-1 text-[8px] bg-[#c5a059] text-[#161a21] font-sans font-extrabold uppercase rounded-full">
              NG+
            </span>
          </div>
        )}
      </motion.div>
    );
  }

  // Grid Grid Standard View (Estilo RPG medieval)
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`relative rounded-xl p-5 border overflow-hidden transition-all duration-300 flex flex-col justify-between ${
        newGamePlus 
          ? 'bg-[#1e232b] border-[#c5a059] shadow-[0_10px_20px_rgba(0,0,0,0.3)]' 
          : 'bg-[#1e232b] border-[#2d3139] hover:border-[#c5a059]/40 hover:shadow-[0_4px_15px_rgba(0,0,0,0.2)]'
      }`}
      id={`grid-card-${item.id}`}
    >
      {/* Background item watermarks/patterns */}
      <div className="absolute -right-6 -bottom-6 opacity-[0.03] pointer-events-none select-none text-8xl">
        {itemEmoji}
      </div>

      <div>
        {/* Header: Emoji & Categories + Star */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <div className={`w-10 h-10 rounded bg-[#242933] border border-[#3f3f46] flex items-center justify-center text-2xl select-none`}>
              {itemEmoji}
            </div>
            <div>
              <span className="text-[10px] font-sans text-[#5a5a66] uppercase tracking-widest block truncate max-w-[120px]">
                {item.category === 'Cultura TCI (DLC)' ? 'Between Dimensions' : item.category}
              </span>
              {newGamePlus && (
                <span className="inline-flex items-center gap-1 px-1.5 py-0.25 text-[9px] bg-[#c5a059]/10 text-[#c5a059] font-sans font-bold border border-[#c5a059]/20 rounded uppercase">
                  <Award className="w-2.5 h-2.5" /> NG+ Mode
                </span>
              )}
            </div>
          </div>

          <button
            onClick={() => toggleFavorite(item.id)}
            className={`p-1.5 rounded-lg hover:bg-[#242933] transition-all ${
              isFavorite ? 'text-[#c5a059] scale-110' : 'text-[#5a5a66] hover:text-[#c5a059]'
            }`}
            title={isFavorite ? "Quitar de favoritos" : "Añadir a favoritos"}
            id={`fav-btn-${item.id}`}
          >
            <Star className="w-5 h-5" fill={isFavorite ? "currentColor" : "none"} />
          </button>
        </div>

        {/* Item Titles */}
        <div className="mb-4">
          <h3 className="font-serif font-bold text-lg text-[#f3e6c8] leading-tight">
            {item.name_es}
          </h3>
          <p className="font-mono text-xs text-[#5a5a66] italic">
            {item.name_en}
          </p>
        </div>

        {/* Price layout: RPG Table */}
        <div className="space-y-2.5 bg-[#161a21]/50 rounded-lg p-3 border border-[#2d3139]/85 mb-4">
          {/* Bajo Precio */}
          <div className="flex justify-between items-center text-xs">
            <span className="text-red-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
              Baja Popularidad:
            </span>
            <span className="font-mono text-red-400 font-bold">
              {formatNum(lowPrice)} <span className="text-[10px] text-[#5a5a66]">G</span>
            </span>
          </div>

          {/* Precio Perfecto */}
          <div className="flex justify-between items-center text-sm border-y border-[#2d3139]/40 py-1.5 my-1.5">
            <span className="text-[#c5a059] font-serif font-bold flex items-center gap-1">
              <Coins className="w-3.5 h-3.5 text-[#c5a059] animate-pulse" />
              Precio Perfecto:
            </span>
            <span className="font-mono text-[#c5a059] font-extrabold text-base">
              {formatNum(perfectPrice)} <span className="text-[11px] text-[#c5a059] font-normal">G</span>
            </span>
          </div>

          {/* Alta Popularidad */}
          <div className="flex justify-between items-center text-xs">
            <span className="text-emerald-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Alta Popularidad:
            </span>
            <span className="font-mono text-emerald-400 font-bold">
              {formatNum(highPrice)} <span className="text-[10px] text-[#5a5a66]">G</span>
            </span>
          </div>

          {/* Espejo */}
          <div className="flex justify-between items-center text-xs pt-1.5 border-t border-[#2d3139]/40">
            <span className="text-[#60a5fa] flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              Valor Espejo:
            </span>
            <span className="font-mono text-[#60a5fa] font-medium">
              {formattedMirror} <span className="text-[10px] text-[#5a5a66]">G</span>
            </span>
          </div>
        </div>
      </div>

      {/* Footer UX Action buttons: Calculator & Comparator */}
      <div className="grid grid-cols-2 gap-2 mt-2">
        <button
          onClick={() => {
            setComparatorItemId(item.id);
            const el = document.getElementById('comparator-section');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          className="flex items-center justify-center gap-1 py-1.5 px-2 text-[11px] rounded bg-[#242933] hover:bg-[#1e232b] text-[#e0e0e0] hover:text-[#c5a059] font-medium border border-[#3f3f46] hover:border-[#c5a059]/30 transition-all cursor-pointer"
          id={`comp-btn-${item.id}`}
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Comparar</span>
        </button>

        <button
          onClick={() => {
            setCalculatorItemId(item.id);
            const el = document.getElementById('calculator-section');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          className="flex items-center justify-center gap-1 py-1.5 px-2 text-[11px] rounded bg-[#242933] hover:bg-[#1e232b] text-[#e0e0e0] hover:text-emerald-400 font-medium border border-[#3f3f46] hover:border-[#c5a059]/30 transition-all cursor-pointer"
          id={`calc-btn-${item.id}`}
        >
          <Calculator className="w-3.5 h-3.5" />
          <span>Calculadora</span>
        </button>
      </div>
    </motion.div>
  );
};
