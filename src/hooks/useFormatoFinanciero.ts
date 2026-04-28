import writtenNumber from 'written-number';

export type CodigoMoneda = 'PEN' | 'USD';

interface InfoMoneda {
  singular: string;
  plural: string;
}

export const useFormatoFinanciero = () => {
  const MONEDAS: Record<CodigoMoneda, InfoMoneda> = {
    PEN: { singular: 'SOL', plural: 'SOLES' },
    USD: { singular: 'DÓLAR AMERICANO', plural: 'DÓLARES AMERICANOS' }
  };

  const convertirANarrativa = (
    valor: number | string | undefined | null,
    codigoMoneda: CodigoMoneda = 'PEN'
  ): string => {
    if (valor === undefined || valor === null || valor === '') return "";

    const moneda = MONEDAS[codigoMoneda] || MONEDAS.PEN;
    
    // 1. Limpieza de número más robusta
    const numeroLimpio = typeof valor === 'string' 
      ? parseFloat(valor.replace(/,/g, '')) 
      : valor;

    if (isNaN(numeroLimpio)) return "MONTO INVÁLIDO";
    
    const valorAbsoluto = Math.abs(numeroLimpio);
    const parteEntera = Math.floor(valorAbsoluto);
    const parteDecimal = Math.round((valorAbsoluto - parteEntera) * 100);

    if (numeroLimpio === 0) return `CERO Y ${parteDecimal.toString().padStart(2, '0')}/100 ${moneda.plural}`;

    let textoEntero = "";
    try {
      // Manejo de la importación según el bundler (Vite/Webpack)
      const wn = (writtenNumber as any).default || writtenNumber;
      textoEntero = wn(parteEntera, { lang: 'es' });
    } catch (e) {
      return "ERROR DE CONVERSIÓN";
    }

    /**
     * REGLAS CRÍTICAS PARA MONEDA EN ESPAÑOL (Estándar SUNAT/Bancario)
     */
    
    // Caso especial: 1 -> "UN"
    if (parteEntera === 1) {
      textoEntero = "un";
    } 
    // Caso especial: terminar en "uno" (ej: 21, 31, 101) -> "UN"
    // Nota: "veintiuno" se convierte en "veintiún" usualmente, 
    // pero en facturación "veintiún" o "veintiún" es aceptable. "Ciento un" es vital.
    else if (textoEntero.endsWith(" uno")) {
      textoEntero = textoEntero.slice(0, -3) + "un";
    }
    else if (textoEntero === "veintiuno") {
       textoEntero = "veintiún";
    }

    // Caso especial: Millones (Si termina en "millón" o "millones", se añade "DE")
    // Ejemplo: "UN MILLÓN DE SOLES" vs "UN MILLÓN DOSCIENTOS SOLES"
    let conectorMillon = "";
    if (parteEntera > 0 && parteEntera % 1000000 === 0) {
      conectorMillon = " DE";
    }

    const centavosFormateados = parteDecimal.toString().padStart(2, '0');
    
    // En Perú se usa preferentemente "Y XX/100" o "CON XX/100"
    return `${textoEntero}${conectorMillon} Y ${centavosFormateados}/100 ${moneda.plural}`.toUpperCase();
  };

  return { convertirANarrativa };
};