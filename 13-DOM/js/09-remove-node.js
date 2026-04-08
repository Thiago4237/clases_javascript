// remove elimina lo asociado al selector
const prim = document.querySelector('a')
prim.remove(); 
console.log(prim) 


// eliminar desde el padre
const nav = document.querySelector('nav')
console.log(nav.children)
nav.removeChild(nav.children[2])

