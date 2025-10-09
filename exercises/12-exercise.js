const contarVocales = (texto) => {
  let contador = 0; // 
  let vocales = "aeiouAEIOU"; 


  for (let letra of texto) {
    if (vocales.includes(letra)) {
      contador = contador + 1;
    }
  }

  return contador;
};


console.log(contarVocales("hola mundo")); 

// aqui usamos una función flecha para practicar una forma mas corta de escribir funciones.
// se recorre cada letra del texto con un "for of" y se compara si es una vocal usando includes().
// si lo es, se suma al contador y al final se devuelve el numero total de vocales.
