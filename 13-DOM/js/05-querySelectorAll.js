// query selector all 
// es la misma sintaxis que en query selector, es similar a la sintaxis de css

// la diferencia principal es que la all retorna todos los elementos que cumplen la condicion

const card = document.querySelectorAll('.card')
console.log(card)

// node list es similar a un arreglo de elementos 

// js retorna todo lo que encuentre siempre y cuando cumpla la condicion de busqueda 

// si no existe retorna un nodelist vacio (arreglo vacio)
const noExiste = document.querySelectorAll('.noExiste')
console.log(noExiste)

