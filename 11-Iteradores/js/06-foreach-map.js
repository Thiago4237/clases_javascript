// foreach

// ejemplo con array simple
const pendientes = ['tarea', 'comer', 'proyecto', 'estudiar js']

pendientes.forEach( (pendiente, indice) => {
    console.log(`${indice}: ${pendiente}`)
})

// ejemplo practico con array de objetos
const carrito = [
    {nombre: 'prod 1', precio: 100},
    {nombre: 'prod 2', precio: 200},
    {nombre: 'prod 3', precio: 300},
    {nombre: 'prod 4', precio: 400},
    {nombre: 'prod 5', precio: 500}
]

// foreach --> no crea arreglo nuevo 
carrito.forEach( (producto) => console.log(`${producto.nombre} cuesta ${producto.precio}`))

// map --> crea arreglo nuevo
const arreglo2 = carrito.map( (producto) => `${producto.nombre} cuesta ${producto.precio}`)

console.log(arreglo2)