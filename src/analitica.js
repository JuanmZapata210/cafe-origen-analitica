const ventas = require("./datos");

function valorVenta(venta) {
    return venta.precio * venta.cantidad;
}
const ventasTotales = ventas.map(v => valorVenta(v));
console.log("Las ventas totales de cada uno son: ", ventasTotales.map(v => v.toLocaleString("es-CO")), "\n")

function totalVendido(ventas) {
    let total = 0
    for (const valor of ventas) {
        total += valor

    }
    return total
}
const totalV = totalVendido(ventasTotales)
console.log("El total vendido fue: ", totalV.toLocaleString("es-CO"), "\n")

function unidadesVendidas(ventas) {
    let unidades = 0
    for (const valor of ventas) {
        if (valor.cantidad > 0) {
            unidades += valor.cantidad
        }

    }
    return unidades

}
const unidadesV = unidadesVendidas(ventas)
console.log("La cantidad de unidades vendidas fueron: ", unidadesV, "\n")

function ventaMayor(venta) {
    let mayor = venta[0]
    for (const valor of venta) {
        if (valor.cantidad * valor.precio > mayor.cantidad * mayor.precio) {
            mayor = valor
        }
    }
    return mayor

}
const mayorVenta = ventaMayor(ventas);
console.log("La mayor venta fue: ", mayorVenta, "\n")

function ticketPromedio(unidades, total) {
    let promedio = 0
    promedio = total / unidades
    return promedio
}
const ticketProm = ticketPromedio(unidadesV, totalV)
console.log("El promedio de ventas fue: ", ticketProm, "\n")

function ventasPorCiudad(ventas, city) {
    const ciudadBuscada = city.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    return ventas.reduce((ciudad, venta) => {
        let ciudadNormalizada = venta.ciudad.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        if (ciudadNormalizada === ciudadBuscada) {
            if (!ciudad[ciudadNormalizada]) {
                ciudad[ciudadNormalizada] = 0
            }
            ciudad[ciudadNormalizada] += valorVenta(venta)
        }
        return ciudad
    }, {})
}

console.log("Las ventas por cada ciudad son: ", ventasPorCiudad(ventas, "Medellin"), "\n")

function totalVendidoM(ventas) {
    const venta = ventas.reduce((acomulado, valor) => {
        return acomulado + valor
    }, 0)
    return venta
}
const vendidoM = totalVendidoM(ventasTotales)
console.log("el total usando REDUCE es", vendidoM.toLocaleString("es-CO"), "\n")

function unidadesVendidasM(ventas) {
    const unidades = ventas.reduce((acomulador, valor) => {
        return acomulador + valor.cantidad
    }, 0)
    return unidades


}
console.log("Las unidades vendidas usando REDUCE son: ", unidadesVendidasM(ventas), "\n")

function ventasPorCiudadM(ventas) {
    return ventas.reduce((ciudadVenta, venta) => {
        if (!ciudadVenta[venta.ciudad]) {
            ciudadVenta[venta.ciudad] = 0;
        }
        ciudadVenta[venta.ciudad] += valorVenta(venta)
        return ciudadVenta;
    }, {})
}
console.log("Las ventas por ciudad usando REDUCE es: ", ventasPorCiudadM(ventas), "\n")

function unidadesPorProducto(ventas) {
    return ventas.reduce((ventaProducto, venta) => {
        if (!ventaProducto[venta.producto]) {
            ventaProducto[venta.producto] = 0
        }
        ventaProducto[venta.producto] += venta.cantidad
        return ventaProducto
    }, {})

}
console.log("La cantidad por producto es: ", unidadesPorProducto(ventas), "\n")

function topProductosPorValor(ventas) {
    const resultado = ventas.reduce((valorProductos, venta) => {
        if (!valorProductos[venta.producto]) {
            valorProductos[venta.producto] = 0
        }
        valorProductos[venta.producto] += valorVenta(venta)
        return valorProductos
    }, {})
    return resultado
}
const valorProducto = topProductosPorValor(ventas)
console.log("El valor por producto es: ", valorProducto)

