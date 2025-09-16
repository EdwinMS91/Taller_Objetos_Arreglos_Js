// Elige un estudiante del arreglo e imprime sus propiedades usando Object.keys() y Object.values().

let estudiantes=[
    { nombre: "Jesus", edad: 25, notaFinal: 3.3},
    { nombre: "Sandra", edad: 21, notaFinal: 3.5},
    { nombre: "Adriana", edad: 19, notaFinal: 3.0},
    { nombre: "Pablo", edad: 20, notaFinal: 4.0},
    { nombre: "Pedro", edad: 28, notaFinal: 4.7}
]; 

// Elegimos un estudiante (ejemplo: el primero)
const estudiante = estudiantes[0];

// Obtener propiedades y valores
const propiedades = Object.keys(estudiante);
const valores = Object.values(estudiante);

// Mostrar resultados
console.log("== PROPIEDADES DEL ESTUDIANTE ==");
console.log(propiedades);

console.log("== VALORES DEL ESTUDIANTE ==");
console.log(valores);