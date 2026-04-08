// event bubbling
// presiona un evento y propaga a muchos otros lugares no esperados

const cardDiv = document.querySelector('.card') 
const inofDiv = document.querySelector('.info') 
const titulo = document.querySelector('.titulo') 


cardDiv.addEventListener('click', (e) => {
    e.stopPropagation()
    console.log('click card')
})
inofDiv.addEventListener('click', (e) => {
    e.stopPropagation()
    console.log('click info')
})
titulo.addEventListener('click', (e) => {
    e.stopPropagation()
    console.log('click titulo')
})