const ordenado = Object.entries(valorProducto).sort((a, b) => b[1] - a[1])

function topProdValor(arregloordenado) {
    const top = arregloordenado.slice(0, 3)
    return top

}
const topProducto = topProdValor(ordenado)

function topProductosPorValorOrdenado(orden) {
    let resultado = {}
    for (const element of orden) {
        resultado[element[0]] = element[1];
    }
    return resultado

}
console.log("El top 3 de productos por su valor es: ", topProductosPorValorOrdenado(topProducto))

function ventasDelDia(ventas) {
    return ventas.reduce((fechaVentas, venta) => {
        if (!fechaVentas[venta.fecha]) {
            fechaVentas[venta.fecha] = 0
        }
        fechaVentas[venta.fecha] += venta.cantidad
        return fechaVentas
    }, {})
}
console.log("Cantidad de ventas por fecha", ventasDelDia(ventas))

function ventasValidas(ventas) {
    return ventas.filter(v => v.cantidad > 0)
}
console.log(ventasValidas(ventas))

function clientesRecurrentes(ventas) {
    const recurrentes = [];
    for (let i = 0; i < ventas.length; i++) {
        for (let j = i + 1; j < ventas.length; j++) {
            if (
                ventas[i].cliente === ventas[j].cliente &&
                !recurrentes.includes(ventas[i].cliente)
            ) {
                recurrentes.push(ventas[i].cliente);
            }
        }
    }
    return recurrentes;
}

