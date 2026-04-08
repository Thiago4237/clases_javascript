"use strict"; // evalua de modo estricto 

const producto = {
    nombre: 'monitor',
    precio: 300,
    disponible: true,
};
console.log(producto);

producto.disponible = false; // modificar propiedad
console.log(producto);

// para hacer que el objeto no sea modificable

Object.freeze(producto); // congela el objeto
// producto.imagen = 'imagen.jpg'; // genera error ya que el obj esta congelado 

console.log(Object.isFrozen(producto)); // valida si el objeto esta congelado