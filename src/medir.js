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