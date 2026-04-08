// seleccionar elementos es el paso inicial para poder hacer manipulacion
// ahora se pueden hacer cosas con los elementos seleccionados 

const encabezado = document.querySelector('.contenido-hero h1')
console.log(encabezado)

// ejemplo de acceso al texto 
console.log(encabezado.innerText) // muestra el texto siempre que no este oculto
console.log(encabezado.textContent) // muestra el texto siempre
console.log(encabezado.innerHTML) // muestra el html 

// se puede hacer encadenamiento para seleciones mas rapidas de objetos
const textoEncabezado = document.querySelector('.contenido-hero h1').textContent
console.log(textoEncabezado)

// se puede usar el selector para realizar modificaciones 
document.querySelector('.contenido-hero h1').textContent = 'nuevo heading'

// se puede agregar con uso de variables nuevas
let nuevo = 'nuevo modificado'
document.querySelector('.contenido-hero h1').textContent = nuevo

// tambien permite modificar imagenes 
const img = document.querySelector('.card img')
console.log(img)
img.src = 'img/hacer2.jpg'