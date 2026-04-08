const meses1 = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio'];

const carrito = [
    { nombre: 'Monitor 27 Pulgadas', precio: 500 },
    { nombre: 'Televisión', precio: 100 },
    { nombre: 'Tablet', precio: 200 },
    { nombre: 'Audifonos', precio: 300 },
    { nombre: 'Teclado', precio: 400 },
    { nombre: 'Celular', precio: 700 },
]

// agregar con spreed operator 

// no modifica el arreglo original (los datos originales)
let meses = [...meses1, 'Agosto']
console.log(meses)

meses = ['inicia', ...meses]
console.log(meses)

// uso de spread operator con objetos para agregar al array 
const prod = { nombre: 'disco duro', precio: 1000 } // esto no es iterable y genera error
const prod2 = { nombre: 'grafica', precio: 1000 } // esto no es iterable y genera error
let carrito2 = [...carrito, prod]
carrito2 = [prod2, ...carrito2]
console.log(carrito2)