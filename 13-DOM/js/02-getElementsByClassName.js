// seleccionar elementos por clase

// la clase se debe escribir tal cual esta en el html 
const header = document.getElementsByClassName("header")
console.log(header)

const hero = document.getElementsByClassName("hero")
console.log(hero)

// si las clases existen mas de una vez
const contenedores = document.getElementsByClassName("contenedor")
console.log(contenedores)

// si la clase no existe
const noExiste = document.getElementsByClassName("noExiste")
console.log(noExiste)