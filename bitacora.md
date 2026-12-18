# Bitácora de Análisis - Café Origen v0.1

## 1. Diccionario de datos (Minirreto 1)

| Propiedad | Tipo de dato | Significado |
| :--- | :--- | :--- |
| `id` | `number` | Identificador único de la venta. |
| `fecha` | `string` | Fecha de la venta en formato `AAAA-MM-DD`. |
| `cliente` | `string` | Código del cliente (`C01` a `C08`). Un cliente puede repetirse en varias ventas. |
| `producto` | `string` | Nombre del producto vendido, con su presentación cuando aplica. |
| `ciudad` | `string` | Ciudad asociada a la venta. |
| `cantidad` | `number` | Unidades vendidas en el registro. |
| `precio` | `number` | Precio unitario del producto en pesos colombianos (COP). |

---

## 2. Casos borde detectados en los datos (Minirreto 1)

### Hallazgo 1:
- **Descripción**: La venta con `id: 8` tiene `cantidad: 0`, es decir, un registro sin unidades vendidas.
- **¿Cómo se debe tratar en el análisis?**: Se excluye de los conteos y de las unidades (por ejemplo con `ventasValidas`, que filtra `cantidad > 0`). En los totales en dinero aporta `0`, así que no los altera. En las ventas por fecha suma `0` unidades y no afecta el resultado de ese día.

### Hallazgo 2:
- **Descripción**: `precio` es el valor unitario, no el total de la venta.
- **¿Cómo se debe tratar en el análisis?**: El valor de cada venta se calcula como `cantidad * precio` (función `valorVenta`) antes de sumar o comparar. Sumar solo los precios daría un resultado incorrecto.

---

## 3. Patrones con ciclos manuales (Minirreto 2)

- **`totalVendido(ventas)`**:
  - *Patrón usado (contador, acumulador, filtro, extremo)*: Acumulador. Una variable `total` arranca en `0` y suma el valor de cada venta.
- **`unidadesVendidas(ventas)`**:
  - *Patrón usado*: Acumulador con filtro. Suma `cantidad` solo cuando es mayor que `0`.
- **`ventaMayor(ventas)`**:
  - *Patrón usado*: Extremo. `mayor` arranca con la primera fila y se reemplaza por la fila completa cuando `cantidad * precio` es mayor.
- **`ventasPorCiudad(ventas, ciudad)`**:
  - *Patrón usado*: Filtro más acumulador. Se queda con las ventas de la ciudad pedida (comparando sin tildes ni mayúsculas) y suma su valor (`cantidad * precio`).
- **`ticketPromedio(unidades, total)`**:
  - *Patrón usado*: Acumulador seguido de una división. Se calcula el total vendido y se divide entre las unidades.

---

## 4. Del ciclo al método: Preguntas de transformación y agrupación (Minirreto 3)

- **¿Qué filtro? (`.filter`)**: Las ventas válidas (`cantidad > 0`), con la función `ventasValidas`.
- **¿Qué transformo? (`.map`)**: Cada venta en su valor total (`cantidad * precio`), lo que genera el arreglo `ventasTotales`.
- **¿Qué reduzco / acumulo? (`.reduce`)**: El total vendido, el total de unidades y los totales por ciudad, producto y fecha.
- **¿Cómo agrupo en un diccionario?**: Con `reduce` y un objeto vacío `{}` como valor inicial. Para cada venta se usa su ciudad (o producto, o fecha) como clave. Si la clave no existe todavía, se crea en `0`, y luego se le suma el valor.
- **¿Cómo ordeno sin modificar el arreglo original? (`.sort`)**: `sort` modifica el arreglo sobre el que se llama, así que no se aplica sobre `ventas`. Con `Object.entries(...)` se crea un arreglo nuevo a partir del diccionario de valor por producto, y sobre ese arreglo nuevo se aplica `.sort((a, b) => b[1] - a[1])`. Luego `slice(0, 3)` toma el top 3. Para ordenar `ventas` directamente se usaría una copia: `[...ventas].sort(...)`.

---

## 5. Verificación del reporte y pureza de funciones (Minirreto 4)

- **¿Cómo comprobaste que el arreglo `ventas` original no fue modificado?**: Al final del reporte se imprime si `ventas.length === 12` y si `ventas[0].id === 1`. Ambas deben dar `true`. Las funciones usan `map`, `filter` y `reduce` (que no modifican el arreglo original) y el ordenamiento se hace sobre un arreglo nuevo creado con `Object.entries`.
- **Comando para ejecutar el reporte**: `node src/reporte.js`

## 6. Medición de operaciones y complejidad (Día 2)

### Predicción (antes de medir)
Si `n` se multiplica por 10:
- **`primeraVenta`**: el número de operaciones no cambia (se mantiene en 1).
- **`totalVendido`**, **`ventaMayor`** y **`totalPorCiudad`**: el número de operaciones se multiplica por 10, porque todas recorren el arreglo completo una sola vez.

