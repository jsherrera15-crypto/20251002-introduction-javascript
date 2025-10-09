let rol = "admin";

if (rol === "admin") {
  console.log("acceso total");
} else if (rol === "user") {
  console.log("acceso limitado");
} else if (rol === "guest") {
  console.log("Inicia sesión para continuar");
} else {
  console.log("Rol no valido");
}
// en este nuevo ejercicio utlice la variable llamada rol y lo que se hara es comprabar el valor de la varible
// Utilizo el operador === porque compara tanto el valor como el tipo de dato y puede ser mas seguro.
// Cada condicion muestra un mensaje diferente dependiendo del rol.
