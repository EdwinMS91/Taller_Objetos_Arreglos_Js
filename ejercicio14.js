// Usa Object.assign() para duplicar el objeto tienda, cambia el nombre 
// y demuestra que son objetos independientes.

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

// Duplicamos la tienda (copia superficial)
const tienda2 = Object.assign({}, tienda);

// Cambiamos el nombre en la copia
tienda2.nombre = "Super tienda LOLITA 2";

// Mostramos ambos para ver que son independientes
console.log("Original:", tienda.nombre);
console.log("Copia:", tienda2.nombre);