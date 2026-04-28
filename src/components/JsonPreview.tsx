import { useCotizacionStore } from "../store/useCotizacionStore";
import { useMemo } from "react";

export const JsonPreview = () => {
  // 1. IMPORTANTE: Suscribirse a 'items' y 'metadata'
  // Esto obliga al componente a re-renderizarse cuando cambian
  const items = useCotizacionStore((state) => state.items);
  const metadata = useCotizacionStore((state) => state.metadata);
  const getCleanJson = useCotizacionStore((state) => state.getCleanJson);

  // 2. Memorizamos el JSON limpio para que solo se calcule si 'items' o 'metadata' cambian
  const cleanData = useMemo(() => {
    return getCleanJson();
  }, [items, metadata, getCleanJson]);

  return (
    <div className="h-full flex flex-col bg-[#0f172a] text-[#38bdf8] p-4 font-mono text-[10px] overflow-hidden border-l border-slate-800">
      <div className="flex items-center justify-between mb-4 border-b border-slate-700 pb-2">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-slate-400 font-bold uppercase tracking-tight">Estructura PDF (Limpia)</span>
        </div>
        <button 
          onClick={() => navigator.clipboard.writeText(JSON.stringify(cleanData, null, 2))}
          className="hover:bg-slate-700 px-2 py-1 rounded transition-colors text-slate-400"
        >
          Copiar
        </button>
      </div>
      
      <pre className="flex-1 overflow-auto custom-scrollbar whitespace-pre-wrap select-all">
        {JSON.stringify(cleanData, null, 2)}
      </pre>

      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #1e293b; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
      `}} />
    </div>
  );
};