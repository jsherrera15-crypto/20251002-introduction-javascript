let notas = [4.7, 4.0, 2.8, 4.5, 1.6];

let suma = 0;

for (let i = 0; i < notas.length; i++) {
  suma = suma + notas[i];
}

let promedio = suma / notas.length;

console.log("El promedio de las notas es: " + promedio);

// en este ejercicio se inicia con un arreglo de 5 notas que escogi aleatoriamente,
// despues para recorrer el arreglo uso un ciclo for y poder sumarlas una por una
// y la dividí entre la cantidad de notas usando notas.length, calculando el promedio.
