const producto = {
    nombre: 'monitor',
    precio: 300,
    disponible: true,
};
console.log(producto);

// forma clasica de hacerlo 
const nombreP = producto.nombre;
console.log(nombreP);

// forma mas actual 
// crea la variable nombre y le asigna el valor de la propiedad nombre del objeto producto

// destructuring

// const { nombre } = producto; 
// const { precio } = producto; 
// console.log(nombre);
// console.log(precio);

// se puede simplificar mas 
const { nombre, precio, disponible, noExiste } = producto; 
console.log(nombre);
console.log(precio);
console.log(disponible);
console.log(noExiste); // undefined porque no existe la propiedad en el objeto

