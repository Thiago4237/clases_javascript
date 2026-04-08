const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio'];

const carrito = [
    { nombre: 'Monitor 27 Pulgadas', precio: 500 },
    { nombre: 'Televisión', precio: 100 },
    { nombre: 'Tablet', precio: 200 },
    { nombre: 'Audifonos', precio: 300 },
    { nombre: 'Teclado', precio: 400 },
    { nombre: 'Celular', precio: 700 },
]

// every --> se deben de cumplir la condicion en todos los registros 

// debe cumplir todos 
const resultado = carrito.every( prod => prod.precio < 500);
console.log(resultado)

// almenos uno debe cumplir
const resultado2 = carrito.some( prod => prod.precio < 500);
console.log(resultado2)