// parametros por defecto 

function saludar(nombre = 'desconocido', apellido = '') {
    console.log(`hola ${nombre} ${apellido} `)
}

saludar('santiago', 'loaiza');
saludar('santiago');
saludar(); 

