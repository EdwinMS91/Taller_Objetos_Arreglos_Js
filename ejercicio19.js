// Crea un arreglo de clientes, y genera con .map() un mensaje de bienvenida para cada uno.

// Arreglo de clientes
const clientes = [
  { nombre: "Laura", edad: 28 },
  { nombre: "Carlos", edad: 35 },
  { nombre: "Marta", edad: 22 },
  { nombre: "Andrés", edad: 40 }
];

// Usamos .map() para generar los mensajes
const mensajesBienvenida = clientes.map(cliente => {
  return `¡Bienvenido(a) ${cliente.nombre}! Gracias por visitarnos.`;
});

// Mostrar resultados
console.log(mensajesBienvenida);