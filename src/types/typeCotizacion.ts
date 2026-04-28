export type TipoBloque = "header" | "item_list";

interface ItemCotizacion {
  id: string;
  descripcion: string;
  medida: string;
  cantidad: number;
  valorUnitario: number; // Precio sin IGV
  subtotal: number;      // cantidad * valorUnitario
}

export interface ItemListBlock {
  id: string;
  parentId: string;
  tipoBloque: "item_list";
  items: ItemCotizacion[];
}

export interface Seccion {
  id: string;
  parentId: string | null; // ID del ModelCotizacion
  nivel: 1 | "bloque";
  titulo: string;
  elementos: ItemListBlock[];
}
