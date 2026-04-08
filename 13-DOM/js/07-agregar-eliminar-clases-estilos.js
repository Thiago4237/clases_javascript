// js permite modificar el css del documento, agregando o quitando 

const enc = document.querySelector('h1')
console.log(enc)

// las mismas propiedades usables en css existen solo cambia el case usado 
enc.style.backgroundColor = 'red'
enc.style.fontFamily = 'Arial'
enc.style.textTransform = 'uppercase'
// lo recomendable es simplemente quitar o agregar clases ya que los estilos son de css no de js

const card = document.querySelector('.card')

// puede agregar clases
card.classList.add('nueva-clase', 'segunda-clase')
console.log(card.classList)

// puede eliminar clases
card.classList.remove('card')
console.log(card.classList)