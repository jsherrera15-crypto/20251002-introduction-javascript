const palabras = ["sol", "montaña", "mar", "cielo"];

const palabrasLargas = palabras.filter(function(palabra) {
  return palabra.length > 4;
});

console.log(palabrasLargas); 

// en este ejercicio uso filter() para obtener solo las palabras con más de 4 letras
// y solo devuelve los elementos que cumplen esa condición.
// en este caso, devuelve las palabras cuya longitud (length) sea mayor que 4.
