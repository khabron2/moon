import React, { useMemo } from 'react';
import { MOONLIGHTER_ITEMS, CATEGORIES } from '../data';
import { useAppStore } from '../store';
import { BarChart3, TrendingUp, Info, List, Coins, Award, LineChart } from 'lucide-react';

export const StatsPage: React.FC = () => {
  const { newGamePlus } = useAppStore();

  const multiplier = newGamePlus ? 10 : 1;

  const stats = useMemo(() => {
    let totalItems = MOONLIGHTER_ITEMS.length;
    let maxPrice = 0;
    let mostValuableItem = MOONLIGHTER_ITEMS[0];
    let totalPriceSum = 0;

    MOONLIGHTER_ITEMS.forEach((item) => {
      const perfect = item.perfect_price * multiplier;
      totalPriceSum += perfect;
      if (perfect > maxPrice) {
        maxPrice = perfect;
        mostValuableItem = item;
      }
    });

    const averagePrice = Math.round(totalPriceSum / totalItems);

    return {
      totalItems,
      maxPrice,
      mostValuableItem,
      averagePrice,
    };
  }, [multiplier]);

  // Count items by category to present a clear breakdown table with visual gauges
  const categoryBreakdown = useMemo(() => {
    const list = CATEGORIES.map((cat) => {
      const filtered = MOONLIGHTER_ITEMS.filter((item) => item.category === cat.key);
      const totalCatPrice = filtered.reduce((acc, current) => acc + (current.perfect_price * multiplier), 0);
      const avgCatPrice = filtered.length > 0 ? Math.round(totalCatPrice / filtered.length) : 0;
      
      return {
        ...cat,
        count: filtered.length,
        avgPrice: avgCatPrice,
        percentage: Math.round((filtered.length / MOONLIGHTER_ITEMS.length) * 100),
      };
    });
    return list;
  }, [multiplier]);

  // Format Helper
  const formatNum = (num: number) => num.toLocaleString();

  return (
    <div 
      className="bg-[#161a21] border border-[#2d3139] rounded-xl p-5 shadow-lg relative overflow-hidden"
      id="stats-section"
    >
      <div className="flex items-center gap-2 mb-5">
        <BarChart3 className="w-5 h-5 text-[#c5a059]" />
        <h2 className="font-serif font-bold text-lg text-[#f3e6c8]">
          Estadísticas Generales del Juego
        </h2>
      </div>

      <p className="text-xs text-[#5a5a66] mb-6 leading-relaxed">
        Resumen general y análisis de valor del inventario extraído de las distintas mazmorras. Consulta los promedios globales y el valor de cada zona comercial.
      </p>

      {/* Stats Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
        {/* Cantidad Total de Objetos */}
        <div className="bg-[#1e232b] p-4 rounded-lg border border-[#2d3139]">
          <div className="flex items-center justify-between text-[#5a5a66] mb-2">
            <span className="text-[10px] uppercase font-sans tracking-wider">Total de Objetos</span>
            <List className="w-4 h-4 text-[#5a5a66]" />
          </div>
          <span className="font-mono text-2xl font-extrabold text-[#e0e0e0]">
            {stats.totalItems}
          </span>
          <span className="text-[10px] text-[#5a5a66] block mt-1">
            Incluyendo DLC &amp; Pociones
          </span>
        </div>

        {/* Objeto Más Valioso */}
        <div className="bg-[#1e232b] p-4 rounded-lg border border-[#2d3139]">
          <div className="flex items-center justify-between text-[#5a5a66] mb-2">
            <span className="text-[10px] uppercase font-sans tracking-wide truncate pr-1">Más Valioso</span>
            <Award className="w-4 h-4 text-[#c5a059]" />
          </div>
          <span className="font-serif text-xs font-bold text-[#e0e0e0] block truncate" title={stats.mostValuableItem.name_es}>
            {stats.mostValuableItem.name_es}
          </span>
          <span className="text-[10px] text-[#c5a059] font-medium block mt-1 font-mono">
            {formatNum(stats.maxPrice)} G
          </span>
        </div>

        {/* Precio Más Alto */}
        <div className="bg-[#1e232b] p-4 rounded-lg border border-[#2d3139]">
          <div className="flex items-center justify-between text-[#5a5a66] mb-2">
            <span className="text-[10px] uppercase font-sans tracking-wider">Precio Máximo</span>
            <Coins className="w-4 h-4 text-[#c5a059]" />
          </div>
          <span className="font-mono text-2xl font-extrabold text-[#c5a059]">
            {formatNum(stats.maxPrice)}
          </span>
          <span className="text-[10px] text-[#5a5a66] block mt-1">
            {newGamePlus ? 'Modo NG+ Activo' : 'Juego Base Normal'}
          </span>
        </div>

        {/* Promedio de Precios */}
        <div className="bg-[#1e232b] p-4 rounded-lg border border-[#2d3139]">
          <div className="flex items-center justify-between text-[#5a5a66] mb-2">
            <span className="text-[10px] uppercase font-sans tracking-wider">Precio Promedio</span>
            <LineChart className="w-4 h-4 text-[#60a5fa]" />
          </div>
          <span className="font-mono text-2xl font-extrabold text-[#60a5fa]">
            {formatNum(stats.averagePrice)}
          </span>
          <span className="text-[10px] text-[#5a5a66] block mt-1">
            Promedio de todos los objetos
          </span>
        </div>
      </div>

      {/* Visual breakdown progress bars */}
      <div className="bg-[#12141a] rounded-lg p-4 border border-[#2d3139]">
        <h3 className="font-serif font-bold text-xs text-[#e0e0e0] uppercase tracking-wider mb-4">
          Análisis de Valor por Categorías y Mazmorras
        </h3>

        <div className="space-y-4">
          {categoryBreakdown.map((cat) => (
            <div key={cat.key} className="space-y-1.5" id={`stats-cat-${cat.key}`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
                <span className="font-medium text-[#e0e0e0] flex items-center gap-1.5">
                  <span className="text-sm select-none">{cat.icon}</span>
                  <span>{cat.label === 'DLC Between Dimensions' ? 'Between Dimensions' : cat.label}</span>
                </span>
                <span className="font-mono text-[11px] text-[#5a5a66]">
                  {cat.count} items <span className="text-[#2d3139] hidden sm:inline">|</span> Promedio: <span className="text-[#c5a059] font-bold">{formatNum(cat.avgPrice)} G</span>
                </span>
              </div>
              
              {/* Progress track */}
              <div className="w-full bg-[#0f1115] rounded-full h-2 overflow-hidden border border-[#2d3139]">
                <div 
                  className={`h-full rounded-full bg-gradient-to-r ${cat.color}`}
                  style={{ width: `${Math.min(100, Math.max(10, (cat.avgPrice / stats.maxPrice) * 100))}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
