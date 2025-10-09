let valor1 = Number("123");

let valor2 = String(123);

let valor3 = Boolean(0);

let valor4 = Boolean("");

console.log(valor1, typeof valor1); 
console.log(valor2, typeof valor2); 
console.log(valor3, typeof valor3); 
console.log(valor4, typeof valor4); 

//aca hicimos conversion en tipos de datos
// Number() convierte texto en número, String() convierte cualquier valor en texto,
// y Boolean() convierte valores a verdadero o falso.
// 0 y "" (vacío) se consideran "falsos" en JavaScript, por eso dan false.