// object literal
const producto = {
    nombre: 'monitor',
    precio: 300,
    disponible: true,
};


// object constructor
function Producto(nombre, precio){
    this.nombre = nombre;
    this.precio = precio;
    this.disponible = true;
}

const producto2 = new Producto('laptop', 800);
const producto3 = new Producto('teclado', 50);

console.log(producto2);
console.log(producto3);