### Clasificación y justificación
- **`primeraVenta(ventas)` → $O(1)$ (Constante)**:
  - *Código*: Accede directamente a `ventas[0]` sin usar ciclos.
  - *Números*: Siempre realiza `1` operación, sin importar si `n` es `100` o `100.000`.
- **`totalVendido(ventas)` → $O(n)$ (Lineal)**:
  - *Código*: Usa un único ciclo `for...of` que recorre los `n` elementos.
  - *Números*: Hace exactamente `n` operaciones (`100`, `1.000`, `10.000`, `100.000`). Al multiplicar `n` por 10, las operaciones se multiplican por 10.
- **`ventaMayor(ventas)` → $O(n)$ (Lineal)**:
  - *Código*: Usa un único ciclo `for...of` con una comparación por iteración.
  - *Números*: Hace `2n` operaciones (`200`, `2.000`, `20.000`, `200.000`). Aunque tiene una constante multiplicativa (`2`), sigue creciendo de forma proporcional a `n`.
- **`totalPorCiudad(ventas)` → $O(n)$ (Lineal)**:
  - *Código*: Usa un único ciclo `for...of` y acceso a un objeto/diccionario (que es $O(1)$ en promedio).
  - *Números*: Hace `2n` operaciones (`200`, `2.000`, `20.000`, `200.000`). Al multiplicar `n` por 10, las operaciones también se multiplican por 10.

  ## 7. Diagnóstico de `clientesRecurrentes` (MiniReto 6)

### Traza con 5 ventas
Con $n = 5$ (índices 0 al 4):
- `i = 0` compara con `j = 1, 2, 3, 4` → 4 comparaciones
- `i = 1` compara con `j = 2, 3, 4` → 3 comparaciones
- `i = 2` compara con `j = 3, 4` → 2 comparaciones
- `i = 3` compara con `j = 4` → 1 comparación
- `i = 4` → 0 comparaciones
- **Total**: $4 + 3 + 2 + 1 = 10$ comparaciones.
- **Generalización**: $\frac{n(n - 1)}{2}$ comparaciones → complejidad **$O(n^2)$**.

### Tabla de tiempos medidos
| Tamaño ($n$) | Tiempo medido (ms) | Crecimiento vs anterior |
| :--- | :--- | :--- |
| 1.000 | [tu dato] ms | — |
| 2.000 | [tu dato] ms | ~4x |
| 4.000 | [tu dato] ms | ~4x |
| 8.000 | [tu dato] ms | ~4x |
| 16.000 | [tu dato] ms | ~4x |

- Al duplicar $n$, el tiempo se multiplica aproximadamente por **4** ($2^2 = 4$), confirmando $O(n^2)$.

### Estimación para 100.000 y 1.000.000 de ventas
Con base en el tiempo de $n = 16.000$ ($T_{16k}$):
- **100.000 ventas**: $T_{16k} \times (100.000 / 16.000)^2 \approx T_{16k} \times 39 =$ **[tu cálculo]**.
- **1.000.000 ventas**: $T_{100k} \times 100 =$ **[tu cálculo]**.

### Costo oculto: `recurrentes.includes(...)`
`includes` recorre el arreglo `recurrentes` de forma lineal ($O(k)$) cada vez que hay coincidencia. En el peor caso con muchos clientes repetidos, esto empuja la complejidad hacia **$O(n^3)$**.

### Conclusión para la gerente
El reporte compara cada factura contra todas las demás una por una. Con pocas ventas es instantáneo, pero si las ventas crecen 10 veces, el trabajo se multiplica por 100. Por eso, con el volumen anual del marketplace, el reporte tarda minutos o incluso horas.

## 8. Tiempo, memoria y cadenas de métodos (MiniReto 7)

### Comparación `totalCiudadCadena` vs `totalCiudadUnaPasada`
| Métrica | `totalCiudadCadena` | `totalCiudadUnaPasada` |
| :--- | :--- | :--- |
| Recorridos completos | 4 (`map`, `filter`, `map`, `reduce`) | 1 (`for...of`) |
| Arreglos nuevos creados | 3 arreglos intermedios | 0 |
| Complejidad temporal | $O(4n) \rightarrow O(n)$ | $O(n)$ |
| Complejidad espacial | $O(3n) \rightarrow O(n)$ | $O(1)$ |

- **Simplificación Big O**: $O(4n)$ se simplifica a $O(n)$ porque en análisis asintótico se eliminan las constantes multiplicativas; ambas crecen de forma lineal al aumentar $n$.

