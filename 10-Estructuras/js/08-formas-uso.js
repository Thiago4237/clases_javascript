
// en los true no es necesario especificarlos
const autenticado = true;

if (autenticado == true) {
    console.log("aut");
}

if (autenticado) {
    console.log("aut");
}

// es bueno identificar un orden correcto de ejecucion por la naturaleza del if
const puntaje = 500;

if (puntaje > 400) {
    console.log("buen puntaje");
}
else if (puntaje > 300) {
    console.log("excelente puntaje");
}
