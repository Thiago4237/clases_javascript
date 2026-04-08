// for of

const pendientes = ['tarea', 'comer', 'proyecto', 'estudiar js']

const carrito = [
    {nombre: 'prod 1', precio: 100},
    {nombre: 'prod 2', precio: 200},
    {nombre: 'prod 3', precio: 300},
    {nombre: 'prod 4', precio: 400},
    {nombre: 'prod 5', precio: 500}
]

for (let pendiente of pendientes) {
    console.log(pendiente)
}

for( let producto of carrito) {
    console.log(producto)
    console.log(producto.nombre)
}