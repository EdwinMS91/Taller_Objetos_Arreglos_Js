// Elimina del arreglo todos los productos cuyo stock sea igual a 0 usando .filter().

let tienda = {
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
    { nombre: "Sal", precio: 1200, stock: 70 },
    { nombre: "Galletas", precio: 2000, stock: 0 } // ejemplo sin stock
  ]
};

// Eliminar productos con stock = 0
tienda.productos = tienda.productos.filter(producto => producto.stock > 0);

console.log("Productos después de filtrar:", tienda.productos);