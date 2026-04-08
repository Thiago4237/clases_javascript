const producto = {
    nombre: 'monitor',
    precio: 300,
    disponible: true,
    imagen: 'imagen_desde_definicio.jpg'
};
console.log(producto);

// agregar propiedades en objeto 
// se usa sintaxis de punto un nombre no existente, se usa el = para asignar el valor
producto.imagen2 = 'imagen_desde_ejecucion.jpg'; 
console.log(producto);

// eliminar propiedades del objeto
// usar palabra reservada delete y el nombre de la propiedad 
delete producto.disponible;
console.log(producto);

