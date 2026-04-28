import { PDFDownloadLink } from '@react-pdf/renderer';
import { useCotizacionStore } from '../store/useCotizacionStore';
import { CotizacionPDF } from './CotizacionPDF';
import { useMemo } from 'react';

export const ExportMenu = () => {
  // 1. ESCUCHAMOS 'items' y 'metadata'
  // Al declarar estas constantes, React re-renderiza este componente 
  // cada vez que algo cambia en el store.
  const items = useCotizacionStore((state) => state.items);
  const metadata = useCotizacionStore((state) => state.metadata);
  const getCleanJson = useCotizacionStore((state) => state.getCleanJson);

  // 2. MEMORIZAMOS el documento
  // Esto evita que @react-pdf intente regenerar el PDF 60 veces por segundo 
  // mientras arrastras, pero garantiza que esté listo al soltar.
  const documentoListo = useMemo(() => {
    return <CotizacionPDF data={getCleanJson()} />;
  }, [items, metadata, getCleanJson]);

  return (
    <div className="flex flex-col gap-2 p-4 bg-white border-t border-slate-100 shadow-lg">
      <div className="flex justify-between text-[10px] text-slate-400 mb-1 px-1">
        <span>Estado: {items.length} secciones</span>
        <span>v.{metadata.version || 1}.0</span>
      </div>

      <PDFDownloadLink
        document={documentoListo}
        fileName={`COT-${metadata.razonSocial || 'CLIENTE'}-${new Date().getTime()}.pdf`}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white text-center py-3 px-4 rounded-xl font-bold transition-all shadow-md active:scale-95 flex items-center justify-center gap-2"
      >
        {({ loading, error }) => {
          if (error) return "Error al generar";
          return loading ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Preparando...
            </>
          ) : (
            "Descargar Cotización (PDF)"
          );
        }}
      </PDFDownloadLink>
    </div>
  );
};