function saludar(nombre = "Visitante") {
  console.log("Hola, " + nombre);
}

// Llamo la función sin pasarle nada
saludar();

// Llamo la función pasándole un nombre
saludar("Ana");

//en este punto creamos la funcion por defecto con un parametro, 
//el paramentro significa que si no se envia ningun valor en nombre el programa 
//imprimira Hola visitante, de lo contrario si da el nombre se saluda con el nombre.