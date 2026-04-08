const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio'];

const carrito = [
    { nombre: 'Monitor 27 Pulgadas', precio: 500 },
    { nombre: 'Televisión', precio: 100 },
    { nombre: 'Tablet', precio: 100 },
    { nombre: 'Audifonos', precio: 300 },
    { nombre: 'Teclado', precio: 400 },
    { nombre: 'Celular', precio: 700 },
]

// metodo find --> crea arreglo segun la condicion revisada
// .find retorna el primer elemento que cumple la condicion 
// si no hay alguno que cumple retorna undefined

// con foreach
let resultado = ''

carrito.forEach((prod, i) => {
    if (prod.nombre === 'Tablet') {
        resultado = prod
    }
})
console.log(resultado)

// con find
resultado = carrito.find(prod => prod.nombre === 'Tablet')
console.log(resultado)

resultado = carrito.find(prod => prod.precio === 100)
console.log(resultado)