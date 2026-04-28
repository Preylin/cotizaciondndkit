import { lazy, useState, Suspense } from "react";
import { DragDropProvider, type DragEndEvent } from "@dnd-kit/react";
import { SortableItem } from "./SortableItem";
import {
  TemplateItemBloque,
  TemplateItemHeader,
  TemplateItemItemList,
} from "./TemplateItem";
import { WorkspaceCanvas } from "./WorkspaceCanvas";
import { useCotizacionStore } from "../store/useCotizacionStore";
import { ItemData, TitleData } from "../data/data";
import { JsonPreview } from "./JsonPreview";

const ExportMenu = lazy(() => import("./ExportMenu").then(module => ({ default: module.ExportMenu })));


export const CotizacionBuilder = () => {
  const { items, moveItem, addTemplateToQuote, setActiveId } =
    useCotizacionStore();
  const [isOpen, setIsOpen] = useState(false);
  const [showJson, setShowJson] = useState(true); // Control para ocultar/mostrar
  const [showExport, setShowExport] = useState(false);

  const handleDragEnd = (event: DragEndEvent) => {
    const { operation } = event;
    const activeData = operation.source?.data;
    const activeId = operation.source?.id?.toString();
    const overId = operation.target?.id?.toString();

    if (!activeData || !overId || !activeId) return;

    // CASO A: Es una plantilla del Sidebar
    if (activeData.isTemplate) {
      const targetId = overId === "workspace-root" ? null : overId;
      addTemplateToQuote(activeData.nivel, targetId, activeData.payload);
      return;
    }

    // CASO B: Reordenamiento o Transferencia de Bloques
    if (activeId !== overId) {
      moveItem(activeId, overId);
      setActiveId(null);
    }
  };
  const renderTree = (parentId: string | null = null) => {
    const filteredItems = items.filter((item) => item.parentId === parentId);

    return filteredItems.map((item, index) => {
      const childrenNodes = renderTree(item.id);
      return (
        <SortableItem key={item.id} item={item} index={index}>
          {/* Si existen nodos hijos, se pasan aquí y SortableItem los pone en su 'body' */}
          {childrenNodes.length > 0 ? childrenNodes : null}
        </SortableItem>
      );
    });
  };

  return (
    <DragDropProvider
      onDragStart={(e) => setActiveId(String(e.operation.source?.id))}
      onDragEnd={handleDragEnd}
    >
      <div className="relative flex h-screen bg-slate-50 font-sans antialiased text-slate-900 overflow-hidden">
        {/* BOTÓN FLOTANTE: Ahora con más estilo */}
        {!isOpen && (
          <button
            onClick={() => setIsOpen(true)}
            className="absolute top-6 left-6 z-50 flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-full shadow-2xl hover:bg-slate-800 transition-all cursor-pointer border border-white/10"
          >
            <span className="text-lg">+</span>
            <span className="text-xs font-bold uppercase tracking-wider">
              Añadir
            </span>
          </button>
        )}

        {/* DRAWER: Con un gradiente sutil al final */}
        <div
          className={`fixed inset-y-0 left-0 z-40 w-72 bg-white border-r border-slate-200 shadow-2xl transition-transform duration-300 ease-out ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
        >
          <div className="flex flex-col h-full p-6">
            <div className="flex items-center justify-between mb-10">
              <h2 className="text-sm font-black text-slate-900 uppercase tracking-tighter italic">
                Library v1.0
              </h2>
              <button
                onClick={() => setIsOpen(false)}
                className="text-slate-300 hover:text-red-500 transition-colors cursor-pointer text-xl"
              >
                ×
              </button>
            </div>

            <div className="flex flex-col gap-6">
              <div>
                <h3 className="text-[10px] font-bold text-slate-400 uppercase mb-3">
                  Estructuras
                </h3>
                <TemplateItemBloque nivel={1} label="Bloque de Sección" />
              </div>

              <div>
                <h3 className="text-[10px] font-bold text-slate-400 uppercase mb-3">
                  Bloques de Contenido
                </h3>
                <div>TITULOS</div>
                {TitleData.map((item) => (
                  <TemplateItemHeader
                    key={item.id}
                    nivel="header"
                    label={item.text}
                    data={item}
                  />
                ))}
                <div>PRODUCTOS</div>
                {ItemData.map((item) => (
                  <TemplateItemItemList
                    key={item.id}
                    nivel="item_list"
                    label={item.descripcion}
                    data={item}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* MAIN: Espaciado optimizado */}
        <main className={`flex-1 p-8 transition-all duration-300 overflow-y-auto ${isOpen ? "ml-72" : "ml-0"}`}>
          <div className="max-w-4xl mx-auto">
            <header className="mb-12 flex justify-between items-end">
              <div>
                <h1 className="text-4xl font-black tracking-tighter text-slate-900 mb-2">
                  Editor de Estructura
                </h1>
                <div className="h-1 w-12 bg-blue-500 rounded-full"></div>
              </div>

              {/* BOTÓN PARA ACTIVAR EXPORTACIÓN */}
              <button
                onClick={() => setShowExport(!showExport)}
                className={`px-4 py-2 rounded-lg font-bold text-xs uppercase tracking-widest transition-all border ${
                  showExport 
                    ? "bg-red-50 border-red-200 text-red-600" 
                    : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                }`}
              >
                {showExport ? "Cerrar Exportar" : "🚀 Finalizar"}
              </button>
            </header>

            <WorkspaceCanvas isEmpty={items.length === 0}>
              <div className="space-y-1">{renderTree(null)}</div>
            </WorkspaceCanvas>
          </div>
        </main>

        <aside className={`transition-all duration-300 bg-slate-900 border-l border-white/10 ${
          showJson || showExport ? "w-96" : "w-0"
        } hidden xl:flex flex-col overflow-hidden`}>
          
          {/* Si showExport es true, cargamos el menú de PDF de forma perezosa */}
          {showExport && (
            <div className="flex-1 flex flex-col bg-white">
              <div className="p-4 bg-slate-50 border-b border-slate-200">
                <h2 className="font-bold text-slate-800 text-sm uppercase">Exportar Cotización</h2>
              </div>
              <Suspense fallback={<div className="p-8 text-center text-slate-400 text-xs">Cargando motor de PDF...</div>}>
                <ExportMenu />
              </Suspense>
              
              {/* Mini previsualización de datos que irán al PDF */}
              <div className="flex-1 overflow-hidden opacity-50 grayscale hover:grayscale-0 transition-all">
                <JsonPreview />
              </div>
            </div>
          )}

          {showJson && !showExport && <JsonPreview />}
        </aside>

        {/* Botón flotante para alternar vista JSON (Esquina inferior derecha) */}
        <div className="absolute bottom-6 right-6 flex gap-2">
          <button
            onClick={() => setShowJson(!showJson)}
            className={`p-3 rounded-full shadow-lg transition-all z-50 border ${
              showJson ? "bg-slate-900 text-white border-transparent" : "bg-white text-slate-600 border-slate-200"
            }`}
          >
            {showJson ? "🚫 JSON" : "👁️ JSON"}
          </button>
        </div>
      </div>
    </DragDropProvider>
  );
};
