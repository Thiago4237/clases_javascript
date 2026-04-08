// los arreglos no se pueden sellar como los objetos y permiten 
// modificar sus elementos incluso si el arreglo es una constante

const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto'];

console.table(meses);

meses[0] = 'Nuevo Enero';

// no rellena solo registra la posicion
meses[10] = 'Nuevo mes';

console.table(meses);
