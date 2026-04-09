// iteradores "nuevos"

const ciudades = ['Londres', 'New York', 'Madrid', 'Paris'];
const ordenes = new set([123, 231, 131, 102]);
const datos = new Map();

datos.set('nombre', 'San');
datos.set('profesion', 'Desarrollador Web');

// default iterator
for (let ciudad of ciudades) {
    console.log(ciudad); // valor del arreglo
}
for (let orden of ordenes) {
    console.log(orden); // valor del set
}
for (let dato of datos) {
    console.log(dato); // valor del map
}

// keys iterator
for (let key of ciudades.keys()) {
    console.log(key); // llave del arreglo 
}
for (let key of ordenes.keys()) {
    console.log(key); // llave del set
}
for (let key of datos.keys()) {
    console.log(key); // llave del map
}

// values iterator
for (let value of ciudades.values()) {
    console.log(value); // valor del arreglo
}
for (let value of ordenes.values()) {
    console.log(value); // valor del set
}
for (let value of datos.values()) {
    console.log(value); // valor del map
}

// iterador entries (devuelve llave y valor)
for (let entry of ciudades.entries()) {
    console.log(entry); // llave y valor del arreglo 
}
for (let entry of ordenes.entries()) {
    console.log(entry); // llave y valor son el mismo valor del set 
}
for (let entry of datos.entries()) {
    console.log(entry); // llave y valor del map 
}
