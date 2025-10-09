let personas = [
  { nombre: "Ana", edad: 25 },
  { nombre: "Luis", edad: 30 },
  { nombre: "Pedro", edad: 35 },
  { nombre: "Sofía", edad: 28 }
];

let personaMayor = null;

for (let i = 0; i < personas.length; i++) {
  if (personas[i].edad > 30) {
    personaMayor = personas[i];
    break; 
  }
}

console.log(personaMayor);

//primero se crea un arreglo de personas con nombre y sus edadades
// y se crea la variable para guardar la primera persona mayor de 30
// Recorro el arreglo manualmente con un for y detengo el ciclo con break al encontrar la primera
