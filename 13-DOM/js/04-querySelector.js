// queyselector solo retorna el primero que encuentra, pero si no existe no retorna nada 
// se puede escribir tan especifico como se requiera 

const card = document.querySelector('.card')
console.log(card)

// podemos tener selectores especificos como en css, el espacio indica que es hijo
const info = document.querySelector('.premium .info')
console.log(info)

// seleciona el segundo card de hospedaje 
const segundoCard = document.querySelector('section.hospedaje .card:nth-child(2)')
console.log(segundoCard)

// query selector permite tambien buscar por los ids no solo por las clases, usando
// la misma sintaxis de css
const formulario = document.querySelector('#formulario')
console.log(formulario)
// si hay dos ids iguales coge el primero que encuentre 

// se pueden seleccionar elementos html por medio de su etiqueta 
const navegacion = document.querySelector('nav')
console.log(navegacion)

// se puede hacer uso de combinaciones de varias cosas 