// Usa .map() para retornar un nuevo arreglo que contenga nombre y precioConIVA (precio + 19%).

const tienda = {
  nombre: "Super Tienda LOLITA",
  ubicacion: "Carrera 30 # 5A 05, Popayán",
  productos: [
    { nombre: "Arroz", precio: 2500, stock: 50 },
    { nombre: "Frijoles", precio: 3200, stock: 40 },
    { nombre: "Aceite", precio: 8500, stock: 25 },
    { nombre: "Leche", precio: 3500, stock: 60 },
    { nombre: "Huevos (30)", precio: 12000, stock: 20 },
    { nombre: "Pan", precio: 1500, stock: 80 },
    { nombre: "Queso", precio: 9500, stock: 15 },
    { nombre: "Azúcar", precio: 2800, stock: 35 },
    { nombre: "Café", precio: 10500, stock: 18 },
    { nombre: "Sal", precio: 1200, stock: 70 }
  ]
};

// Crear un nuevo arreglo con nombre y precioConIVA (19%)
const productosConIVA = tienda.productos.map(prod => {
  return {
    nombre: prod.nombre,
    precioConIVA: (prod.precio * 1.19).toFixed(2) // redondeamos a 2 decimales
  };
});

// Mostrar el nuevo arreglo
console.log("=== PRODUCTOS CON IVA ===");
console.table(productosConIVA);