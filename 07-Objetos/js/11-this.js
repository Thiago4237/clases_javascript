const producto = {
    nombre: 'monitor',
    precio: 300,
    disponible: true,
    mostrarInfo: function() {
        console.log(`El producto: ${this.nombre} tiene un precio de: $${this.precio}`);
    }
};

// this dentro de un objeto hace referencia a la propiedad que tiene el mismo 
// es decir los valores dentro del mismo objeto no fuera de este

// this es una palabra reservada que hace referencia al objeto actual

// llamado a funcion dentro del objeto 
producto.mostrarInfo();