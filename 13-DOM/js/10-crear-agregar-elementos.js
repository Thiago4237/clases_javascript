const enlace = document.createElement('a')
// agregando el textp
enlace.textContent = 'nuevo enlace'
// agregar href
enlace.href= '/nuevo-enlace'
// terget
enlace.target = '_blank'

// seleccionar donde debe ir 
const nav = document.querySelector('nav')

// agrega al final de los hijos disponibles 
nav.appendChild(enlace)

// se puede agregar en un lugar especifico 
console.log(nav.children)
nav.insertBefore(enlace, nav.children[1]) 
// si no se indica el nodo de referencia genera error

// creacion de un card de forma dinamica 
const parrafo1 = document.createElement('p')
parrafo1.textContent = 'concierto'
parrafo1.classList.add('categoria', 'concierto')

const parrafo2 = document.createElement('p')
parrafo2.textContent = 'rock'
parrafo2.classList.add('titulo')

const parrafo3 = document.createElement('p')
parrafo3.textContent = '$800 por persona'
parrafo3.classList.add('precio')

// crear div de info
const info = document.createElement('div')
info.classList.add('info')

info.appendChild(parrafo1)
info.appendChild(parrafo2)
info.appendChild(parrafo3)

const img = document.createElement('img')
img.src = 'img/hacer2.jpg'
img.alt = 'img de rock'

const card = document.createElement('div')
card.classList.add('card')
card.appendChild(img)
card.appendChild(info)

// insertar en el html 
const contenedor = document.querySelector('.hacer .contenedor-cards')
contenedor.appendChild(card) // agrega al final
contenedor.insertBefore(card, contenedor.children[0]) 