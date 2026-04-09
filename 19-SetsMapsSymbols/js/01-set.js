// los sets no son clave valor solo valor
// los sets no tienen valores repetidos, no pueden tener valores duplicados
// pero si es case sensitive

// creacion de sets
const carrito = new set();

// algunos metodos de los arreglos son igual en los sets, pero no todos
// agregar
carrito.add('camisa');
carrito.add('disco 1');
carrito.add('disco 2');
carrito.add('disco 3');
// cantidad elementos
let tamanio = carrito.size;
// tiene elemento (true o false)
let tiene = carrito.has('camisa');
// eliminar un elemento
carrito.delete('disco 3'); // si no existe da false
// limpiar set
carrito.clear();

// los set son iterables
carrito.forEach( producto => {
    console.log(producto);
})

// ejemplo de uso 
// del siguiente arreglo eliminar los duplicados
const numeros = [10, 20, 30, 40, 50, 10, 20, 30];

const setLimpio = new Set(numeros);
console.log(setLimpio);