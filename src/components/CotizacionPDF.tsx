import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Font,
  Image,
} from "@react-pdf/renderer";
import isoToDDMMYYYY from "../hooks/fecha";

// Registro de fuente para un acabado profesional
Font.register({
  family: "Inter",
  src: "https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKbxmcTlE.ttf",
});

const styles = StyleSheet.create({
  page: {
    display: "flex",
    paddingVertical: 35, // Aumentado para dar espacio al footer
    paddingLeft: 35,
    paddingRight: 15,
    fontSize: 7,
    fontFamily: "Helvetica",
    color: "#031926",
    flexDirection: "column",
  },
  body: {
    display: "flex",
    flexDirection: "column",
    gap: 2,
  },
  logo: {
    display: "flex",
    flexDirection: "row",
  },
  logo1: {
    width: "25%",
    justifyContent: "flex-start",
    alignItems: "center",
  },
  imagenFirma: {
    width: "25%",
    padding: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  logoImagen: {
    maxWidth: "100%", // Ocupa todo el ancho de logo1
    maxHeight: "100%", // Ocupa todo el alto de logo1
    objectFit: "contain", // Mantiene la proporción sin recortar
  },
  logo2: {
    width: "50%",
    padding: 6,
    textAlign: "center",
    justifyContent: "center",
  },
  logo3: {
    width: "25%",
    padding: 6,
    textAlign: "center",
    justifyContent: "center",
    backgroundColor: "#285E72",
    borderRadius: 2,
  },
  companyName: { fontSize: 11, fontWeight: "bold", color: "#000" },
  docTitle: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#FFF",
    marginBottom: 2,
  },

  clienteInfo: {
    display: "flex",
    flexDirection: "column",
    paddingVertical: 4,
    gap: 4,
  },
  cliente: {
    display: "flex",
    flexDirection: "row",
    paddingHorizontal: 2,
    gap: 2,
    width: "auto",
  },
  clientePart1: {
    width: "60%",
    display: "flex",
    flexDirection: "column",
    gap: 4,
  },
  clientePartElementos: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "flex-start",
    width: "auto",
  },
  clientePart2: {
    width: "40%",
    display: "flex",
    flexDirection: "column",
    gap: 4,
  },
  lugarEntrega: {
    paddingHorizontal: 2,
    display: "flex",
    flexDirection: "row",
  },

  condicionesDePago: {
    display: "flex",
    flexDirection: "row",
    backgroundColor: "#F4E9CD",
    borderRadius: 2,
    width: "auto",
  },
  condicionCol: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "flex-start",
    padding: 4,
    gap: 2,
    textAlign: "center",
  },
  labelBold: {
    fontWeight: "bold",
    color: "#2A4557",
  },

  tituloGeneral: {
    padding: 6,
    textAlign: "center",
    fontWeight: "bold",
    backgroundColor: "#9DBEBB",
    borderRadius: 2,
  },

  section: { marginTop: 0 },
  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#285E72",
    borderTopLeftRadius: 2,
    borderTopRightRadius: 2,
    fontWeight: "bold",
    color: "#FFF",
    minHeight: 18,
    alignItems: "center",
    borderColor: "#e2e8f0",
  },
  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 0.5,
    borderBottomColor: "#cbd5e1",
    minHeight: 18,
    alignItems: "center",
    fontSize: 6.5,
  },
  colItem: { width: "5%", textAlign: "center" },
  colDesc: { width: "63%", paddingVertical: 3, lineHeight: 0.4 },
  colMed: { width: "7%", textAlign: "center" },
  colCant: { width: "7%", textAlign: "center" },
  colPrice: { width: "8%", textAlign: "right", paddingRight: 5 },
  colTotal: { width: "10%", textAlign: "right", paddingRight: 5 },

  firmaTotal: {
    display: "flex",
    flexDirection: "row",
  },
  firma: {
    width: "70%",
    padding: 6,
    justifyContent: "flex-end",
    alignItems: "center",
  },
  lineaFirma: {
    borderTopWidth: 1,
    borderColor: "#e2e8f0",
    width: "60%",
    marginTop: 1,
  },

  totalsArea: { width: "30%" },
  totalLine: {
    display: "flex",
    flexDirection: "row",
    width: "auto",
  },
  widthLine1: { width: "40%", textAlign: "left" },
  widthLine2: { width: "10%", textAlign: "center" },
  widthLine3: { width: "50%", textAlign: "right" },
  totalBold: {
    color: "#fff",
    borderTopWidth: 1,
    borderColor: "#fff",
    paddingTop: 4,
  },
  descripcionTotal: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "flex-end",
    gap: 2,
    padding: 5,
    backgroundColor: "#F4E9CD",
    borderRadius: 2,
  },
  informacionAdicional: {
    padding: 8,
  },
  informacionNumerosCuenta: {
    padding: 8,
    borderTopWidth: 1,
    borderColor: "#e2e8f0",
    backgroundColor: "#ffffff",
  },
  fontTexto: { overflow: "hidden" },
  cuentasGrid: {
    flexDirection: "row",
    marginTop: 4,
    gap: 20, // Espacio entre columnas de bancos
  },
  cuentaItem: {
    flexDirection: "column",
    flex: 1,
  },
  webInfo: {
    marginTop: 8,
    paddingTop: 4,
    borderTopWidth: 0.5,
    borderTopColor: "#e2e8f0",
    fontSize: 7,
    color: "#64748b",
    fontStyle: "italic",
  },

  pageNumber: {
    position: "absolute",
    fontSize: 7,
    bottom: 20,
    right: 15,
    color: "#94a3b8",
  },
});

