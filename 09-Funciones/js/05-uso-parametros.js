// uso de parametros y argumentos

// uso de parametros
function sumar(num1, num2) {
    console.log(num1 + num2);
}
// llamado indicando los parametros
sumar(2,3);
sumar(20,3.2);

// declaracion
function saludar(nombre, apellido) {
    console.log(`hola ${nombre} ${apellido} `)
}

// llamado
saludar('santiago', 'loaiza');
saludar('santiago');
saludar(); // undefined en valores no pasados

