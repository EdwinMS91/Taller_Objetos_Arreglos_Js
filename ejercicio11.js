// Usa .find() para buscar un producto por nombre dentro del arreglo de productos de la tienda.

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

// Buscar un producto por nombre
const productoBuscado = tienda.productos.find(prod => prod.nombre == "Café");

// Mostrar resultado
if (productoBuscado) {
  console.log("=== PRODUCTO ENCONTRADO ===");
  console.log(productoBuscado);
} else {
  console.log("Producto no encontrado");
}