export const CotizacionPDF = ({ data }: { data: any }) => {
  return (
    <Document title={`Cotización - ${data.metadata?.razonSocial || "InnovaT"}`}>
      <Page size="A4" style={styles.page}>
        <View style={styles.body}>
          {/* Cabecera - wrap={false} evita que se parta entre páginas */}
          <View style={styles.logo} wrap={false}>
            <View style={styles.logo1}>
              <Image src="/logo.png" style={styles.logoImagen} />
            </View>
            <View style={styles.logo2}>
              <Text style={styles.companyName}>INNOVA-T E.I.R.L.</Text>
              <Text style={{ fontSize: 8 }}>RUC: 20482181997</Text>
              <Text style={{ fontSize: 7, marginTop: 2 }}>
                Calle Wilfredo Torres Mz.F Lt.10 Int.A1 - Urb. Miraflores
              </Text>
              <Text style={{ fontSize: 7 }}>
                ventas@innovat.com.pe | +51 985211840
              </Text>
            </View>
            <View style={styles.logo3}>
              <Text style={styles.docTitle}>COTIZACIÓN</Text>
              <Text style={{ fontWeight: "bold", color: "#FFF", fontSize: 8}}>
                N° CE01 - {data.metadata?.numero || "0001"}
              </Text>
              <Text style={{ fontSize: 8, marginTop: 4, color: "#FFF" }}>
                Fecha: {isoToDDMMYYYY(data.metadata?.fecha)}
              </Text>
            </View>
          </View>

          {/* Información de cliente */}
          <View style={styles.clienteInfo} wrap={false}>
            <View style={styles.cliente}>
              <View style={styles.clientePart1}>
                <View style={[styles.clientePartElementos]}>
                  <Text style={[styles.labelBold, { width: "10.5%" }]}>
                    CLIENTE:
                  </Text>
                  <Text style={[styles.fontTexto, { width: "89.5%" }]}>
                    {data.metadata?.razonSocial?.toUpperCase() || "---"}
                  </Text>
                </View>
                <View style={styles.clientePartElementos}>
                  <Text style={[styles.labelBold, { width: "14%" }]}>
                    DIR. FISCAL:
                  </Text>
                  <Text style={[styles.fontTexto, { width: "86%" }]}>
                    {data.metadata?.direccion?.toUpperCase() || "---"}
                  </Text>
                </View>
              </View>
              <View style={styles.clientePart2}>
                <View style={styles.clientePartElementos}>
                  <Text style={[styles.labelBold, { width: "8.5%" }]}>
                    RUC:
                  </Text>
                  <Text style={[styles.fontTexto, { width: "91.5%" }]}>
                    {data.metadata?.ruc?.toUpperCase() || "---"}
                  </Text>
                </View>
                <View style={styles.clientePartElementos}>
                  <Text style={[styles.labelBold, { width: "22%" }]}>
                    ATENCIÓN A:
                  </Text>
                  <Text style={[styles.fontTexto, { width: "78%" }]}>
                    {data.metadata?.contacto?.toUpperCase() || "---"}
                  </Text>
                </View>
              </View>
            </View>
            <View style={styles.lugarEntrega}>
              <Text style={[styles.labelBold, { width: "14%" }]}>
                LUGAR DE ENTREGA:
              </Text>
              <Text style={[styles.fontTexto, { width: "86%" }]}>
                {data.metadata?.lugarEntrega?.toUpperCase() || "---"}
              </Text>
            </View>
          </View>

          {/* Condiciones comerciales */}
          <View style={styles.condicionesDePago} wrap={false}>
            <View style={[styles.condicionCol, { width: "20%" }]}>
              <Text style={styles.labelBold}>MONEDA:</Text>
              <Text style={styles.fontTexto}>
                {data.condicionesPago?.moneda === "USD" ? "Dólares (USD)" : "Soles (S/)"}
              </Text>
            </View>
            <View style={[styles.condicionCol, { width: "26%" }]}>
              <Text style={styles.labelBold}>FORMA DE PAGO:</Text>
              <Text style={styles.fontTexto}>
                {data.condicionesPago?.formaPago?.toUpperCase() || "---"}
              </Text>
            </View>
            <View style={[styles.condicionCol, { width: "18%" }]}>
              <Text style={styles.labelBold}>VALIDEZ:</Text>
              <Text style={styles.fontTexto}>
                {data.condicionesPago?.validez?.toUpperCase() || "---"}
              </Text>
            </View>
            <View style={[styles.condicionCol, { width: "18%" }]}>
              <Text style={styles.labelBold}>ENTREGA:</Text>
              <Text style={styles.fontTexto}>
                {data.condicionesPago?.tiempoEntrega?.toUpperCase() || "---"}
              </Text>
            </View>
            <View style={[styles.condicionCol, { width: "18%" }]}>
              <Text style={styles.labelBold}>GARANTÍA:</Text>
              <Text style={styles.fontTexto}>
                {data.condicionesPago?.garantia?.toUpperCase() || "---"}
              </Text>
            </View>
          </View>

          {/* Titulo del servicio */}
          <View style={styles.tituloGeneral} wrap={false}>
            <Text>
              {data.metadata?.tituloGeneral?.toUpperCase() ||
                "SOLICITUD DE COTIZACIÓN DE BIENES / SERVICIOS"}
            </Text>
          </View>
          <View>
            {/* Encabezado de Tabla - fixed permite que se repita en cada página si la tabla sigue */}
            <View style={styles.tableHeader}>
              <Text style={styles.colItem}>ITEM</Text>
              <Text style={[styles.colDesc, { textAlign: "center" }]}>
                DESCRIPCIÓN
              </Text>
              <Text style={styles.colMed}>U.M</Text>
              <Text style={styles.colCant}>CANT.</Text>
              <Text style={styles.colPrice}>V. UNIT</Text>
              <Text style={styles.colTotal}>V. TOTAL</Text>
            </View>

            {data.secciones.map((seccion: any, sIdx: number) => {
              const sectionNum = sIdx + 1;
              let globalItemInSection = 0; // Contador para 1.1, 1.2...

              return (
                <View key={sIdx} style={styles.section}>
                  {/* Título de Sección (Nivel 1) */}
                  {seccion.titulo && (
                    <View
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        fontSize: 6.5,
                        fontWeight: "bold",
                        backgroundColor: "#f1f5f9",
                        padding: 4,
                        width: "auto",
                      }}
                      wrap={false}
                    >
                      <Text style={{ width: "3%", textAlign: "center" }}>
                        {sectionNum}.
                      </Text>
                      <Text style={{ width: "97%" }} wrap={false}>
                        {seccion.titulo.toUpperCase()}
                      </Text>
                    </View>
                  )}

                  {seccion.bloques.map((bloque: any) => {
                    return bloque.items.map((item: any) => {
                      globalItemInSection++;
                      // Formato: "1.1", "1.2" ... "2.1", "2.2"
                      const itemHierarchy = `${sectionNum}.${globalItemInSection}`;

                      return (
                        <View
                          key={item.id}
                          style={styles.tableRow}
                          wrap={false}
                        >
                          <Text style={styles.colItem}>{itemHierarchy}</Text>
                          <Text style={styles.colDesc}>{item.descripcion}</Text>
                          <Text style={styles.colMed}>{item.medida}</Text>
                          <Text style={styles.colCant}>{item.cantidad}</Text>
                          <Text style={styles.colPrice}>
                            {item.valorUnitario.toLocaleString("en-US", {
                              minimumFractionDigits: 2,
                            })}
                          </Text>
                          <Text style={styles.colTotal}>
                            {item.subtotal.toLocaleString("en-US", {
                              minimumFractionDigits: 2,
                            })}
                          </Text>
                        </View>
                      );
                    });
                  })}
                </View>
              );
            })}
          </View>

          {/* Totales y Firma - wrap={false} para que no se separen los totales de la firma */}
          <View style={styles.firmaTotal} wrap={false}>
            <View style={styles.firma}>
              <View style={styles.imagenFirma}>
                <Image src="/firma.png" style={styles.logoImagen} />
              </View>
            </View>
            <View style={[styles.totalsArea, {}]}>
              <View
                style={{
                  display: "flex",
                  flexDirection: "column",
                  paddingVertical: 4,
                  paddingLeft: 4,
                  paddingRight: 2,
                  borderRadius: 2,
                  backgroundColor: "#285E72",
                  color: "#FFF",
                  fontWeight: "bold",
                  gap: 4,
                }}
              >
                <View style={[styles.totalLine]}>
                  <Text style={styles.widthLine1}>SUBTOTAL:</Text>
                  <Text style={styles.widthLine2}>
                    {data.condicionesPago?.moneda === "USD" ? "USD" : "S/"}
                  </Text>
                  <Text style={styles.widthLine3}>
                    {data.totales.subtotal.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                    })}
                  </Text>
                </View>
                <View style={[styles.totalLine]}>
                  <Text style={styles.widthLine1}>IGV (18%):</Text>
                  <Text style={styles.widthLine2}>
                    {data.condicionesPago?.moneda === "USD" ? "USD" : "S/"}
                  </Text>
                  <Text style={styles.widthLine3}>
                    {data.totales.igv.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                    })}
                  </Text>
                </View>
                <View
                  style={[
                    styles.totalLine,
                    styles.totalBold,
                    { marginBottom: 2 },
                  ]}
                >
                  <Text style={styles.widthLine1}>TOTAL:</Text>
                  <Text style={styles.widthLine2}>
                    {data.condicionesPago?.moneda === "USD" ? "USD" : "S/"}
                  </Text>
                  <Text style={styles.widthLine3}>
                    {data.totales.total.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                    })}
                  </Text>
                </View>
              </View>
            </View>
          </View>

          {/* Monto en Letras */}
          <View style={styles.descripcionTotal} wrap={false}>
            <Text style={[styles.labelBold, {}]}>SON:</Text>
            <Text>
              {data.descripcionTotal || "Aqui esta la descripcion del total"}
            </Text>
          </View>

          {/* Notas finales */}
          <View style={styles.informacionAdicional} wrap={false}>
            <Text style={styles.labelBold}>OBSERVACIONES Y NOTAS:</Text>
            <View style={{ paddingLeft: 2 }}>
              <Text style={{ fontSize: 7, marginTop: 4, lineHeight: 1.4 }}>
                {data.adicional ||
                  "Ninguna observación o nota adicional"}
              </Text>
            </View>
          </View>

          {/* Número de cuentas */}
          {/* Sección de Cuentas Bancarias */}
          <View style={styles.informacionNumerosCuenta} wrap={false}>
            <Text style={styles.labelBold}>DEPÓSITOS Y TRANSFERENCIAS:</Text>

            <View style={styles.cuentasGrid}>
              {/* Columna BCP */}
              <View>
                <Text
                  style={{ fontWeight: "bold", fontSize: 7, color: "#0f172a" }}
                >
                  BCP (Innova-T E.I.R.L.)
                </Text>
              </View>
              <View style={styles.cuentaItem}>
                <Text style={{ fontSize: 7, marginTop: 2 }}>
                  Soles: 191-XXXXXXXX-X-XX
                </Text>
                <Text style={{ fontSize: 7 }}>CCI: 002-191-XXXXXXXXXX-XX</Text>
              </View>

              {/* Columna BCP Dólares o Segundo Banco */}
              <View style={styles.cuentaItem}>
                <Text style={{ fontSize: 7, marginTop: 2 }}>
                  Dólares: 191-XXXXXXXX-X-XX
                </Text>
                <Text style={{ fontSize: 7 }}>CCI: 002-191-XXXXXXXXXX-XX</Text>
              </View>
            </View>

            {/* Pie de la sección de cuentas */}
            <View style={styles.webInfo}>
              <Text>
                Para conocer más sobre de nuestros productos o servicios
                visitenos en www.innovat.com.pe
              </Text>
            </View>
          </View>
        </View>
        {/* Numeración de páginas - fixed es obligatorio aquí */}
        <Text
          style={styles.pageNumber}
          render={({ pageNumber, totalPages }) =>
            `Página ${pageNumber} de ${totalPages}`
          }
          fixed
        />
      </Page>
    </Document>
  );
};
