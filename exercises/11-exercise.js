function puedeVotar(edad) {
  if (edad >= 18) {
    return true;
  } else {
    return false;
  }
}

console.log(puedeVotar(20)); 
console.log(puedeVotar(16));

//aca esta usando una funcion que lo que hace es: si la edad es mayor o igual a 18
//retorna true osea que puede votar y si no entonces retorna false osea 
//que no puede votar