### Clasificación espacial del motor
- **$O(1)$**: `primeraVenta`, `valorVenta`, `totalVendido`, `unidadesVendidas`, `ventaMayor`, `ticketPromedio`, `ventasPorCiudad`, `totalCiudadUnaPasada`.
- **$O(n)$**: `ventasTotales`, `ventasValidas`, `totalCiudadCadena`, `clientesRecurrentes`, `ventasDelDia`.
- **$O(c)$ / $O(p)$**: `totalPorCiudad` / `ventasPorCiudadM` ($c$ ciudades únicas), `unidadesPorProducto` y `topProductosPorValor` ($p$ productos únicos).

### Decisión para el motor
Se deja **`totalCiudadUnaPasada`**. Aunque la cadena es más declarativa, crea 3 arreglos intermedios en memoria. En un servidor con RAM limitada y alto volumen de ventas, evitar esas copias ahorra memoria sin perder claridad.

## 10. Clientes recurrentes en tiempo lineal (MiniReto 9)

### Método de resolución (6 fases)
1. **Entender**:
   - *Entrada*: arreglo de objetos `ventas` con propiedad `cliente`.
   - *Salida*: arreglo de códigos de clientes sin repetir que compraron más de 1 vez.
   - *Restricciones*: debe procesar 100.000+ ventas en menos de 1 segundo.
2. **Ejemplos y casos borde**:
   - Arreglo vacío `[]` → `[]`.
   - Todos los clientes distintos → `[]`.
   - Un cliente compra 5 veces → aparece solo una vez en el resultado.
3. **Fuerza bruta**: dos ciclos anidados + `.includes()` → complejidad $O(n^2)$ (hasta $O(n^3)$ en peor caso).
4. **Optimizar**: usar `Set` o `Map` para recordar clientes ya vistos en $O(1)$ promedio, reduciendo el algoritmo a un solo recorrido $O(n)$.
5. **Implementar**: se crearon `clientesRecurrentesSet` (dos `Set`) y `clientesRecurrentesMap` (usando `comprasPorCliente`).
6. **Probar**: ambas devolvieron exactamente los mismos clientes que la original con los 12 datos del Día 1 y con 5.000 ventas aleatorias.

### Tabla comparativa de tiempos
| Tamaño ($n$) | Original $O(n^2)$ | Set $O(n)$ | Map $O(n)$ |
| :--- | :--- | :--- | :--- |
| 1.000 | [tu dato] ms | [tu dato] ms | [tu dato] ms |
| 10.000 | [tu dato] ms | [tu dato] ms | [tu dato] ms |
| 100.000 | Omitida (minutos) | [tu dato] ms | [tu dato] ms |

### Intercambio tiempo vs. memoria (Trade-off)
Para bajar el tiempo de $O(n^2)$ a **$O(n)$**, ahora guardamos estructuras auxiliares (`Set` o `Map`) que ocupan **$O(n)$** en memoria (en el peor caso, hasta $n$ clientes distintos). Es un intercambio favorable: unos pocos megabytes de RAM a cambio de pasar de minutos a milisegundos.

## 12. Ventana deslizante y dos punteros (MiniReto 11)

### Primeras 3 posiciones de la ventana deslizante ($k = 7$)
- **Posición 1 (días 1 a 7)**: `[320, 410, 280, 390, 510, 620, 700]` → Total = **3.230**
- **Posición 2 (días 2 a 8)**: sale `320`, entra `300` → `3.230 - 320 + 300` = **3.210**
- **Posición 3 (días 3 a 9)**: sale `410`, entra `290` → `3.210 - 410 + 290` = **3.090**

### Traza de dos punteros para `parMasCercano(catalogo, 100000)`
Precios ordenados: `[18k, 26k, 35k, 42k, 45k, 79k, 95k, 120k]`
1. `izq=0 (18k)`, `der=7 (120k)` → suma `138k > 100k` → mueve `der--` (supera el presupuesto).
2. `izq=0 (18k)`, `der=6 (95k)` → suma `113k > 100k` → mueve `der--`.
3. `izq=0 (18k)`, `der=5 (79k)` → suma `97k <= 100k` → **nuevo mejor (97k: Filtros + Huila 1 kg)** → mueve `izq++` para buscar una suma mayor.
4. `izq=1 (26k)`, `der=5 (79k)` → suma `105k > 100k` → mueve `der--`.
5. `izq=1 (26k)`, `der=4 (45k)` → suma `71k <= 100k` → no supera 97k → mueve `izq++`.
6. `izq=2 (35k)`, `der=4 (45k)` → suma `80k <= 100k` → mueve `izq++`.
7. `izq=3 (42k)`, `der=4 (45k)` → suma `87k <= 100k` → mueve `izq++` → `izq === der`, termina.

### Complejidad Big O
- **`mejorSemanaBruta`**: $O(n \cdot k)$.
- **`mejorSemana` (Ventana deslizante)**: **$O(n)$** en tiempo y $O(1)$ en espacio.
- **`parMasCercano`**: **$O(n \log n)$** en tiempo por el ordenamiento `.sort()` (el ciclo de dos punteros es $O(n)$) y $O(n)$ en espacio.