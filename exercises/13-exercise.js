let numeros = [1, 2, 3, 4, 5, 6];

let resultado = numeros.map(function(num) {
  if (num % 2 === 0) {
    return num * 2;
  } else {
    return num;
  }
});

console.log(resultado);

//aca empezamos creando el arreglo inicial, despues se usa map() para crear un nuevo arreglo
//y despues usamos un if para indicar que si es par lo multiplicamos por 2 y si es impar
//lo dejamos igual