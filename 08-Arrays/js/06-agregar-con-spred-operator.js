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

// agregar elementos usando spreed operator

let resultado;

resultado = [...carrito, producto1];
resultado = [...resultado, producto2];
resultado = [producto4, ...resultado];

// mostrar como tabla 
console.table(carrito);
console.table(resultado);
