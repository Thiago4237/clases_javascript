// la eliminacion de espacios en blanco es ideal para limpiar la informacion

const producto = "                  Monitor 20 pulgadas         ";

console.log(producto);
console.log(producto.length);

// eliminar del inicio, mejora para eliminar en una direccion
console.log(producto.trimStart());
console.log(producto.trimStart().length); // colocar metodos en forma secuencial se conoce como chaininng

// eliminar del final, mejora para eliminar en una direccion
console.log(producto.trimEnd());
console.log(producto.trimEnd().length);

// eliminar en ambos lados al tiempo, la mas comun por la edad que lleva 
console.log(producto.trim());
console.log(producto.trim().length);