function normalizarTexto(texto) {
    return texto.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function totalCiudadCadena(ventas, ciudad) {
    const ciudadBuscada = normalizarTexto(ciudad);
    return ventas
        .map((v) => ({ ...v, ciudadNorm: normalizarTexto(v.ciudad) }))
        .filter((v) => v.ciudadNorm === ciudadBuscada)
        .map((v) => v.precio * v.cantidad)
        .reduce((acc, val) => acc + val, 0);
}

function totalCiudadUnaPasada(ventas, ciudad) {
    const ciudadBuscada = normalizarTexto(ciudad);
    let total = 0;
    for (const v of ventas) {
        if (normalizarTexto(v.ciudad) === ciudadBuscada) {
            total += v.precio * v.cantidad;
        }
    }
    return total;
}
// --- MINI RETO 9 ---
function clientesRecurrentesSet(ventas) {
    const vistos = new Set();
    const recurrentes = new Set();

    for (const venta of ventas) {
        if (vistos.has(venta.cliente)) {
            recurrentes.add(venta.cliente);
        } else {
            vistos.add(venta.cliente);
        }
    }
    return [...recurrentes];
}

function comprasPorCliente(ventas) {
    const conteo = new Map();
    for (const venta of ventas) {
        const actual = conteo.get(venta.cliente) || 0;
        conteo.set(venta.cliente, actual + 1);
    }
    return conteo;
}

function clientesRecurrentesMap(ventas) {
    const conteo = comprasPorCliente(ventas);
    const recurrentes = [];
    for (const [cliente, cantidad] of conteo) {
        if (cantidad > 1) {
            recurrentes.push(cliente);
        }
    }
    return recurrentes;
}
// --- MINI RETO 10 ---
function comboRegaloBruta(catalogo, valor) {
    for (let i = 0; i < catalogo.length; i++) {
        for (let j = i + 1; j < catalogo.length; j++) {
            if (catalogo[i].precio + catalogo[j].precio === valor) {
                return [catalogo[i], catalogo[j]];
            }
        }
    }
    return null;
}

function comboRegalo(catalogo, valor) {
    const vistos = new Map(); // precio -> objeto producto
    for (const item of catalogo) {
        const complemento = valor - item.precio;
        if (vistos.has(complemento)) {
            return [vistos.get(complemento), item];
        }
        vistos.set(item.precio, item);
    }
    return null;
}

function productoEstrellaPorCiudad(ventas) {
    const conteoPorCiudad = new Map();

    for (const v of ventas) {
        const ciudad = normalizarTexto(v.ciudad);
        if (!conteoPorCiudad.has(ciudad)) {
            conteoPorCiudad.set(ciudad, new Map());
        }
        const mapaProd = conteoPorCiudad.get(ciudad);
        mapaProd.set(v.producto, (mapaProd.get(v.producto) || 0) + 1);
    }

    const estrellas = {};
    for (const [ciudad, mapaProd] of conteoPorCiudad) {
        let mejorProd = null;
        let maxVeces = 0;
        for (const [prod, veces] of mapaProd) {
            // Regla de desempate: > estricto mantiene el primer producto que alcanzó el máximo
            if (veces > maxVeces) {
                maxVeces = veces;
                mejorProd = prod;
            }
        }
        estrellas[ciudad] = { producto: mejorProd, apariciones: maxVeces };
    }
    return estrellas;
}

function primerClienteUnico(ventas) {
    const conteo = comprasPorCliente(ventas); // Recorrido 1: O(n)
    for (const v of ventas) {                 // Recorrido 2: O(n)
        if (conteo.get(v.cliente) === 1) {
            return v.cliente;
        }
    }
    return null;
}
// --- MINI RETO 11 ---
function mejorSemanaBruta(dias, k) {
    if (k <= 0 || k > dias.length) return null;
    let maxTotal = -Infinity;
    let diaInicio = 1;

    for (let i = 0; i <= dias.length - k; i++) {
        let suma = 0;
        for (let j = i; j < i + k; j++) {
            suma += dias[j];
        }
        if (suma > maxTotal) {
            maxTotal = suma;
            diaInicio = i + 1;
        }
    }
    return { diaInicio, total: maxTotal };
}

function mejorSemana(dias, k) {
    if (k <= 0 || k > dias.length) return null;

    let sumaVentana = 0;
    for (let i = 0; i < k; i++) {
        sumaVentana += dias[i];
    }

    let maxTotal = sumaVentana;
    let diaInicio = 1;

    for (let i = k; i < dias.length; i++) {
        sumaVentana = sumaVentana + dias[i] - dias[i - k];
        if (sumaVentana > maxTotal) {
            maxTotal = sumaVentana;
            diaInicio = i - k + 2;
        }
    }
    return { diaInicio, total: maxTotal };
}

function parMasCercano(catalogo, presupuesto) {
    if (catalogo.length < 2) return null;

    const ordenados = [...catalogo].sort((a, b) => a.precio - b.precio);
    let izq = 0;
    let der = ordenados.length - 1;
    let mejorSuma = -1;
    let mejorPar = null;

    while (izq < der) {
        const suma = ordenados[izq].precio + ordenados[der].precio;
        if (suma <= presupuesto) {
            if (suma > mejorSuma) {
                mejorSuma = suma;
                mejorPar = [ordenados[izq], ordenados[der]];
            }
            izq++;
        } else {
            der--;
        }
    }

    return mejorPar ? { productos: mejorPar, total: mejorSuma } : null;
}
module.exports = {
    valorVenta,
    ventasTotales,
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ventasPorCiudad,
    ticketPromedio,
    ventasPorCiudadM,
    unidadesPorProducto,
    topProductosPorValor,
    topProdValor,
    topProductosPorValorOrdenado,
    ventasDelDia,
    ventasValidas,
    totalV,
    unidadesV,
    ordenado,
    clientesRecurrentes,
    normalizarTexto,
    totalCiudadCadena,
    totalCiudadUnaPasada,
    clientesRecurrentesSet,
    comprasPorCliente,
    clientesRecurrentesMap,
    comboRegaloBruta,
    comboRegalo,
    productoEstrellaPorCiudad,
    primerClienteUnico,
    mejorSemanaBruta,
    mejorSemana,
    parMasCercano,
};