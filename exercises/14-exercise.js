let nombres = ["ana", "luis", "pedro", "sol", "andres"];

let resultado = nombres.filter(function(nombre) {
  return nombre.length > 4 && nombre.includes("a");
});

console.log(resultado); 

// en este ejercicio se usó el método filter(), que devuelve solo los elementos
// que cumplen una condicion, en la condicion ponemos que el nombre tiene que contener mas de 4 letras
//y los nombres que contengan la letra (a)
