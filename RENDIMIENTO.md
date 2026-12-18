# Informe de Rendimiento - Motor de Analítica Café Origen v1.0

## 1. Clasificación de funciones del motor (v0.1 y v0.2)

| Función | Qué hace | Tiempo | Espacio | Justificación | Medición ($n = 10.000$) |
| :--- | :--- | :---: | :---: | :--- | :--- |
| `primeraVenta` | Devuelve la primera venta | $O(1)$ | $O(1)$ | Acceso directo `ventas[0]`, sin ciclos. | 1 op |
| `valorVenta` | Calcula `precio * cantidad` | $O(1)$ | $O(1)$ | Una sola multiplicación. | 1 op |
| `totalVendido` | Suma el dinero total | $O(n)$ | $O(1)$ | Un ciclo `for...of` y un acumulador. | 10.000 ops |
| `unidadesVendidas` | Suma unidades válidas | $O(n)$ | $O(1)$ | Un ciclo `for...of` con condición y acumulador. | 20.000 ops |
| `ventaMayor` | Encuentra la venta más alta | $O(n)$ | $O(1)$ | Un ciclo `for...of` comparando contra `mayor`. | 20.000 ops |
| `ticketPromedio` | Divide total entre unidades | $O(1)$ | $O(1)$ | Una sola división. | 1 op |
| `ventasValidas` | Filtra `cantidad > 0` | $O(n)$ | $O(n)$ | `filter` recorre todo y crea un arreglo nuevo. | ~10.000 ops |
| `totalPorCiudad` / `ventasPorCiudadM` | Agrupa dinero por ciudad | $O(n)$ | $O(c)$ | Un recorrido; diccionario con $c$ ciudades. | 20.000 ops |
| `unidadesPorProducto` | Agrupa unidades por producto | $O(n)$ | $O(p)$ | Un recorrido; diccionario con $p$ productos. | ~20.000 ops |
| `topProductosPorValor` + orden | Top 3 productos por dinero | $O(n + p \log p)$ | $O(p)$ | Agrupa en $O(n)$ y ordena $p$ productos. | ~20.000 ops |
| `ventasDelDia` | Agrupa unidades por fecha | $O(n)$ | $O(d)$ | Un recorrido; diccionario con $d$ fechas. | ~20.000 ops |
| `totalCiudadCadena` | Total ciudad (cadena) | $O(n)$ | $O(n)$ | 4 recorridos y 3 arreglos intermedios. | [tu tiempo] ms |
| `totalCiudadUnaPasada` | Total ciudad (1 ciclo) | $O(n)$ | $O(1)$ | 1 recorrido, sin arreglos intermedios. | [tu tiempo] ms |
| `clientesRecurrentes` (original) | Clientes con > 1 compra | $O(n^2)$* | $O(n)$ | Ciclos anidados + `.includes()` interno. | [tu tiempo] ms |

*\*En el peor caso con muchos clientes repetidos, `.includes()` eleva el costo hacia $O(n^3)$.*

---

## 2. Proyección para 1.000.000 de ventas

A partir de las mediciones con $n = 10.000$ (un factor de crecimiento de $100\times$ en los datos):
- **Funciones $O(1)$**: instantáneas (< 1 ms).
- **Funciones $O(n)$ de una pasada** (`totalVendido`, `ventaMayor`, `totalPorCiudad`, `totalCiudadUnaPasada`): crecen $100\times$ respecto a 10.000 (~100–300 ms).
- **Funciones $O(n)$ con copias (`totalCiudadCadena`, `ventasValidas`)**: ~300–600 ms con alto consumo de RAM al duplicar el arreglo.
- **`clientesRecurrentes` original ($O(n^2)$)**: crece $10.000\times$ respecto a 10.000 → **[tu estimación en minutos/horas]**, volviendo inoperable el reporte.

---

## 3. Riesgos (de mayor a menor)

1. **Crítico — `clientesRecurrentes` ($O(n^2)$)**: colapsa el sistema con volúmenes de marketplace, bloqueando el hilo principal de Node.js durante minutos u horas.
2. **Medio — `totalCiudadCadena` ($O(n)$ espacio)**: crea 3 arreglos intermedios innecesarios en servidores con poca RAM.
3. **Bajo — Funciones $O(n)$ de una pasada**: escalan de forma estable y soportan 1.000.000 de registros en fracciones de segundo.

---

## 4. Plan de optimización (aplicado en v1.0)

- **Objetivo**: `clientesRecurrentes(ventas)`.
- **Trabajo repetido**: volvía a recorrer el resto del arreglo por cada venta y buscaba en `recurrentes` con `.includes()`.
- **Solución**: usar un diccionario de conteo (`Map`) o dos `Set` (`vistos` y `recurrentes`) para verificar en $O(1)$ si el cliente ya apareció, reduciendo el algoritmo a una sola pasada **$O(n)$**.

---

## 5. Nuevas funciones optimizadas (v1.0)

| Función | Qué hace | Tiempo | Espacio | Estrategia |
| :--- | :--- | :---: | :---: | :--- |
| `clientesRecurrentesSet` | Clientes con > 1 compra | $O(n)$ | $O(n)$ | Dos `Set` en una pasada |
| `clientesRecurrentesMap` | Clientes con > 1 compra | $O(n)$ | $O(n)$ | `Map` de frecuencias |
| `comboRegalo` | Par que suma valor exacto | $O(n)$ | $O(n)$ | `Map` de complementos |
| `productoEstrellaPorCiudad` | Más vendido por ciudad | $O(n)$ | $O(c \cdot p)$ | `Map` anidado de frecuencias |
| `primerClienteUnico` | Primer cliente con 1 compra | $O(n)$ | $O(n)$ | `Map` + 2 recorridos |
| `mejorSemana` | Mejor racha de $k$ días | $O(n)$ | $O(1)$ | Ventana deslizante |
| `parMasCercano` | Par más cercano a presupuesto | $O(n \log n)$ | $O(n)$ | Ordenamiento + dos punteros |

---

## 6. Comparación final: v0.1 vs. v1.0

| Volumen | Reporte v0.1 (con `clientesRecurrentes` $O(n^2)$) | Reporte v1.0 (optimizado) |
| :--- | :--- | :--- |
| 10.000 ventas | [tu tiempo v0.1] ms | [tu tiempo v1.0] ms |
| 100.000 ventas | Inviable (varios minutos) | [tu tiempo v1.0] ms (< 5 s) |