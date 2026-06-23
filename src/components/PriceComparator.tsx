import React, { useMemo } from 'react';
import { useAppStore } from '../store';
import { MOONLIGHTER_ITEMS } from '../data';
import { Sparkles, TrendingUp, TrendingDown, ArrowRight, Coins, HelpCircle } from 'lucide-react';

export const PriceComparator: React.FC = () => {
  const { comparatorItemId, setComparatorItemId, newGamePlus } = useAppStore();

  const selectedItem = useMemo(() => {
    return MOONLIGHTER_ITEMS.find(item => item.id === comparatorItemId) || MOONLIGHTER_ITEMS[0];
  }, [comparatorItemId]);

  const itemsSorted = useMemo(() => {
    return [...MOONLIGHTER_ITEMS].sort((a, b) => a.name_es.localeCompare(b.name_es));
  }, []);

  const multiplier = newGamePlus ? 10 : 1;
  const lowPrice = selectedItem.low_price * multiplier;
  const perfectPrice = selectedItem.perfect_price * multiplier;
  const highPrice = selectedItem.high_price * multiplier;

  const extraGain = highPrice - perfectPrice;
  const lossIfLow = perfectPrice - lowPrice;

  // Let's format numbers beautifully
  const formatNum = (num: number) => num.toLocaleString();

  return (
    <div 
      className="bg-[#161a21] border border-[#2d3139] rounded-xl p-5 shadow-lg relative overflow-hidden"
      id="comparator-section"
    >
      <div className="absolute top-0 right-0 p-3 opacity-10">
        <Sparkles className="w-16 h-16 text-[#c5a059]" />
      </div>

      <div className="flex items-center gap-2 mb-4">
        <TrendingUp className="w-5 h-5 text-[#c5a059]" />
        <h2 className="font-serif font-bold text-lg text-[#f3e6c8]">
          Comparador de Precios Rápidos
        </h2>
      </div>

      <p className="text-xs text-[#5a5a66] mb-4 leading-relaxed">
        Selecciona un objeto del inventario para estimar las ganancias extras e identificar las fluctuaciones de popularidad ideales al vender.
      </p>

      {/* Selector */}
      <div className="mb-5">
        <label htmlFor="comparator-select" className="block text-xs uppercase tracking-wider text-[#5a5a66] mb-1.5 font-medium">
          Seleccionar Objeto
        </label>
        <select
          id="comparator-select"
          value={comparatorItemId}
          onChange={(e) => setComparatorItemId(e.target.value)}
          className="w-full bg-[#1e232b] border border-[#3f3f46] rounded-lg py-2.5 px-3 text-sm text-[#e0e0e0] focus:outline-none focus:border-[#c5a059] transition-colors font-sans cursor-pointer"
        >
          {itemsSorted.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name_es} ({item.name_en}) — {item.category === 'Cultura TCI (DLC)' ? 'Between Dimensions' : item.category}
            </option>
          ))}
        </select>
      </div>

      {/* Stats Display */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
        {/* Precio Perfecto */}
        <div className="bg-[#1e232b] p-4 rounded-lg border border-[#c5a059]/15 flex flex-col justify-between">
          <span className="text-[10px] uppercase font-sans tracking-wide text-[#c5a059] flex items-center gap-1 mb-1 font-bold">
            <Coins className="w-3 h-3 text-[#c5a059]" /> Precio Perfecto
          </span>
          <span className="font-mono text-xl font-extrabold text-[#c5a059]">
            {formatNum(perfectPrice)} <span className="text-xs text-[#5a5a66] font-normal">G</span>
          </span>
          <span className="text-[10px] text-[#5a5a66] mt-2 block">
            El precio estándar óptimo. El cliente pagará encantado.
          </span>
        </div>

        {/* Ganancia Extra (Alta Popularidad) */}
        <div className="bg-[#1e232b] p-4 rounded-lg border border-emerald-500/10 flex flex-col justify-between">
          <span className="text-[10px] uppercase font-sans tracking-wide text-emerald-400 flex items-center gap-1 mb-1 font-bold">
            <TrendingUp className="w-3 h-3" /> Alta Popularidad (Máxima)
          </span>
          <span className="font-mono text-xl font-extrabold text-emerald-400">
            {formatNum(highPrice)} <span className="text-xs text-[#5a5a66] font-normal">G</span>
          </span>
          <span className="text-[10px] text-emerald-500 mt-2 font-medium flex items-center gap-1">
            Ganancia Extra: +{formatNum(extraGain)} G (+25%)
          </span>
        </div>

        {/* Pérdida si Baja popularidad */}
        <div className="bg-[#1e232b] p-4 rounded-lg border border-red-500/10 flex flex-col justify-between">
          <span className="text-[10px] uppercase font-sans tracking-wide text-red-400 flex items-center gap-1 mb-1 font-bold">
            <TrendingDown className="w-3 h-3" /> Baja Popularidad (Mínima)
          </span>
          <span className="font-mono text-xl font-bold text-red-400">
            {formatNum(lowPrice)} <span className="text-xs text-[#5a5a66] font-normal">G</span>
          </span>
          <span className="text-[10px] text-red-500 mt-2 font-medium">
            Diferencia: -{formatNum(lossIfLow)} G (-25%)
          </span>
        </div>
      </div>

      <div className="bg-[#c5a059]/5 border border-[#c5a059]/20 rounded-lg p-3 text-xs text-[#f3e6c8]/90 leading-relaxed">
        <strong>Consejo de Venta:</strong> Vender un objeto a <strong>{formatNum(highPrice)} G</strong> cuando la popularidad sea <span className="text-emerald-400 font-bold">Alta</span> es la mejor estrategia para maximizar tu oro. Evita vender a <strong>{formatNum(lowPrice)} G</strong> a menos que necesites vaciar espacio urgentemente.
      </div>
    </div>
  );
};
