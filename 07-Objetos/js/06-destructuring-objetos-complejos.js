const producto = {
    nombre: 'monitor',
    precio: 300,
    disponible: true,
    informacion: {
        medida:  {
            peso: '1kg',
            medida: '1m'
        },
        fabricante: {
            pais: 'china',
            contacto: '555-555-5555'
        }
    },
};
console.log(producto);

// destructuring con objetos dentro de objetos
const { nombre, informacion: { medida, medida: { peso } } } = producto;
console.log(nombre);
console.log(medida); // crea medida, la otra indica el ingreso
console.log(peso); // crea la variable indicada mas al fondo a la cual se desea acceder

