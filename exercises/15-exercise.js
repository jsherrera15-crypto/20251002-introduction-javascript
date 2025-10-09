let coche = {
  marca: "Toyota",
  modelo: "Corolla",
  año: 2020,

  info: function() {
    return this.marca + " " + this.modelo + " (" + this.año + ")";
  }
};


console.log(coche.info()); 


//primero se crea un objeto llamado coche con sus propiedades
// despeus usamos el método info() que usa "this" para acceder a los valores del mismo objeto
//y con el return y el console.log mostramos la info del coche