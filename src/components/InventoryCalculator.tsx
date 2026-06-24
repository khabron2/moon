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
      className="bg-bg-panel border border-border-primary rounded-xl p-5 shadow-lg relative overflow-hidden"
      id="calculator-section"
    >
      <div className="absolute top-0 right-0 p-3 opacity-10">
        <Calculator className="w-16 h-16 text-accent" />
      </div>

      <div className="flex items-center gap-2 mb-4">
        <Calculator className="w-5 h-5 text-accent" />
        <h2 className="font-serif font-bold text-lg text-cream">
          Calculadora de Inventario y Ventas
        </h2>
      </div>

      <p className="text-xs text-muted mb-4 leading-relaxed">
        Estima el precio total de tu botín antes de regresar a la tienda Will &amp; Harri&apos;s para planificar tus mejoras de equipamiento o ampliaciones.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Selection & Quantity Inputs */}
        <div className="space-y-4">
          <div>
            <label htmlFor="calculator-item-select" className="block text-xs uppercase tracking-wider text-muted mb-1.5 font-medium">
              Objeto Obtenido
            </label>
            <select
              id="calculator-item-select"
              value={calculatorItemId}
              onChange={(e) => setCalculatorItemId(e.target.value)}
              className="w-full bg-bg-card border border-border-secondary rounded-lg py-2.5 px-3 text-sm text-text focus:outline-none focus:border-accent transition-colors font-sans cursor-pointer"
            >
              {itemsSorted.map((item) => (
                <option key={item.id} value={item.id} className="bg-bg-card text-text">
                  {item.name_es} ({item.name_en})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="calculator-quantity-input" className="block text-xs uppercase tracking-wider text-muted mb-1.5 font-medium">
              Cantidad en Inventario
            </label>
            
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCalculatorQuantity(Math.max(1, calculatorQuantity - 1))}
                className="w-11 h-11 sm:w-10 sm:h-10 rounded-lg bg-bg-active border border-border-secondary hover:border-accent flex items-center justify-center text-muted hover:text-text transition-colors cursor-pointer"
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
                className="flex-1 bg-bg-dark border border-border-secondary rounded-lg h-11 sm:h-10 text-center font-mono text-accent focus:outline-none focus:border-accent/50"
              />

              <button
                onClick={() => setCalculatorQuantity(calculatorQuantity + 1)}
                className="w-11 h-11 sm:w-10 sm:h-10 rounded-lg bg-bg-active border border-border-secondary hover:border-accent flex items-center justify-center text-muted hover:text-text transition-colors cursor-pointer"
                title="Sumar 1"
                id="calc-add-1"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Presets */}
          <div>
            <span className="block text-[10px] uppercase tracking-wider text-muted mb-1.5 font-medium">
              Accesos Rápidos de Cantidad / Pilas (Stacks)
            </span>
            <div className="flex flex-wrap gap-1.5">
              {stackPresets.map((preset) => (
                <button
                  key={preset}
                  onClick={() => setCalculatorQuantity(preset)}
                  className={`px-3 py-1 text-xs rounded font-mono border transition-all cursor-pointer ${
                    calculatorQuantity === preset
                      ? 'bg-accent/10 hover:bg-accent/20 text-accent border-accent/30 font-bold'
                      : 'bg-bg-dark border border-border-secondary hover:border-muted text-muted'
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
        <div className="bg-bg-dark rounded-xl border border-border-primary/80 p-5 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="text-muted">Objeto seleccionado:</span>
              <span className="font-semibold text-text">{selectedItem.name_es}</span>
            </div>

            <div className="flex justify-between items-center text-xs">
              <span className="text-muted">Precio unitario perfecto:</span>
              <span className="font-mono text-accent">{formatNum(singlePrice)} G</span>
            </div>

            <div className="flex justify-between items-center text-xs pb-3 border-b border-border-primary/40">
              <span className="text-muted">Multiplicador activo:</span>
              <span className={`font-semibold ${newGamePlus ? 'text-accent' : 'text-muted'}`}>
                {newGamePlus ? 'New Game+ (x10)' : 'Juego Base (x1)'}
              </span>
            </div>
          </div>

          <div className="mt-4 pt-1">
            <span className="block text-[10px] uppercase tracking-widest text-muted">
              Valor Estimado Total de Venta
            </span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="font-mono text-3xl font-extrabold text-text tracking-tight">
                {formatNum(totalPrice)}
              </span>
              <span className="text-sm text-accent uppercase tracking-wider font-bold">
                Gold
              </span>
            </div>
          </div>

          <p className="text-[10px] text-muted italic mt-3 leading-tight">
            * Este total se basa en el **Precio Perfecto**. Si la popularidad baja o sube, el valor total fluctúa un ±25% respectivamente.
          </p>
        </div>
      </div>
    </div>
  );
};
