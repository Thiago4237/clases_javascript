
for(let i = 0; i < 10; i++) {
    if (i === 5) {
        console.log("cinco")
        // break // termina la ejecucion
        // continue // salta a la ejecucion siguiente 
    }
    console.log(`numero: ${i}`)
}

// ejemplo practico
const carrito = [
    {nombre: 'prod 1', precio: 100, descuento: false},
    {nombre: 'prod 2', precio: 200, descuento: false},
    {nombre: 'prod 3', precio: 300, descuento: true},
    {nombre: 'prod 4', precio: 400, descuento: false},
    {nombre: 'prod 5', precio: 500, descuento: false}
]

for(let i = 0; i < carrito.length; i++) {
    
    if(carrito[i].descuento) {
        console.log(`${carrito[i].nombre} tiene un descuento activo`)
        continue
    }
    
    console.log(carrito[i].nombre)
}