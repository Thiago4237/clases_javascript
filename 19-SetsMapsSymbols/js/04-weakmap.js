// weakmap

const producto = {
    idPrducto : 10
}

const weakmap = new WeakMap();

weakmap.set(producto, 'Monitor 24 pulgadas');

console.log(weakmap.get(producto)); // Monitor 24 pulgadas


// no tiene size, no es iterable, solo acepta objetos

// eliminar
weakmap.delete(producto); // true