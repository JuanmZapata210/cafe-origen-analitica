// src/generador.js

const PRODUCTOS = [
  { nombre: "Origen Huila 500 g", precio: 42000 },
  { nombre: "Origen Nariño 250 g", precio: 26000 },
  { nombre: "Origen Sierra 500 g", precio: 45000 },
  { nombre: "Prensa francesa", precio: 95000 },
  { nombre: "Molino manual", precio: 120000 },
];

const CIUDADES = ["Medellín", "Bogotá", "Cali", "Pereira", "Barranquilla"];

function generarVentas(n) {
  const ventas = [];
  // Entre 1 y n/3 clientes distintos (asegurando al menos 1)
  const maxClientes = Math.max(1, Math.floor(n / 3));

  for (let i = 1; i <= n; i++) {
    const prod = PRODUCTOS[Math.floor(Math.random() * PRODUCTOS.length)];
    const ciudad = CIUDADES[Math.floor(Math.random() * CIUDADES.length)];
    const numCliente = Math.floor(Math.random() * maxClientes) + 1;
    const cantidad = Math.floor(Math.random() * 5) + 1; // Entre 1 y 5
    const dia = String((i % 28) + 1).padStart(2, "0");

    ventas.push({
      id: i,
      fecha: `2026-09-${dia}`,
      cliente: `C${String(numCliente).padStart(2, "0")}`,
      producto: prod.nombre,
      ciudad: ciudad,
      cantidad: cantidad,
      precio: prod.precio,
    });
  }

  return ventas;
}

module.exports = { generarVentas };