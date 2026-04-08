// los ids no son repetibles por documento, en caso de tener dos ids iguales
// se retorna la info del primero que encuentre, igual es algo que no se debe hacer 

// el case sensitive es importante
const formulario = document.getElementById('formulario')
console.log(formulario)

// cuando no existe retorna un null 
const noExiste = document.getElementById('noExiste')
console.log(noExiste)

