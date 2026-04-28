import { useDraggable } from "@dnd-kit/react";

//personalizacion de templates

interface Props {
    nivel: 1 | "header" | "item_list";
    label: string;
}

export const TemplateItemBloque = ({nivel, label}: Props) => {
    const {ref, handleRef, isDragging} = useDraggable({
        id: `template-${nivel}`,
        data: { isTemplate: true , nivel}
    });

    return (
        <div 
      ref={ref}
      className={`p-3 mb-3 rounded-lg border-2 border-dashed cursor-default transition-all
        ${isDragging ? "opacity-50 border-blue-500" : "border-slate-300 bg-white hover:border-slate-800"}`}
    >
      <div className="flex items-center gap-2">
        <div ref={handleRef} className="p-1 bg-slate-100 rounded cursor-grab">⠿</div>
        <span className="text-sm font-bold text-slate-700">{label}</span>
      </div>
    </div>
    )
}


// Agrega una prop 'data' a tus templates
export const TemplateItemHeader = ({ nivel, label, data }: Props & { data: any }) => {
  const { ref, handleRef, isDragging } = useDraggable({
    id: `template-header-${data.id}`, // ID único basado en la data
    data: { isTemplate: true, nivel, payload: data } // Pasamos el objeto completo
  });

  return (
    <div ref={ref} className={`p-3 mb-2 rounded-lg border-2 border-dashed transition-all cursor-default
      ${isDragging ? "opacity-50 border-blue-500" : "border-slate-200 bg-white hover:border-slate-400"}`}>
      <div className="flex items-center gap-2">
        <div ref={handleRef} className="p-1 bg-slate-100 rounded cursor-grab text-[10px]">⠿</div>
        <span className="text-xs font-medium text-slate-600 truncate">{label}</span>
      </div>
    </div>
  );
};

// Haz lo mismo para TemplateItemItemList...
export const TemplateItemItemList = ({ nivel, label, data }: Props & { data: any }) => {
  const { ref, handleRef, isDragging } = useDraggable({
    id: `template-item_list-${data.id}`,
    data: { isTemplate: true, nivel, payload: data }
  });

  return (
    <div ref={ref} className={`p-3 mb-2 rounded-lg border-2 border-dashed transition-all cursor-default
      ${isDragging ? "opacity-50 border-blue-500" : "border-slate-200 bg-white hover:border-slate-400"}`}>
      <div className="flex items-center gap-2">
        <div ref={handleRef} className="p-1 bg-slate-100 rounded cursor-grab text-[10px]">⠿</div>
        <span className="text-xs font-medium text-slate-600 truncate">{label}</span>
      </div>
    </div>
  );
};