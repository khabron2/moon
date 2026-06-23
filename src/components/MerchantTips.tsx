import React, { useState } from 'react';
import { HelpCircle, ChevronRight, BookOpen, AlertCircle, Sparkles, ShoppingBag, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TipItemProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  isOpen: boolean;
  onToggle: () => void;
}

const TipItem: React.FC<TipItemProps> = ({ title, icon, children, isOpen, onToggle }) => {
  return (
    <div className="border border-[#2d3139] rounded-lg overflow-hidden bg-[#1e232b]">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-4 text-left hover:bg-[#242933] transition-colors focus:outline-none cursor-pointer"
      >
        <div className="flex items-center gap-3 min-w-0 pr-2">
          <div className="text-[#c5a059] shrink-0">
            {icon}
          </div>
          <span className="font-serif font-bold text-sm text-[#e0e0e0] truncate">
            {title}
          </span>
        </div>
        <ChevronRight className={`w-4 h-4 text-[#5a5a66] transition-transform duration-200 shrink-0 ${
          isOpen ? 'rotate-90 text-[#c5a059]' : ''
        }`} />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="p-4 pt-0 border-t border-[#2d3139]/40 text-xs text-[#e0e0e0]/90 leading-relaxed font-sans space-y-2.5">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const MerchantTips: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleSection = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="bg-[#161a21] border border-[#2d3139] rounded-xl p-5 shadow-lg relative overflow-hidden">
      <div className="flex items-center gap-2 mb-4">
        <BookOpen className="w-5 h-5 text-[#c5a059]" />
        <h2 className="font-serif font-bold text-lg text-[#f3e6c8]">
          Consejos del Mercader de Rynoka
        </h2>
      </div>

      <p className="text-xs text-[#5a5a66] mb-5 leading-relaxed">
        Aprende el arte del comercio de labios de los mercaderes más experimentados. Domina las leyes de la oferta, la demanda y las maldiciones dimensionales en Moonlighter.
      </p>

      <div className="space-y-3">
        {/* Qué es la popularidad */}
        <TipItem
          title="¿Qué es la popularidad de un objeto?"
          icon={<ShoppingBag className="w-4.5 h-4.5" />}
          isOpen={openIndex === 0}
          onToggle={() => toggleSection(0)}
        >
          <p>
            La popularidad representa la demanda actual del pueblo de Rynoka por un material específico. En Moonlighter se representa con el emoji de la cara que ponen los clientes al ver el precio en los mostradores:
          </p>
          <ul className="list-disc pl-4 space-y-1 my-2">
            <li>
              <strong className="text-emerald-400">Alta Popularidad (Cara muy alegre):</strong> Los clientes ansían el artículo. Puedes subir el precio hasta un <span className="font-bold text-emerald-400">+25%</span> sobre el original (de ahí el "Precio Alto" en este catálogo).
            </li>
            <li>
              <strong className="text-[#c5a059]">Normal (Cara sonriente):</strong> Demanda balanceada. Corresponde exactamente a nuestro <span className="font-bold text-[#c5a059]">Precio Perfecto</span> (Precio Base).
            </li>
            <li>
              <strong className="text-red-400">Baja Popularidad (Cara enojada o triste):</strong> Has saturado el mercado vendiendo demasiadas unidades seguidas. Los clientes rechazarán pagar el precio original, forzándote a bajarlo hasta un <span className="font-bold text-red-400">-25%</span> para poder darles salida.
            </li>
          </ul>
        </TipItem>

        {/* Cómo encontrar el precio perfecto */}
        <TipItem
          title="Cómo encontrar el Precio Perfecto en tu partida"
          icon={<Sparkles className="w-4.5 h-4.5" />}
          isOpen={openIndex === 1}
          onToggle={() => toggleSection(1)}
        >
          <p>
            Al registrar un objeto por primera vez en tu libreta, pon un número estimado. Observa los gestos de los aventureros al colocarse frente a tus vitrinas:
          </p>
          <ul className="list-decimal pl-4 space-y-1 my-2">
            <li>
              Si ponen una <strong>cara con corazones u ojos brillantes</strong>, es extremadamente barato. Duplica o triplica el precio de inmediato.
            </li>
            <li>
              Si muestran una <strong>cara triste o cansada</strong>, el precio es aceptable pero podría ser mayor. Súbelo ligeramente.
            </li>
            <li>
              Si muestran una <strong>cara de enfado rotundo</strong>, es excesivamente caro y se marcharán furiosos. Redúcelo a la mitad.
            </li>
            <li>
              El <strong>Precio Perfecto</strong> es aquel en el que sonríen felices pagando el mayor oro posible. Es el valor listado con color dorado en esta aplicación como "Perfecto".
            </li>
          </ul>
        </TipItem>

        {/* Cómo evitar romper objetos malditos */}
        <TipItem
          title="Cómo evitar romper objetos malditos"
          icon={<AlertCircle className="w-4.5 h-4.5 text-red-500" />}
          isOpen={openIndex === 2}
          onToggle={() => toggleSection(2)}
        >
          <p>
            Al explorar los pisos más profundos de las mazmorras, muchos objetos vendrán con maldiciones indicadas por flechas de dirección en sus iconos. Organizar tu mochila con cuidado evita accidentes desastrosos:
          </p>
          <ul className="list-disc pl-4 space-y-1.5 my-2">
            <li>
              <strong>Maldición de destrucción (Flechas apuntando a los lados):</strong> Al volver a Rynoka o al sufrir daños graves, el objeto destruirá cualquier cosa que esté en la ranura indicada por la flecha. Colócalo en los bordes de tu mochila.
            </li>
            <li>
              <strong>Eliminación al salir:</strong> Si mueres o huyes usando el amuleto normal, el botín maldito con este símbolo desaparecerá. Prioriza colocarlos en tu pecho o equipaje protegido, o úsalos en el catalizador.
            </li>
            <li>
              <strong>Maldición de clonación:</strong> Úsalas a tu favor. Al llegar a la superficie, copiarán el objeto de la casilla indicada, duplicando tus materiales más costosos.
            </li>
          </ul>
        </TipItem>

        {/* Cuándo vender al espejo */}
        <TipItem
          title="¿Cuándo vender al Espejo del Mercader?"
          icon={<Eye className="w-4.5 h-4.5" />}
          isOpen={openIndex === 3}
          onToggle={() => toggleSection(3)}
        >
          <p>
            El espejo en tu mochila es una herramienta mágica sumamente útil pero extremadamente ineficiente. Te permite canjear objetos por oro instantáneo al costo de una severa depreciación de su valor real de mercado.
          </p>
          <ul className="list-disc pl-4 space-y-1 my-2">
            <li>
              Procura vender al espejo solo objetos de valor muy bajo (enredaderas, piedras, raíces) que estén llenando ranuras valiosas de tu inventario en medio de una incursión larga.
            </li>
            <li>
              <strong>¡Regla de Oro!</strong> Nunca arrojes materiales de jefes, notas de historia ni objetos tecnológicos de gran calibre al espejo, ya que perderás más del 75% del oro neto que ganarías vendiéndolos en los mostradores.
            </li>
          </ul>
        </TipItem>

        {/* Estrategias para ganancias */}
        <TipItem
          title="Estrategia comercial para maximizar tus ingresos"
          icon={<ShoppingBag className="w-4.5 h-4.5" />}
          isOpen={openIndex === 4}
          onToggle={() => toggleSection(4)}
        >
          <p>
            Sigue estos tres pilares para convertirte en el mercader más rico del reino:
          </p>
          <ul className="list-decimal pl-4 space-y-1.5 my-2">
            <li>
              <strong>Decora tu tienda sabiamente:</strong> Invierte el oro excedente en cofres mejorados, alfombras que inciten a las propinas, o stands de seguridad que prevengan robos de ladrones astutos.
            </li>
            <li>
              <strong>No satures el mercado:</strong> Intercala la venta de tus materias primas. Si vendes 60 enredaderas seguidas, su precio caerá en picado por baja popularidad. Distribuye tus existencias u oferta pociones.
            </li>
            <li>
              <strong>Atrae a los clientes ricos:</strong> Conforme expandas la tienda, vendrán clientes con trajes elegantes o caballeros que pagarán extras considerables si un artículo escaso está correctamente expuesto.
            </li>
          </ul>
        </TipItem>
      </div>

      <div className="mt-4 p-3 rounded-lg bg-[#c5a059]/5 border border-[#c5a059]/15 text-[10px] text-[#f3e6c8]/80 leading-relaxed">
        <strong>¿Sabías qué?</strong> En el modo <strong>New Game+ (NG+)</strong> los aventureros locales tienen carteras inmensamente abultadas debido a la inflación dimensional. Multiplicar tu estrategia por x10 en este modo te otorgará millones de oro en un par de días exitosos.
      </div>
    </div>
  );
};
