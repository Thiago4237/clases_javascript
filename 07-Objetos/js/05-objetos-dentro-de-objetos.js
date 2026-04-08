const producto = {
    nombre: 'monitor',
    precio: 300,
    disponible: true,
    informacion: {
        peso: '1kg',
        medida: '1m'
    }
};
console.log(producto);

// acceso sintaxis punto a objeto dentro de objeto 
console.log(producto.informacion);
console.log(producto.informacion.peso);

// se pueden tener objetos dentro de objetos segun sea necesario (formando un arbol mas complejo)

// agregar objeto dentro de objeto 
producto.informacion.fabricante = {
    pais: 'china',
    contacto: '555-555-5555'
};

console.log(producto.informacion.fabricante);
console.log(producto.informacion.fabricante.pais);