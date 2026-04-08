const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio'];

const carrito = [
    { nombre: 'Monitor 27 Pulgadas', precio: 500 },
    { nombre: 'Televisión', precio: 100 },
    { nombre: 'Tablet', precio: 200 },
    { nombre: 'Audifonos', precio: 300 },
    { nombre: 'Teclado', precio: 400 },
    { nombre: 'Celular', precio: 700 },
]

meses.forEach( (mes, i) => {
    if (mes === 'Abril') {
        console.log(i) // indice reportado 
        console.log(mes) // valor en el indice
    }
})

// metodo fine index para encontrar el indice del valor mas facil
const indice = meses.findIndex( mes => mes === 'Abril')
console.log(indice);

// encontrar en un arreglo de objetos, selecciona el primero que encuentre
const indice2 = carrito.findIndex(prod => prod.precio === 100)
console.log(indice2)