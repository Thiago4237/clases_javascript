const meses = ['Enero', 'Febrero', 'Marzo'];

console.table(meses);

// agregar al final del arreglo 
meses.push('Abril');
meses.push('Mayo');

console.table(meses);

// ejemplo practico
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

// unshift agrega al inicio del arreglo
carrito.unshift(producto3); 

// mostrar como tabla 
console.table(carrito);


