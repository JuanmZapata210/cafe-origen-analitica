// src/medir.js
const { generarVentas } = require("./generador");

// --- FUNCIONES INSTRUMENTADAS ---

// Complejidad constante: O(1)
function primeraVenta(ventas, contador) {
  contador.ops++; // 1 acceso directo al índice 0
  return ventas[0];
}

// Visita cada elemento 1 vez
function totalVendido(ventas, contador) {
  let total = 0;
  for (const venta of ventas) {
    contador.ops++; // Visita un elemento
    total += venta.precio * venta.cantidad;
  }
  return total;
}

// Visita cada elemento y hace 1 comparación por elemento
function ventaMayor(ventas, contador) {
  let mayor = ventas[0];
  for (const venta of ventas) {
    contador.ops++; // Visita un elemento
    contador.ops++; // Comparación en el if
    if (venta.cantidad * venta.precio > mayor.cantidad * mayor.precio) {
      mayor = venta;
    }
  }
  return mayor;
}

// Visita cada elemento y hace 1 comparación para ver si existe la ciudad
function totalPorCiudad(ventas, contador) {
  const resultado = {};
  for (const venta of ventas) {
    contador.ops++; // Visita un elemento
    contador.ops++; // Comparación para verificar si la clave existe
    if (!resultado[venta.ciudad]) {
      resultado[venta.ciudad] = 0;
    }
    resultado[venta.ciudad] += venta.precio * venta.cantidad;
  }
  return resultado;
}

// --- MEDICIÓN Y TABLA ---

const tamanos = [100, 1000, 10000, 100000];
const tablaResultados = [];

for (const n of tamanos) {
  const ventas = generarVentas(n);

  const cPrimera = { ops: 0 };
  primeraVenta(ventas, cPrimera);

  const cTotal = { ops: 0 };
  totalVendido(ventas, cTotal);

  const cMayor = { ops: 0 };
  ventaMayor(ventas, cMayor);

  const cCiudad = { ops: 0 };
  totalPorCiudad(ventas, cCiudad);

  tablaResultados.push({
    n,
    "primeraVenta (ops)": cPrimera.ops,
    "totalVendido (ops)": cTotal.ops,
    "ventaMayor (ops)": cMayor.ops,
    "totalPorCiudad (ops)": cCiudad.ops,
  });
}

console.log("=== MEDICIÓN DE OPERACIONES POR TAMAÑO DE ENTRADA (n) ===");
console.table(tablaResultados);

const ventasDia1 = require("./datos");
const {
  clientesRecurrentes,
  totalCiudadCadena,
  totalCiudadUnaPasada,
  clientesRecurrentesSet,
  clientesRecurrentesMap,
  comboRegalo,
  productoEstrellaPorCiudad,
  primerClienteUnico,
  mejorSemanaBruta,
  mejorSemana,
  parMasCercano,
} = require("./analitica");

console.log("\n=== MINI RETO 6: CLIENTES RECURRENTES ===");
console.log("Verificación Día 1 (debe ser C01, C02, C03):", clientesRecurrentes(ventasDia1));

const tamanosTiempo = [1000, 2000, 4000, 8000, 16000];
for (const n of tamanosTiempo) {
  const muestra = generarVentas(n);
  console.time(`clientesRecurrentes (n=${n})`);
  clientesRecurrentes(muestra);
  console.timeEnd(`clientesRecurrentes (n=${n})`);
}
console.log("\n=== MINI RETO 7: CADENA VS UNA PASADA (n=10.000) ===");
const muestra10k = generarVentas(10000);

console.time("totalCiudadCadena (10k)");
const resCadena = totalCiudadCadena(muestra10k, "Medellín");
console.timeEnd("totalCiudadCadena (10k)");

console.time("totalCiudadUnaPasada (10k)");
const resUnaPasada = totalCiudadUnaPasada(muestra10k, "Medellín");
console.timeEnd("totalCiudadUnaPasada (10k)");

