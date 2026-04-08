const producto = "Monitor 20 pulgadas";
const precio = "30 USD";

// unir valores de variables de tipo string
console.log(producto.concat(precio));
console.log(producto.concat(' en descuento'));

console.log(producto + ' con precio de: ' + precio);
console.log('El producto '+ producto + ' vale: ' + precio);
console.log('El producto ', producto, ' vale: ', precio); // la coma actua como el mas 

// mejora de js para contatenar mejor, usa las comillas "torcidas" con el caracter de $ y llaves {}
console.log(`el producto ${producto}, vale: ${precio}`);

// la nueva sintaxis es mejor para sintaxis complejas o multiples lineas ademas de ser mas comodo 

