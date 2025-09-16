// Filtra e imprime solo los estudiantes que tienen notaFinal mayor o igual a 3.5.

const estudiantes=[
    { nombre: "Jesus", edad: 25, notaFinal: 3.3},
    { nombre: "Sandra", edad: 21, notaFinal: 3.5},
    { nombre: "Adriana", edad: 19, notaFinal: 3.0},
    { nombre: "Pablo", edad: 20, notaFinal: 4.0},
    { nombre: "Pedro", edad: 28, notaFinal: 4.7}
]; 

// Filtrar estudiantes con notaFinal >= 3.5
const aprobados = estudiantes.filter(est => est.notaFinal >= 3.5);

// Imprimir los estudiantes aprobados

console.log("== LISTA DE ESTUDIANTES APROBADOS ==");

aprobados.forEach(est => {
  console.log("Nombre:" + est.nombre + " Edad:"+ est.edad + " Nota Final:" + est.notaFinal);
});