// forma nbasica de declarar una cadena de texto
const producto = "Monitor 20 \"";
const producto1 = 'Monitor 20 pulgadas';
// forma 2
const producto2 = String('Monitor 20 pulgadas');
// forma 3 creacion de objeto tipo string
const producto3 = new String('Monitor 20 pulgadas');

console.log(producto);
console.log(producto2);
console.log(producto3);

// reglas 
// no mezclar comillas simples con dobles
// para escapar caracteres usar \ antes del caracter que se quiere escapar
