// arrow function

// funcion clasica 
const aprendiendo1 = function (tecnologia, tecnologia2) {
    console.log(`aprendiendo ${tecnologia} y ${tecnologia2}`);
} 
aprendiendo1('js', 'node js');

// arrow de una linea
const aprendiendo2 = (tecnologia, tecnologia2) => console.log(`aprendiendo ${tecnologia} y ${tecnologia2}`);

// si solo es un parametro se puede dejar sin parentesis
const aprendiendo3 = tecnologia => console.log(`aprendiendo ${tecnologia}`);


aprendiendo2('javascript', 'node');