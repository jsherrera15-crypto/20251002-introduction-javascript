let numero = 15;

// Uso un ciclo while que se repite mientras el número sea mayor o igual a 0
while (numero >= 0) {
  // Verifico si el número es múltiplo de 3
  if (numero % 3 === 0) {
    console.log(numero);
  }
  // Le resto 1 de una forma más explícita
  numero = numero - 1;
}

//aca creo la varible para un numero osea el 15
//despues uso un while que se repite mientras que el numero sea mayor o igual a 0
//verifico que el numero si sea multiplo de 3 con %, luego resto 1 a la variable con la forma número = número - 1,
//Asi voy haciendo un conteo regresivo hasta llegar a 0