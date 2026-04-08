
const cardDiv = document.querySelector('.card') 

cardDiv.addEventListener('click', (e) => {
    console.log(e.target.classList)
    
    if(e.target.classList.contains('titulo')) {
        console.log('click en titulo')
    }
    else if(e.target.classList.contains('precio')) {
        console.log('click en precio')
    }
    else if(e.target.classList.contains('card')) {
        console.log('click en card')
    }

})