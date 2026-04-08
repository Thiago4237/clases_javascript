function Producto(nombre, precio) {
    this.nombre = nombre;
    this.precio = precio;
    this.disponible = true;
}

const carrito = [
    new Producto('Monitor 20 pulgadas', 500),
    new Producto('Television 50 pulgadas', 700),
    new Producto('Tablet', 300),
    new Producto('Audifonos', 200),
    new Producto('Teclado', 50),
    new Producto('Celular', 800)
];

console.table(carrito);

// itera el dato completo
for(let i = 0; i < carrito.length; i++) {
    console.log(`${carrito[i].nombre} - Precio: $${carrito[i].precio}`);
}

// itera la informacion del array con un array method
carrito.forEach( producto => console.log(`${producto.nombre} - Precio: $${producto.precio}`));
