const btn = document.querySelector('.btn-flotante')
const footer = document.querySelector('.footer')

// se agrega un evento al btn seleccionado
btn.addEventListener('click', mostrarOcultarFooter)

// funcion que muestra u oculta agregando y eliminando clases 
function mostrarOcultarFooter() {
    
    let texto = 'Idioma y moneda'
    
    if (footer.classList.contains('activo')) {
        footer.classList.remove('activo')
        btn.classList.remove('activo')
        // this.classList.remove('activo') // como es el boton el que ejecuta la funcion se puede usar this
    }
    else {
        footer.classList.add('activo')
        btn.classList.add('activo')
        texto = 'X Cerrar'
    }
    
    this.textContent = texto
}

