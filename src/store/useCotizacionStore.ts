// useCotizacionStore.ts
import { create } from "zustand";
import { v4 as uuidv4 } from "uuid";
import { arrayMove } from "@dnd-kit/helpers";
import { persist, createJSONStorage } from "zustand/middleware";
import type { ItemListBlock, Seccion } from "../types/typeCotizacion";
import { useFormatoFinanciero } from "../hooks/useFormatoFinanciero";

export interface ModelCotizacion {
  id: string;
  metadata: {
    numero: string;
    fecha: string;
    razonSocial: string;
    ruc: string;
    direccion: string;
    contacto: string;
    lugarEntrega: string;
    tituloGeneral: string;
    version: string;
  };

  items: Seccion[];

  subtotalGeneral: number; // Suma de todos los subtotales de los items
  igv: number; // subtotalGeneral * 0.18
  totalGeneral: number; // subtotalGeneral + igv
  descripcionTotal: string; // descripcion narrativa del total general
  condicionesPago: {
    moneda: 'PEN' | 'USD';
    formaPago: 'CRÉDITO' | 'CONTADO';
    validez: string;
    tiempoEntrega: string;
    garantia: string;
  };
  adicional: string;
  activeId: string | null;
  setActiveId: (id: string | null) => void;
  moveItem: (activeId: string, overId: string) => void;
  // Modificado para aceptar la data de la plantilla
  addTemplateToQuote: (
    tipo: 1 | "header" | "item_list",
    overId: string | null,
    payload?: any,
  ) => void;
  removeItem: (id: string) => void;
  removeSectionTitle: (id: string) => void;
  updateItemContent: (id: string, newContent: string) => void;
  updateBlockItem: (
    bloqueId: string,
    itemId: string,
    field: string,
    value: any,
  ) => void;
  recalculateTotals: () => void;
  getCleanJson: () => any;
}

