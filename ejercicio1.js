// Crea un arreglo de objetos con 5 estudiantes, cada uno con nombre, edad y notaFinal. Imprime todos en consola.

//Arreglo con 5 estudiantes

const estudiantes=[
    { nombre: "Jesus", edad: 25, notaFinal: 3.3},
    { nombre: "Sandra", edad: 21, notaFinal: 3.5},
    { nombre: "Adriana", edad: 19, notaFinal: 3.0},
    { nombre: "Pablo", edad: 20, notaFinal: 4.0},
    { nombre: "Pedro", edad: 28, notaFinal: 4.7}
]; 

estudiantes.forEach((estudiante)=>{
    console.log("Nombre:" + estudiante.nombre + " Edad: " + estudiante.edad + " Nota final: " + estudiante.notaFinal )
});