import { useDroppable } from "@dnd-kit/react";

export const WorkspaceCanvas = ({
  children,
  isEmpty,
}: {
  children: React.ReactNode;
  isEmpty: boolean;
}) => {
  const { ref, isDropTarget } = useDroppable({ id: "workspace-root" });

  return (
    <div
      ref={ref}
      className={`
        min-h-150 w-full rounded-3xl p-10 transition-all duration-500
        ${isDropTarget ? "bg-blue-50/50 border-2 border-blue-300 ring-4 ring-blue-100" : "bg-white border border-slate-200 shadow-inner"}
      `}
      style={{
        backgroundImage: "radial-gradient(#e2e8f0 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    >
      {isEmpty ? (
        <div className="flex flex-col items-center justify-center h-full text-slate-400 space-y-4">
          <div className="p-4 bg-slate-50 rounded-full italic text-xs">
            Empieza arrastrando una Sección
          </div>
        </div>
      ) : (
        children
      )}
    </div>
  );
};

// Zona para el Header (Título)
export const ContainerHeader = ({
  sectionId,
  children,
  isEmpty,
}: {
  sectionId: string;
  children: React.ReactNode;
  isEmpty: boolean;
}) => {
  const { ref, isDropTarget } = useDroppable({
    id: `header-root-${sectionId}`,
    data: { type: "header-slot", sectionId },
  });

  return (
    <div
      ref={ref}
      className={`w-full min-h-7.5 rounded-md transition-all ${isDropTarget ? "bg-orange-200 ring-2 ring-blue-200" : ""}`}
    >
      {isEmpty ? (
        <div className="text-[10px] text-slate-300 italic p-1">
          Suelta el Header aquí...
        </div>
      ) : (
        children
      )}
    </div>
  );
};

// Zona para el Body (Item Lists)
export const ContainerBody = ({
  sectionId,
  children,
  isEmpty,
}: {
  sectionId: string;
  children: React.ReactNode;
  isEmpty: boolean;
}) => {
  // El ID debe ser consistente con lo que busca moveItem en el store
  const { ref, isDropTarget } = useDroppable({
    id: `body-root-${sectionId}`,
    data: {
      type: "body-slot",
      sectionId,
    },
  });

  return (
    <div
      ref={ref}
      id={`body-root-${sectionId}`} // Añadimos el ID al DOM
      className={`w-full min-h-15 mt-2 rounded-xl transition-all pb-3 flex flex-col gap-2
        ${isDropTarget ? "bg-green-100 ring-2 ring-blue-200 border-green-300" : "border-transparent"}`}
    >
      {isEmpty ? (
        <div className="flex-1 py-8 flex items-center justify-center border-2 border-dashed border-slate-100 rounded-lg bg-slate-50/30">
          <span className="text-[10px] text-slate-300 font-black uppercase tracking-[0.2em]">
            Arrastra contenido aquí
          </span>
        </div>
      ) : (
        /* El contenedor de children debe permitir el flujo normal de bloques */
        <div className="flex flex-col gap-1">{children}</div>
      )}
    </div>
  );
};
