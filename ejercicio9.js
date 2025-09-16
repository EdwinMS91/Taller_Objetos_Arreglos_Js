// Crea un objeto tienda con nombre, ubicacion, y un arreglo productos, donde cada producto tiene nombre,
//  precio y stock.

// Objeto tienda con 10 productos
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

// Mostrar el objeto en consola
console.log("=== TIENDA ===");
console.log(tienda);

// Mostrar productos en formato tabla
console.log("=== PRODUCTOS ===");
console.table(tienda.productos);