// maps
// mejor performance que un objeto 
// son listas de llave y valor

// creacion de maps
const cliente = new Map();

// para agregar es con set y se pone llave y valor
cliente.set('nombre', 'Santiago');
cliente.set('tipo', 'Premium');
cliente.set('saldo', 500);

// tamaño
let tamanio = cliente.size;

// si un valor existe
let tiene = cliente.has('nombre'); // true

// obtener un valor
let nombre = cliente.get('nombre'); // Santiago 

// eliminar un valor
cliente.delete('saldo'); // true

// limpiar el map
cliente.clear();

// se puede inicializar con valores
const paciente = new Map([['Nombre', 'Pacient'], ['Edad', 30]]);
// permite reescribir el valor
paciente.set('Nombre', 'Juan');

// los maps son iterables
paciente.forEach( (datos, llave) => {
    console.log(`${llave}: ${datos}`);
})