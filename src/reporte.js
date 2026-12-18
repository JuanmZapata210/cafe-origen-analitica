const ventasDia1 = require("./datos");
const catalogo = require("./catalogo");
const { generarVentas } = require("./generador");
const {
  unidadesVendidas,
  ventaMayor,
  ticketPromedio,
  ventasPorCiudadM,
  topProductosPorValor,
  topProdValor,
  topProductosPorValorOrdenado,
  totalCiudadUnaPasada,
  clientesRecurrentesSet,
  comboRegalo,
  productoEstrellaPorCiudad,
  primerClienteUnico,
  mejorSemana,
  parMasCercano,
} = require("./analitica");

const ventasDiariasSept = [
  320, 410, 280, 390, 510, 620, 700, 300, 290, 450,
  480, 530, 610, 680, 350, 330, 420, 470, 560, 640,
  710, 380, 360, 440, 500, 590, 650, 720, 400, 370,
];

const argN = Number(process.argv[2]);
const esGenerado = Number.isInteger(argN) && argN > 0;
const ventas = esGenerado ? generarVentas(argN) : ventasDia1;

console.time("Tiempo total del reporte v1.0");
console.log("==============================================================");
console.log(`   REPORTE DE ANALÍTICA - CAFÉ ORIGEN v1.0 (${ventas.length} ventas)`);
console.log("==============================================================\n");

const totalDinero = ventas.reduce((acc, v) => acc + v.precio * v.cantidad, 0);
const totalUnidades = unidadesVendidas(ventas);

console.log("--- 1. INDICADORES GENERALES ---");
console.log("Total vendido       : $", totalDinero.toLocaleString("es-CO"));
console.log("Total unidades      :", totalUnidades);
console.log("Promedio por unidad : $", Math.round(ticketPromedio(totalUnidades, totalDinero)).toLocaleString("es-CO"));
console.log("Venta mayor         :", ventaMayor(ventas));
console.log("Total Medellín      : $", totalCiudadUnaPasada(ventas, "Medellín").toLocaleString("es-CO"));
console.log();

console.log("--- 2. AGRUPACIONES Y TOP 3 ---");
console.log("Total por ciudad ($):");
console.table(ventasPorCiudadM(ventas));
const ordenadosProd = Object.entries(topProductosPorValor(ventas)).sort((a, b) => b[1] - a[1]);
console.log("Top 3 productos por valor ($):");
console.table(topProductosPorValorOrdenado(topProdValor(ordenadosProd)));
console.log();

const recurrentes = clientesRecurrentesSet(ventas);
console.log("--- 3. ANÁLISIS COMERCIAL Y OPTIMIZACIONES ---");
console.log(
  "Clientes recurrentes (total):",
  recurrentes.length,
  esGenerado ? `(muestra: ${recurrentes.slice(0, 5).join(", ")}...)` : recurrentes
);
console.log("Primer cliente único (cupón):", primerClienteUnico(ventas));
console.log("Producto estrella por ciudad:");
console.table(productoEstrellaPorCiudad(ventas));
console.log("Combo regalo ($87.000)      :", comboRegalo(catalogo, 87000));
console.log("Mejor par presupuesto $100k :", parMasCercano(catalogo, 100000));
console.log("Mejor semana de septiembre  :", mejorSemana(ventasDiariasSept, 7));
console.log("\n==============================================================");
console.timeEnd("Tiempo total del reporte v1.0");