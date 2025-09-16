// Agrega una nueva propiedad estado que indique si cada estudiante está “Aprobado” o “Reprobado”.

let estudiantes=[
    { nombre: "Jesus", edad: 25, notaFinal: 3.3},
    { nombre: "Sandra", edad: 21, notaFinal: 3.5},
    { nombre: "Adriana", edad: 19, notaFinal: 3.0},
    { nombre: "Pablo", edad: 20, notaFinal: 4.0},
    { nombre: "Pedro", edad: 28, notaFinal: 4.7}
]; 

// Agregar la propiedad estado según la notaFinal
estudiantes = estudiantes.map(est => {
  return {
    ...est, // copiamos las propiedades existentes
    estado: est.notaFinal >= 3.5 ? "Aprobado" : "Reprobado"
  };
});

// Mostrar el arreglo actualizado
console.log("=== ESTUDIANTES CON ESTADO ===");
console.table(estudiantes);