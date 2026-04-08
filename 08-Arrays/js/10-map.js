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

const carroMap = carrito.map( function(producto) { return `${producto.nombre} - Precio: $${producto.precio}`;});
const carroForeach = carrito.forEach( function (producto) { return `${producto.nombre} - Precio: $${producto.precio}`; });

console.log(carroMap);
console.log(carroForeach);

// map y foreach son similares en sintaxis 
// map crea un arreglo nuevo mientras que foreach no retorna nada

