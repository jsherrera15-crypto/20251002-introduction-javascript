const nombres = ["ana", "luis", "pedro"];

const nombresMayus = nombres.map(function(nombre) {
  return nombre.toUpperCase(); 
});

console.log(nombresMayus); 

// en este ejercicio primero cramos el arreglo
// se uso el metodo map() para transformar cada elemento del arreglo.
// se aplico el metodo toUpperCase() a cada nombre para pasarlo a mayusculas.