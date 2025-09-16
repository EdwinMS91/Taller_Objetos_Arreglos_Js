// Crea la función venderProducto(nombre, cantidad) que actualiza el stock del producto si hay suficiente,
//  o da un mensaje de error.

const tienda = {
  nombre: "Super tienda LOLITA",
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
  ],
};

// Función venderProducto
function venderProducto(nombre, cantidad) {
  // Buscar el producto por su nombre
  const p = tienda.productos.find(x => x.nombre === nombre);

  // Si existe y hay stock suficiente, restamos; si no, error
  if (p && p.stock >= cantidad) {
    p.stock -= cantidad;
    console.log("Venta exitosa. Nuevo stock de " + nombre + " => " + p.stock);
  } else {
    console.log("Error: no hay stock suficiente de " + nombre);
  }
}

// Ejemplo de uso:
venderProducto("Arroz", 10);  // Resta 10 al stock de Arroz
venderProducto("Queso", 20);  // Muestra error porque no hay suficiente