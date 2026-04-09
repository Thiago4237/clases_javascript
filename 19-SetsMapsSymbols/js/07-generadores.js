// funcion que retorna un iterador
// si inicia con * es un generador 

function *crearGenerador() {
    // yield es para indicar los valores que se pueden iterar 
    yield 1;
    yield 'san';
    yield 3 + 3;
    yield true;
}

const iterador = crearGenerador();

console.log(iterador); // suspendend por defecto 
console.log(iterador.next()); // despierta y vuelve a dormir
console.log(iterador.next().value); // despierta y vuelve a dormir
console.log(iterador.next().value); // despierta y vuelve a dormir
console.log(iterador.next().value); // despierta y vuelve a dormir
console.log(iterador.next().done); // despierta y vuelve a dormir

// al terminar la cantidad de opciones cierra el generador

// ejemplo generador carrito de compras (dinamico)

function *generadorCarrito(carrito) {
    for(let i = 0; i < carrito.length; i++) {
        yield carrito[i];
    }
}

const carrito = ['producto1', 'producto2', 'producto3'];

const iteradorCarrito = generadorCarrito(carrito);

console.log(iteradorCarrito.next().value);
console.log(iteradorCarrito.next().value);
console.log(iteradorCarrito.next().value);
console.log(iteradorCarrito.next().done);