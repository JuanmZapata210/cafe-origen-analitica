# Café Origen 

Motor de analítica de ventas en JavaScript (Node.js) desarrollado para **Café Origen**. Permite calcular indicadores comerciales, agrupar ventas, generar rankings y evaluar el rendimiento temporal y espacial (notación Big O) de cada algoritmo ante grandes volúmenes de datos.

---

## Estructura del proyecto

```text
cafe-origen-analitica/
├── src/
│   ├── datos.js        # Muestra inicial de 12 ventas (Día 1)
│   ├── analitica.js    # Funciones del motor (indicadores, agrupaciones, clientes recurrentes)
│   ├── reporte.js      # Reporte por consola y verificación de inmutabilidad (v0.1)
│   ├── generador.js    # Generador aleatorio de n ventas con la estructura oficial
│   └── medir.js        # Instrumentación de operaciones, tiempos y comparativas (v0.2)
├── RENDIMIENTO.md      # Informe técnico de complejidad Big O, proyecciones y riesgos
├── BITACORA.md         # Registro de hallazgos, trazas, predicciones y decisiones
└── README.md           # Documentación principal del proyecto
```

---

## Requisitos y ejecución

- **Node.js** instalado (v18 o superior recomendado).

Clona el repositorio y ejecuta los scripts desde la raíz del proyecto:

```bash
# Ejecutar el reporte de analítica sobre la muestra base (v0.1)
node src/reporte.js

# Ejecutar las mediciones de operaciones, tiempos y comparación de memoria (v0.2)
node src/medir.js
```

---

## Funcionalidades implementadas

### v0.1 — Motor base de analítica (Día 1)
- **Indicadores básicos:** valor por venta (`valorVenta`), total vendido (`totalVendido`), unidades vendidas válidas (`unidadesVendidas`), venta de mayor valor (`ventaMayor`) y promedio por unidad (`ticketPromedio`).
- **Filtros y normalización:** exclusión de ventas con `cantidad: 0` (`ventasValidas`) y búsqueda por ciudad insensible a mayúsculas y tildes (`ventasPorCiudad`).
- **Agrupaciones y rankings:** total por ciudad (`ventasPorCiudadM`), unidades por producto (`unidadesPorProducto`), unidades por fecha (`ventasDelDia`) y Top 3 de productos por valor sin mutar el arreglo original.

### v0.2 — Análisis de algoritmos y rendimiento (Día 2)
- **Generador de datos (`generarVentas`):** produce historiales aleatorios de `n` ventas (desde 100 hasta 100.000+) manteniendo el esquema original.
- **Medición de operaciones:** conteo por referencia para verificar empíricamente funciones `O(1)` y `O(n)`.
- **Diagnóstico cuadrático:** análisis y medición de tiempos de `clientesRecurrentes` (`O(n²)`) y estimación de su comportamiento a escala de marketplace (1.000.000 de ventas).
- **Tiempo vs. memoria:** comparación entre cadena de métodos (`totalCiudadCadena`, `O(n)` espacio) y recorrido único (`totalCiudadUnaPasada`, `O(1)` espacio).

---

## Resumen de rendimiento

El análisis completo de complejidad temporal, complejidad espacial, proyecciones a 1.000.000 de registros y plan de optimización se encuentra documentado en [`RENDIMIENTO.md`](./RENDIMIENTO.md).

- **Punto crítico detectado:** `clientesRecurrentes` presenta complejidad `O(n²)` por ciclos anidados y un costo adicional por el uso de `.includes()`. Será optimizada a `O(n)` en la siguiente iteración (v0.3 / Día 3).
- **Decisión de diseño:** se adopta `totalCiudadUnaPasada` sobre la cadena de métodos para evitar la creación de 3 arreglos intermedios en memoria.

---

## Autor

**Juan Manuel Zapata Serna**  
GitHub: [@JuanmZapata210](https://github.com/JuanmZapata210)

  
