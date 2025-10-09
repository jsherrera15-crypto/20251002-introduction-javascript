let frutas = ["manzana", "pera", "uva"];

frutas.splice(1, 0, "naranja");

console.log(frutas);

//en este caso creo primero el arreglo que nos piden, seguido a eso uso splice() para insertar "naranja" en la segunda posicion,
//el primer numero indica donde quiero insertar mi elemento osea 1 la posicion y el 0 
//significa que no quiero eliminar nada, e imprimo el resultado