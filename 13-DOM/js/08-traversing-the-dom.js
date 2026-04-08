// en js todo se conecta al documento, la fomra en que se recorre
// se conoce como traversing the dom

const nav = document.querySelector('nav.navegacion')

console.log(nav)
console.log(nav.childNodes) // los espacios en blanco son considerados elementos (saltos de linea en el html)
console.log(nav.children) // este no considera espacios basura solo los "hijos"
console.log(nav.firstElementChild) // se puede seleccionar al primer elemento
console.log(nav.lastElementChild) // se puede seleccionar al ultimo elemento

// children retorna algo similiar a un arreglo, y se puede acceder de forma similar
console.log(nav.children[3].nodeName)
console.log(nav.children[3].nodeType)


const card = document.querySelector('.card')
console.log(card)

// en este caso se esta accediendo a los elementos hijo
console.log(card.children)
console.log(card.children[1])
console.log(card.children[1].children)
console.log(card.children[1].children[1])
console.log(card.children[1].children[1].textContent)
card.children[1].children[1].textContent = 'nuevo desde travesing the dom'
console.log(card.children[1].children[1].textContent)
console.log(card.children[0].src)
card.children[0].src = 'img/hacer3.jpg'
console.log(card.children[0].src)

// tambien se puede acceder a los emlementos padre 
console.log(card.parentNode) // toma en cuenta espacios
console.log(card.parentElement) // toma en cuenta los validos 
console.log(card.parentElement.parentElement) // se pueden usar tantos como sea necesario

// tambien se puede seleccionar elementos considerados hermanos 
console.log(card) // objeto actual
console.log(card.nextElementSibling) // pemrite ir al siguiente elemento hermano 
console.log(card.nextElementSibling.nextElementSibling) // se puede usar tantas veces como sea necesario

const ultimoCard = document.querySelector('.card:nth-child(4)')

console.log(ultimoCard)
console.log(ultimoCard.previousElementSibling) // busca al hermano anterior 

