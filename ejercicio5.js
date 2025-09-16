// Elimina del arreglo al estudiante con la peor notaFinal.

let estudiantes=[
    { nombre: "Jesus", edad: 25, notaFinal: 3.3},
    { nombre: "Sandra", edad: 21, notaFinal: 3.5},
    { nombre: "Adriana", edad: 19, notaFinal: 3.0},
    { nombre: "Pablo", edad: 20, notaFinal: 4.0},
    { nombre: "Pedro", edad: 28, notaFinal: 4.7}
]; 

// Encontrar al estudiante con la peor nota
const peorEstudiante = estudiantes.reduce((min, actual) => {
  return (actual.notaFinal < min.notaFinal) ? actual : min;
});

// Crear nuevo arreglo sin el peor estudiante
estudiantes = estudiantes.filter(est => est !== peorEstudiante);

// Mostrar resultados
console.log("=== ESTUDIANTES DESPUÉS DE ELIMINAR EL PEOR ===");
console.log(estudiantes);