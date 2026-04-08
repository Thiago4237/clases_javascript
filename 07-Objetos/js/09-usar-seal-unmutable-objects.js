"use strict"; // evalua de modo estricto 

const producto = {
    nombre: 'monitor',
    precio: 300,
    disponible: true,
};
console.log(producto);

Object.seal(producto); // sella el objeto, deja modificar pero no agregar o eliminar propiedades

console.log(producto); 

console.log(Object.isSealed(producto)); // valida si un objeto esta sellado
