// declaracion de funcion base
sumar(); // js ejecuta en "2 vueltas" crea las funcines y luego ejecuta el codigo
function sumar() {
    console.log(2 + 2);
}
sumar(); // este llamado por la forma de declaracion sirve en cualquier lugar

// expresion de funcion 
const sumar2 = function() { // parece funcion y actua como una pero es una variable al hacer "las dos vueltas"
    console.log(3 + 3);
}
sumar2(); // este llamado por la forma de declaracion solo sirve si se hace despues de la funcion

