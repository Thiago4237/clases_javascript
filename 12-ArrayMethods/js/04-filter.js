const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio'];

const carrito = [
    { nombre: 'Monitor 27 Pulgadas', precio: 500 },
    { nombre: 'Televisión', precio: 100 },
    { nombre: 'Tablet', precio: 200 },
    { nombre: 'Audifonos', precio: 300 },
    { nombre: 'Teclado', precio: 400 },
    { nombre: 'Celular', precio: 700 },
]

// filter crea un nuevo arreglo basado en el parametro indicado
let carritoFiltrado = carrito.filter(prod => prod.precio <= 300)
console.log(carritoFiltrado)

carritoFiltrado = carrito.filter(prod => prod.precio >= 500)
console.log(carritoFiltrado)

carritoFiltrado = carrito.filter(prod => prod.nombre !== 'Audifonos')
console.log(carritoFiltrado)

carritoFiltrado = carrito.filter(prod => prod.nombre === 'Audifonos')
console.log(carritoFiltrado)
