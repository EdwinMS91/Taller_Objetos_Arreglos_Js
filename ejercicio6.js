// Agrega un nuevo estudiante al arreglo usando .push().

let estudiantes=[
    { nombre: "Jesus", edad: 25, notaFinal: 3.3},
    { nombre: "Sandra", edad: 21, notaFinal: 3.5},
    { nombre: "Adriana", edad: 19, notaFinal: 3.0},
    { nombre: "Pablo", edad: 20, notaFinal: 4.0},
    { nombre: "Pedro", edad: 28, notaFinal: 4.7}
]; 

// Agregar un nuevo estudiante usando .push()
estudiantes.push({ nombre: "Katherin", edad: 24, notaFinal: 4.8 });

// Mostrar el arreglo actualizado
console.log("=== ESTUDIANTES ACTUALIZADOS ===");
console.log(estudiantes);