console.log("¿Devuelven el mismo valor?:", resCadena === resUnaPasada, `($${resUnaPasada.toLocaleString("es-CO")})`);
console.log("\n=== MINI RETO 9: CLIENTES RECURRENTES (ORIGINAL VS SET VS MAP) ===");

function sonIgualesOrdenados(a, b) {
  const arrA = [...a].sort();
  const arrB = [...b].sort();
  return arrA.length === arrB.length && arrA.every((v, i) => v === arrB[i]);
}

// Verificación Día 1
const orig12 = clientesRecurrentes(ventasDia1);
const set12 = clientesRecurrentesSet(ventasDia1);
const map12 = clientesRecurrentesMap(ventasDia1);
console.log("¿Coinciden en Día 1?:", sonIgualesOrdenados(orig12, set12) && sonIgualesOrdenados(orig12, map12));

// Verificación 5.000 ventas
const muestra5k = generarVentas(5000);
const orig5k = clientesRecurrentes(muestra5k);
const set5k = clientesRecurrentesSet(muestra5k);
const map5k = clientesRecurrentesMap(muestra5k);
console.log("¿Coinciden en 5.000 ventas?:", sonIgualesOrdenados(orig5k, set5k) && sonIgualesOrdenados(orig5k, map5k));

// Medición de tiempos
for (const n of [1000, 10000, 100000]) {
  const muestra = generarVentas(n);
  console.log(`\n--- n = ${n} ---`);
  if (n <= 10000) {
    console.time("Original O(n²)");
    clientesRecurrentes(muestra);
    console.timeEnd("Original O(n²)");
  } else {
    console.log("Original O(n²): omitida por tiempo excesivo");
  }
  console.time("Set O(n)");
  clientesRecurrentesSet(muestra);
  console.timeEnd("Set O(n)");

  console.time("Map O(n)");
  clientesRecurrentesMap(muestra);
  console.timeEnd("Map O(n)");
}
const catalogo = require("./catalogo");

console.log("\n=== MINI RETO 10: COMBOS Y FRECUENCIAS ===");
console.log("Combo $87.000:", comboRegalo(catalogo, 87000));
console.log("Combo $61.000:", comboRegalo(catalogo, 61000));
console.log("Combo $50.000 (sin solución):", comboRegalo(catalogo, 50000));
console.log("Producto estrella por ciudad (Día 1):", productoEstrellaPorCiudad(ventasDia1));
console.log("Primer cliente único (Día 1, debe ser C04):", primerClienteUnico(ventasDia1));

console.log("\n=== MINI RETO 11: VENTANA DESLIZANTE Y DOS PUNTEROS ===");
const ventasDiarias = [
  320, 410, 280, 390, 510, 620, 700, 300, 290, 450,
  480, 530, 610, 680, 350, 330, 420, 470, 560, 640,
  710, 380, 360, 440, 500, 590, 650, 720, 400, 370,
];

console.log("Mejor semana septiembre (Bruta)  :", mejorSemanaBruta(ventasDiarias, 7));
console.log("Mejor semana septiembre (Ventana):", mejorSemana(ventasDiarias, 7));

const cienMilDias = Array.from({ length: 100000 }, () => Math.floor(Math.random() * 1000));
console.time("mejorSemanaBruta (100k, k=7)");
const rBruta = mejorSemanaBruta(cienMilDias, 7);
console.timeEnd("mejorSemanaBruta (100k, k=7)");

console.time("mejorSemana Ventana (100k, k=7)");
const rVentana = mejorSemana(cienMilDias, 7);
console.timeEnd("mejorSemana Ventana (100k, k=7)");
console.log("¿Coinciden en 100k días?:", rBruta.total === rVentana.total && rBruta.diaInicio === rVentana.diaInicio);

console.log("Presupuesto $100.000:", parMasCercano(catalogo, 100000));
console.log("Presupuesto $140.000:", parMasCercano(catalogo, 140000));
console.log("Presupuesto $40.000 :", parMasCercano(catalogo, 40000));