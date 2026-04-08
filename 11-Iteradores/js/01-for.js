// for loop
for (let i = 0; i <= 10; i++) {
    console.log(`numero ${i}`);
}

// ejemplo con estructura de control
for (let i = 0; i <= 20; i++) {
    if (i % 2 == 0) {
        console.log(`${i} es par`);
    }
    else {
        console.log(`${i} es impar`);
    }
}

// ejemplo con aarays
const carrito = [
    {nombre: 'prod 1', precio: 100},
    {nombre: 'prod 2', precio: 200},
    {nombre: 'prod 3', precio: 300},
    {nombre: 'prod 4', precio: 400},
    {nombre: 'prod 5', precio: 500}
]

console.log(carrito[0])

for(let i = 0; i < carrito.length; i++) {
    console.log(carrito[i])
    console.log(carrito[i].nombre)
}