import type { Seccion } from "../types/typeCotizacion";

export const calcularTotales = (cuerpo: Seccion[]) => {
  const subtotal = cuerpo.reduce((acc, seccion) => {
    return acc + seccion.elementos.reduce((subAcc, el) => {
      if (el.tipoBloque === "item_list") {
        return subAcc + el.items.reduce((itemAcc, item) => itemAcc + item.subtotal, 0);
      }
      return subAcc;
    }, 0);
  }, 0);

  return {
    subtotalGeneral: subtotal,
    igv: subtotal * 0.18,
    totalGeneral: subtotal * 1.18
  };
};