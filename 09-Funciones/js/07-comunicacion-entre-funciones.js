// llamado y comunicacion entre funciones 

iniciarApp();

function iniciarApp() {
    console.log("inciando app");
    segundaFuncion();
}

function segundaFuncion() {
    console.log("segunda funcion");
    usuarioAutenticado('usu');
}

function usuarioAutenticado(usuario = 'invitado') {
    console.log("autenticando, espere....");
    console.log(`${usuario} autenticado exitosamente`);
}