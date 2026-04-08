// eventos en formulario 
const form = document.querySelector('#formulario')

form.addEventListener('submit', validarForm)

function validarForm(e) {

    e.preventDefault() // evita comportamiento por defecto del action del form

    console.log(e)
    console.log(e.target.action)
}

