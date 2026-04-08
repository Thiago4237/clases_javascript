const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio'];

const carrito = [
    { nombre: 'Monitor 27 Pulgadas', precio: 500 },
    { nombre: 'Televisión', precio: 100 },
    { nombre: 'Tablet', precio: 200 },
    { nombre: 'Audifonos', precio: 300 },
    { nombre: 'Teclado', precio: 400 },
    { nombre: 'Celular', precio: 700 },
]

// comprobar si un valor existe en un arreglo 

// forma manual
meses.forEach((mes) => {
    if (mes === 'Enero'){
        console.log(mes)
    }
})  

// busqueda de forma mas simple
const resultado = meses.includes('Enero') // includes funciona solo para arrays simples
console.log(resultado);

// en arreglo de objetos se usa some
const existe = carrito.some( (prod) => {
    return prod.nombre === 'Celular'
})
const existe2 = carrito.some( prod => prod.nombre === 'Celular')
console.log(existe);

// en un arreglo tradicional o de indices 
const existe3 = meses.some( mes => mes === 'Marzo')
console.log(existe3)