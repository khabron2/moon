import React, { useMemo } from 'react';
import { useAppStore } from '../store';
import { MOONLIGHTER_ITEMS } from '../data';
import { Calculator, Coins, Plus, Minus, Layers, Award } from 'lucide-react';

export const InventoryCalculator: React.FC = () => {
  const { 
    calculatorItemId, 
    setCalculatorItemId, 
    calculatorQuantity, 
    setCalculatorQuantity,
    newGamePlus
  } = useAppStore();

  const selectedItem = useMemo(() => {
    return MOONLIGHTER_ITEMS.find(item => item.id === calculatorItemId) || MOONLIGHTER_ITEMS[0];
  }, [calculatorItemId]);

  const itemsSorted = useMemo(() => {
    return [...MOONLIGHTER_ITEMS].sort((a, b) => a.name_es.localeCompare(b.name_es));
  }, []);

  const multiplier = newGamePlus ? 10 : 1;
  const singlePrice = selectedItem.perfect_price * multiplier;
  const totalPrice = singlePrice * calculatorQuantity;

  // Formatting helper
  const formatNum = (num: number) => num.toLocaleString();

  // Presets of quantities
  const stackPresets = [1, 5, 10, 20, 30, 99];

  return (
    <div 
      className="bg-[#161a21] border border-[#2d3139] rounded-xl p-5 shadow-lg relative overflow-hidden"
      id="calculator-section"
    >
      <div className="absolute top-0 right-0 p-3 opacity-10">
        <Calculator className="w-16 h-16 text-[#c5a059]" />
      </div>

      <div className="flex items-center gap-2 mb-4">
        <Calculator className="w-5 h-5 text-[#c5a059]" />
        <h2 className="font-serif font-bold text-lg text-[#f3e6c8]">
          Calculadora de Inventario y Ventas
        </h2>
      </div>

      <p className="text-xs text-[#5a5a66] mb-4 leading-relaxed">
        Estima el precio total de tu botín antes de regresar a la tienda Will &amp; Harri&apos;s para planificar tus mejoras de equipamiento o ampliaciones.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Selection & Quantity Inputs */}
        <div className="space-y-4">
          <div>
            <label htmlFor="calculator-item-select" className="block text-xs uppercase tracking-wider text-[#5a5a66] mb-1.5 font-medium">
              Objeto Obtenido
            </label>
            <select
              id="calculator-item-select"
              value={calculatorItemId}
              onChange={(e) => setCalculatorItemId(e.target.value)}
              className="w-full bg-[#1e232b] border border-[#3f3f46] rounded-lg py-2.5 px-3 text-sm text-[#e0e0e0] focus:outline-none focus:border-[#c5a059] transition-colors font-sans cursor-pointer"
            >
              {itemsSorted.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name_es} ({item.name_en})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="calculator-quantity-input" className="block text-xs uppercase tracking-wider text-[#5a5a66] mb-1.5 font-medium">
              Cantidad en Inventario
            </label>
            
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCalculatorQuantity(Math.max(1, calculatorQuantity - 1))}
                className="w-10 h-10 rounded-lg bg-[#242933] border border-[#3f3f46] hover:border-[#c5a059] flex items-center justify-center text-[#5a5a66] hover:text-[#e0e0e0] transition-colors cursor-pointer"
                title="Restar 1"
                id="calc-sub-1"
              >
                <Minus className="w-4 h-4" />
              </button>

              <input
                id="calculator-quantity-input"
                type="number"
                min="1"
                max="999"
                value={calculatorQuantity}
                onChange={(e) => setCalculatorQuantity(parseInt(e.target.value, 10))}
                className="flex-1 bg-[#12141a] border border-[#3f3f46] rounded-lg h-10 text-center font-mono text-[#c5a059] focus:outline-none focus:border-[#c5a059]/50"
              />

              <button
                onClick={() => setCalculatorQuantity(calculatorQuantity + 1)}
                className="w-10 h-10 rounded-lg bg-[#242933] border border-[#3f3f46] hover:border-[#c5a059] flex items-center justify-center text-[#5a5a66] hover:text-[#e0e0e0] transition-colors cursor-pointer"
                title="Sumar 1"
                id="calc-add-1"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Presets */}
          <div>
            <span className="block text-[10px] uppercase tracking-wider text-[#5a5a66] mb-1.5 font-medium">
              Accesos Rápidos de Cantidad / Pilas (Stacks)
            </span>
            <div className="flex flex-wrap gap-1.5">
              {stackPresets.map((preset) => (
                <button
                  key={preset}
                  onClick={() => setCalculatorQuantity(preset)}
                  className={`px-3 py-1 text-xs rounded font-mono border transition-all cursor-pointer ${
                    calculatorQuantity === preset
                      ? 'bg-[#c5a059]/10 hover:bg-[#c5a059]/20 text-[#c5a059] border-[#c5a059]/30 font-bold'
                      : 'bg-[#12141a] border-[#3f3f46] hover:border-[#5a5a66] text-[#5a5a66]'
                  }`}
                  id={`preset-${preset}`}
                >
                  {preset === 99 ? '99 (Máx)' : `${preset} u.`}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Calculation Summary Box */}
        <div className="bg-[#12141a] rounded-xl border border-[#2d3139]/80 p-5 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="text-[#5a5a66]">Objeto seleccionado:</span>
              <span className="font-semibold text-[#e0e0e0]">{selectedItem.name_es}</span>
            </div>

            <div className="flex justify-between items-center text-xs">
              <span className="text-[#5a5a66]">Precio unitario perfecto:</span>
              <span className="font-mono text-[#c5a059]">{formatNum(singlePrice)} G</span>
            </div>

            <div className="flex justify-between items-center text-xs pb-3 border-b border-[#2d3139]/40">
              <span className="text-[#5a5a66]">Multiplicador activo:</span>
              <span className={`font-semibold ${newGamePlus ? 'text-[#c5a059]' : 'text-[#5a5a66]'}`}>
                {newGamePlus ? 'New Game+ (x10)' : 'Juego Base (x1)'}
              </span>
            </div>
          </div>

          <div className="mt-4 pt-1">
            <span className="block text-[10px] uppercase tracking-widest text-[#5a5a66]">
              Valor Estimado Total de Venta
            </span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="font-mono text-3xl font-extrabold text-[#e0e0e0] tracking-tight">
                {formatNum(totalPrice)}
              </span>
              <span className="text-sm text-[#c5a059] uppercase tracking-wider font-bold">
                Gold
              </span>
            </div>
          </div>

          <p className="text-[10px] text-[#5a5a66] italic mt-3 leading-tight">
            * Este total se basa en el **Precio Perfecto**. Si la popularidad baja o sube, el valor total fluctúa un ±25% respectivamente.
          </p>
        </div>
      </div>
    </div>
  );
};
