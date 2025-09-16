// Usa .map() para crear un arreglo nuevo solo con los nombres de los estudiantes.

const estudiantes=[
    { nombre: "Jesus", edad: 25, notaFinal: 3.3},
    { nombre: "Sandra", edad: 21, notaFinal: 3.5},
    { nombre: "Adriana", edad: 19, notaFinal: 3.0},
    { nombre: "Pablo", edad: 20, notaFinal: 4.0},
    { nombre: "Pedro", edad: 28, notaFinal: 4.7}
]; 

// Usar .map() para obtener solo los nombres
const nombres = estudiantes.map(est => est.nombre);

// Imprimir el nuevo arreglo
console.log("== ARREGLO CON LOS NOMBRES DE LOS ESTUDIANTES ==");
console.log(nombres);