export const useCotizacionStore = create<ModelCotizacion>()(
  persist(
    (set, get) => ({
      id: uuidv4(),
      metadata: {
        fecha: new Date().toISOString(),
        numero: "",
        ruc: "",
        razonSocial: "",
        direccion: "",
        contacto: "",
        lugarEntrega: "",
        tituloGeneral: "",
        version: "1.0.0",
      },
      items: [], // Array de Secciones
      subtotalGeneral: 0,
      igv: 0,
      totalGeneral: 0,
      descripcionTotal: "",
      condicionesPago: {
        moneda: "USD",
        formaPago: "CRÉDITO",
        validez: "7 DÍAS",
        tiempoEntrega: "30 DÍAS",
        garantia: "12 MESES",
      },
      adicional: "",
      activeId: null,
      setActiveId: (id) => set({ activeId: id }),

      addTemplateToQuote: (tipo, overId, payload) =>
        set((state) => {
          const newId = uuidv4();

          // 1. Añadir Nueva Sección (Nivel 1)
          if (tipo === 1) {
            const nueva: Seccion = {
              id: newId,
              nivel: 1,
              titulo: "",
              elementos: [],
              parentId: null,
            };
            return { items: [...state.items, nueva] };
          }

          // 2. Añadir contenido a sección existente
          if (!overId) return state;

          const targetSectionId = overId.replace(
            /(header-root-|body-root-)/,
            "",
          );

          const newItems = state.items.map((seccion) => {
            if (seccion.id === targetSectionId) {
              if (tipo === "header") {
                return { ...seccion, titulo: payload?.text || "Nuevo Título" };
              }
              if (tipo === "item_list") {
                const nuevoBloque: ItemListBlock = {
                  id: newId,
                  parentId: seccion.id,
                  tipoBloque: "item_list",
                  // Convertimos el payload de la data simulada al formato del Store
                  items: payload
                    ? [
                        {
                          ...payload,
                          id: uuidv4(),
                          subtotal: payload.cantidad * payload.valorUnitario,
                        },
                      ]
                    : [],
                };
                return {
                  ...seccion,
                  elementos: [...seccion.elementos, nuevoBloque],
                };
              }
            }
            return seccion;
          });

          return { items: newItems };
        }),

      moveItem: (activeId, overId) =>
        set((state) => {
          // 1. Caso: Reordenar SECCIONES (Nivel 1)
          const activeSecIdx = state.items.findIndex((s) => s.id === activeId);
          const overSecIdx = state.items.findIndex((s) => s.id === overId);

          if (activeSecIdx !== -1 && overSecIdx !== -1) {
            return { items: arrayMove(state.items, activeSecIdx, overSecIdx) };
          }

          // 2. Caso: Movimiento de BLOQUES (ItemList)
          // Buscamos dónde está el bloque que estamos moviendo
          let activeBlock: any = null;
          let sourceSection = state.items.find((s) =>
            s.elementos.some((e) => e.id === activeId),
          );

          if (sourceSection) {
            activeBlock = sourceSection.elementos.find(
              (e) => e.id === activeId,
            );
          }

          if (!activeBlock || !sourceSection) return state;

          // Buscamos la sección de destino
          // El destino puede ser otro bloque u el "body" vacío de una sección
          let targetSection = state.items.find(
            (s) =>
              s.elementos.some((e) => e.id === overId) ||
              `body-root-${s.id}` === overId,
          );

          if (!targetSection) return state;

          // --- SUB-CASO A: Reordenamiento INTERNO (Misma sección) ---
          if (sourceSection.id === targetSection.id) {
            return {
              items: state.items.map((s) => {
                if (s.id === sourceSection.id) {
                  const oldIdx = s.elementos.findIndex(
                    (e) => e.id === activeId,
                  );
                  const newIdx = s.elementos.findIndex((e) => e.id === overId);
                  return {
                    ...s,
                    elementos: arrayMove(
                      s.elementos,
                      oldIdx,
                      newIdx === -1 ? oldIdx : newIdx,
                    ),
                  };
                }
                return s;
              }),
            };
          }

          // --- SUB-CASO B: Transferencia EXTERNA (Diferente sección) ---
          return {
            items: state.items.map((s) => {
              // Quitar de la sección de origen
              if (s.id === sourceSection.id) {
                return {
                  ...s,
                  elementos: s.elementos.filter((e) => e.id !== activeId),
                };
              }
              // Insertar en la sección de destino
              if (s.id === targetSection.id) {
                const overIdx = s.elementos.findIndex((e) => e.id === overId);
                const newElementos = [...s.elementos];

                if (overIdx === -1) {
                  newElementos.push(activeBlock); // Al final si es el body vacío
                } else {
                  newElementos.splice(overIdx, 0, activeBlock); // En la posición del otro bloque
                }

                return { ...s, elementos: newElementos };
              }
              return s;
            }),
          };
        }),

      updateItemContent: (id, newContent) =>
        set((state) => ({
          items: state.items.map((s) =>
            s.id === id ? { ...s, titulo: newContent } : s,
          ),
        })),

      removeItem: (id) =>
        set((state) => ({
          items: state.items
            .filter((s) => s.id !== id)
            .map((s) => ({
              ...s,
              elementos: s.elementos.filter((e) => e.id !== id),
            })),
        })),

      removeSectionTitle: (id) =>
        set((state) => ({
          items: state.items.map((seccion) =>
            seccion.id === id ? { ...seccion, titulo: "" } : seccion,
          ),
        })),

      updateBlockItem: (bloqueId, itemId, field, value) =>
        set((state) => ({
          items: state.items.map((seccion) => ({
            ...seccion,
            elementos: seccion.elementos.map((bloque) => {
              if (bloque.id === bloqueId) {
                return {
                  ...bloque,
                  items: bloque.items.map((item) => {
                    if (item.id === itemId) {
                      const updatedItem = { ...item, [field]: value };
                      // Recalcular subtotal del item individual
                      updatedItem.subtotal =
                        updatedItem.cantidad * updatedItem.valorUnitario;
                      return updatedItem;
                    }
                    return item;
                  }),
                };
              }
              return bloque;
            }),
          })),
        })),

      recalculateTotals: () => {
        const { items } = get();
        let subtotal = 0;
        items.forEach((s) =>
          s.elementos.forEach((b) =>
            b.items.forEach((i) => {
              subtotal += i.cantidad * i.valorUnitario;
            }),
          ),
        );
        set({
          subtotalGeneral: subtotal,
          igv: subtotal * 0.18,
          totalGeneral: subtotal * 1.18,
        });
      },

      getCleanJson: () => {
        const state = get();

        // Calculamos totales al vuelo para asegurar que el JSON siempre esté actualizado
        let subtotalGeneral = 0;

        const seccionesLimpias = state.items.map((seccion) => {
          const bloquesLimpios = seccion.elementos.map((bloque) => {
            const itemsLimpios = bloque.items.map((item) => {
              const itemSubtotal = item.cantidad * item.valorUnitario;
              subtotalGeneral += itemSubtotal;
              return {
                descripcion: item.descripcion,
                medida: item.medida,
                cantidad: item.cantidad,
                valorUnitario: item.valorUnitario,
                subtotal: itemSubtotal,
              };
            });

            return {
              tipo: bloque.tipoBloque,
              items: itemsLimpios,
            };
          });

          return {
            titulo: seccion.titulo,
            bloques: bloquesLimpios,
          };
        });
        const { convertirANarrativa } = useFormatoFinanciero();
        const totalCalculado = subtotalGeneral * 1.18;
        const moneda = state.condicionesPago.moneda;

        return {
          metadata: state.metadata,
          condicionesPago: state.condicionesPago,
          adicional: state.adicional,
          secciones: seccionesLimpias,
          totales: {
            subtotal: subtotalGeneral,
            igv: subtotalGeneral * 0.18,
            total: totalCalculado,
          },
          descripcionTotal: convertirANarrativa(totalCalculado, moneda),
        };
      },
    }),
    {
      name: "cotizacion-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        items: state.items,
        metadata: state.metadata,
      }),
    },
  ),
);
