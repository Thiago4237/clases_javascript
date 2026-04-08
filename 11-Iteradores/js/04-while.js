// while loop

let i = 0; // variable controladora

// ejemplo de fizzbuzz
while(i < 10) { // condicion que se ejecuta siempre que sea verdadera
    
    if(i % 3 == 0 && i % 5 == 0) {
        console.log(`${i} fizzbuzz`)
    }
    else if (i % 5 == 0) {
        console.log(`${i} buzz`)
    }
    else if ( i % 3 == 0) {
        console.log(`${i} fizz`)
    }
    
    i++; // incremento del controlador
}

i = 0; 

while(i <= 20){
    console.log(`${i} ` + ((i % 2 == 0) ? 'es par': 'es impar'))
    i++;
}