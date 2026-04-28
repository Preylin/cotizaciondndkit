import { useSortable } from "@dnd-kit/react/sortable";
import { useCotizacionStore } from "../store/useCotizacionStore";
import type { Seccion, ItemListBlock } from "../types/typeCotizacion";

// Este componente ahora es para el TITULO de la sección (lo que llamas "header"), este contendrá el valor de titulo
export const HeaderModel = ({ item }: { item: Seccion }) => {
  const updateItemContent = useCotizacionStore(
    (state) => state.updateItemContent,
  );
  // Cambiamos la acción aquí:
  const removeSectionTitle = useCotizacionStore(
    (state) => state.removeSectionTitle,
  );

  return (
    <div className="group relative w-full flex items-center gap-2 py-1">
      <textarea
        value={item.titulo}
        onChange={(e) => updateItemContent(item.id, e.target.value)}
        className="flex-1 bg-transparent outline-none font-black text-xs uppercase tracking-[0.15em] text-slate-800 placeholder:text-slate-300 border-b border-transparent transition-colors"
        placeholder="TÍTULO DE SECCIÓN"
      />
      <button
        type="button"
        onClick={() => removeSectionTitle(item.id)} // Solo limpia el texto
        className="opacity-0 group-hover:opacity-100 p-1 text-slate-300 hover:text-red-500 transition-all cursor-pointer"
      >
        <svg
          width="14"
          height="14"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
};

// Este componente representa el bloque de "Lista de Items", este contendrá los valores de cada list-item
// components/Blocks.tsx
export const ItemListModel = ({
  bloque,
  index,
}: {
  bloque: ItemListBlock;
  index: number;
}) => {
  const { ref, handleRef } = useSortable({ id: bloque.id, index });
  const removeItem = useCotizacionStore((state) => state.removeItem);
  const updateBlockItem = useCotizacionStore((state) => state.updateBlockItem);

  return (
    <div
      ref={ref}
      className="group bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm mb-3"
    >
      {/* Header del Bloque */}
      <div className="flex items-center gap-2 p-2 bg-slate-50/80 border-b border-slate-100">
        <div
          ref={handleRef}
          className="cursor-grab text-slate-400 hover:text-slate-600 px-1"
        >
          ⠿
        </div>
        <div className="p-3 space-y-2">
          {bloque.items.map((item) => (
            <div key={item.id} className="grid grid-cols-12 gap-2 items-center">
              {/* Descripción */}
              <textarea
                className="col-span-5 text-xs font-medium text-slate-700 bg-transparent border-b border-transparent focus:border-blue-300 outline-none p-1"
                value={item.descripcion}
                onChange={(e) =>
                  updateBlockItem(
                    bloque.id,
                    item.id,
                    "descripcion",
                    e.target.value,
                  )
                }
              />
              {/* Medida */}
              <input
                className="col-span-2 text-[10px] text-slate-500 text-center uppercase bg-slate-50 border border-transparent focus:border-blue-200 rounded outline-none p-1"
                value={item.medida}
                onChange={(e) =>
                  updateBlockItem(bloque.id, item.id, "medida", e.target.value)
                }
              />
              {/* Cantidad */}
              <input
                type="number"
                className="col-span-1 text-xs text-center font-bold bg-transparent border-b border-transparent focus:border-blue-300 outline-none p-1"
                value={item.cantidad}
                onChange={(e) =>
                  updateBlockItem(
                    bloque.id,
                    item.id,
                    "cantidad",
                    Number(e.target.value),
                  )
                }
              />
              {/* Valor Unitario */}
              <div className="col-span-2 flex items-center">
                <span className="text-[10px] text-slate-400 mr-1">S/</span>
                <input
                  type="number"
                  className="w-full text-xs text-right bg-transparent border-b border-transparent focus:border-blue-300 outline-none p-1"
                  value={item.valorUnitario}
                  onChange={(e) =>
                    updateBlockItem(
                      bloque.id,
                      item.id,
                      "valorUnitario",
                      Number(e.target.value),
                    )
                  }
                />
              </div>
              {/* Subtotal (Solo lectura) */}
              <div className="col-span-2 text-xs font-black text-right text-blue-600 self-center pr-1">
                S/ {(item.cantidad * item.valorUnitario).toFixed(2)}
              </div>
            </div>
          ))}
        </div>
        <button
          onClick={() => removeItem(bloque.id)}
          className="ml-auto text-slate-300 hover:text-red-500 transition-colors cursor-pointer"
        >
          <svg
            width="14"
            height="14"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
};
