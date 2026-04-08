const carrito = [];

// definicion de un producto
function Producto(nombre, precio) {
    this.nombre = nombre;
    this.precio = precio;
    this.disponible = true;
}

const producto1 = new Producto('Monitor 20 pulgadas', 500);
const producto2 = new Producto('Television 50 pulgadas', 700);
const producto3 = new Producto('Tablet', 300);
const producto4 = new Producto('Audifonos', 200);
const producto5 = new Producto('Teclado', 50);
const producto6 = new Producto('Celular', 800);

// esta forma modifica la referencia del arreglo original

// push agrega al final, ultima posicion libre 
carrito.push(producto1); 
carrito.push(producto2);
carrito.push(producto4);

// unshift agrega al inicio del arreglo
carrito.unshift(producto3); 

// mostrar como tabla 
console.table(carrito);

// eliminar ultimo elemento del arreglo
carrito.pop(); 
console.table(carrito);

// elimina el primer elemento del arreglo
carrito.shift();  
console.table(carrito);

// eliminar un elemento en especifico del arreglo
carrito.splice(1, 1); // desde donde, cuantos
console.table(carrito);