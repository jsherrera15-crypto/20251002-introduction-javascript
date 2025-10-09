const valores = [10, 20, 30, 40];

const sumaTotal = valores.reduce(function(acumulador, valorActual) {
  return acumulador + valorActual;
}, 0);

console.log("Suma total:", sumaTotal); 

// aca se usa el reduce() para sumar todos los valores
// el primer parametro (acumulador) guarda el total parcial
// el segundo (valorActual) es el elemento que se esta procesando.
// el 0 al final es el valor inicial del acumulador.