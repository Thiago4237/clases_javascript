const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio'];

const carrito = [
    { nombre: 'Monitor 27 Pulgadas', precio: 500 },
    { nombre: 'Televisión', precio: 100 },
    { nombre: 'Tablet', precio: 200 },
    { nombre: 'Audifonos', precio: 300 },
    { nombre: 'Teclado', precio: 400 },
    { nombre: 'Celular', precio: 700 },
]

// explicacion de reduce

// con un foreach
let total = 0;
carrito.forEach(prod => total += prod.precio)
console.log(total)

// con un reduce
total = carrito.reduce((total, producto) => total + producto.precio, 0)
console.log(total)

