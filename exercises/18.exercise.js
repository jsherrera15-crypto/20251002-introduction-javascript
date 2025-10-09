let a = [1, 2, 3];
let b = [1, 2, 3];

console.log(a === b);

// aunque los dos arreglos tienen los mismos valores, en JS
// los arreglos se comparan por su referencia en memoria, no por sus elementos
// Esto significa que "a" y "b" son dos objetos distintos guardados en lugares
// diferentes de la memoria, así que la comparacion (===) da false.
// Solo serían iguales si apuntaran exactamente al mismo arreglo.