// Usa .reduce() para encontrar el estudiante con la notaFinal más alta.

const estudiantes=[
    { nombre: "Jesus", edad: 25, notaFinal: 3.3},
    { nombre: "Sandra", edad: 21, notaFinal: 3.5},
    { nombre: "Adriana", edad: 19, notaFinal: 3.0},
    { nombre: "Pablo", edad: 20, notaFinal: 4.0},
    { nombre: "Pedro", edad: 28, notaFinal: 4.7}
]; 

// Usar reduce para encontrar el estudiante con mayor nota
const mejorEstudiante = estudiantes.reduce((max, actual) => {
  return (actual.notaFinal > max.notaFinal) ? actual : max;
});

// Mostrar el resultado
console.log("=== ESTUDIANTE CON MEJOR NOTA ===");
console.log("Nombre: " + mejorEstudiante.nombre +  " Edad: " + mejorEstudiante.edad +  " Nota Final: " + mejorEstudiante.notaFinal);