interface TitleContentProps {
  id: number;
  text: string;
}

interface ItemDataProps {
  id: number;
  descripcion: string;
  medida: string;
  cantidad: number;
  valorUnitario: number;
}

// datos simulados

const TitleData: TitleContentProps[] = [
  { id: 1, text: "Servicio de Mantenimiento y Calibracion" },
  { id: 2, text: "Servicio de Instacion de Camaras" },
  { id: 3, text: "Mantenimiento de radios" },
];
const ItemData: ItemDataProps[] = [
    {id: 1, descripcion: "Camara bullet", medida: "unidad", cantidad: 1, valorUnitario: 100},
    {id: 2, descripcion: "Camara digital", medida: "unidad", cantidad: 1, valorUnitario: 200},
    {id: 3, descripcion: "Tablero digital", medida: "unidad", cantidad: 1, valorUnitario: 300}
];

export { TitleData, ItemData };
