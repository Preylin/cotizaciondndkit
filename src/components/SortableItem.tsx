import { useSortable } from "@dnd-kit/react/sortable";
import { useCotizacionStore } from "../store/useCotizacionStore";
import type { Seccion } from "../types/typeCotizacion";
import { ContainerBody, ContainerHeader } from "./WorkspaceCanvas";
import { HeaderModel, ItemListModel } from "./Blocks";

export const SortableItem = ({
  item,
  index,
  children,
}: {
  item: Seccion;
  index: number;
  children?: React.ReactNode;
}) => {
  const { ref, handleRef, isDragging, isDropTarget } = useSortable({ id: item.id, index });
  const removeItem = useCotizacionStore((state) => state.removeItem);

  return (
    <div
      ref={ref}
      className={`relative rounded-xl border transition-all mb-4 bg-white border-orange-200 shadow-sm
        ${isDropTarget ? "ring-2 ring-red-500" : ""}
        ${isDragging ? "opacity-40" : "opacity-100"}`}
    >
      {/* BARRA SUPERIOR: Contiene el Drag Handle y la zona del Header */}
      <div className="flex items-center px-2 py-1 border-b border-red-200 gap-2">
        <button ref={handleRef} className="p-1 cursor-grab text-slate-300">
          ⠿
        </button>

        <div className="flex-1">
          {/* Si item.titulo tiene texto, mostramos el input. Si no, mostramos la zona drop */}
          <ContainerHeader sectionId={item.id} isEmpty={!item.titulo}>
            {item.titulo && <HeaderModel item={item} />}
          </ContainerHeader>
        </div>
        <button
          onClick={() => removeItem(item.id)}
          className="p-1 text-slate-300 hover:text-red-500"
        >
          <svg
            width="14"
            height="14"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>

      {/* CUERPO: Zona para las listas de ítems */}
      <div className="p-3">
        <ContainerBody
          sectionId={item.id}
          isEmpty={item.elementos.length === 0}
        >
          <div className="space-y-3">
            {item.elementos.map((bloque, index) => (
              <ItemListModel key={bloque.id} bloque={bloque} index={index} />
            ))}
            {children}
          </div>
        </ContainerBody>
      </div>
    </div>
  );
};
