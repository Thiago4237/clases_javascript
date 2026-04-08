// do while loop

let i = 10; // variable de control

do {

    if(i % 3 == 0 && i % 5 == 0 ) {
        console.log(`${i} fizzbuzz`)
    }
    else if (i % 5 == 0) {
        console.log(`${i} buzz`)
    }
    else if ( i % 3 == 0) {
        console.log(`${i} fizz`)
    }

    i++; // incremento 
}
while(i < 10) // condicion de parada