const numeros = [3, 5, 7, 9, 11];

const encontrado = numeros.find(function(numero) {
  return numero === 7;
});

if (encontrado !== undefined) {
  console.log("Encontrado");
} else {
  console.log("No encontrado");
}

// find() busca el primer elemento que cumpla una condición y lo retorna.
// si no encuentra ninguno, devuelve no encontrado.
