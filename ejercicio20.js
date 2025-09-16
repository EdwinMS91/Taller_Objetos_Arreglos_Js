// Simula un carrito de compras donde puedes agregarProducto(nombre, cantidad) y luego mostrar el total a pagar.

// usaremos el ejemplo de la tienda para generar el carrito de compras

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
    { nombre: "Sal", precio: 1200, stock: 70 }
  ]
};

// Carrito vacío
let carrito = [];

// Función para agregar producto al carrito
function agregarProducto(nombre, cantidad) {
  const prod = tienda.productos.find(p => p.nombre === nombre);
  if (prod && prod.stock >= cantidad) {
    carrito.push({ nombre, cantidad, precio: prod.precio });
    prod.stock -= cantidad; // opcional, si quieres descontar stock
  } else {
    console.log("Producto no disponible o sin stock suficiente");
  }
}

// Función para mostrar total a pagar
function totalPagar() {
  const total = carrito.reduce((a, p) => a + p.precio * p.cantidad, 0);
  console.log("Total a pagar:", total);
}

// Ejemplo de uso:
agregarProducto("Arroz", 2);
agregarProducto("Leche", 3);
totalPagar(); // muestra total a pagar
