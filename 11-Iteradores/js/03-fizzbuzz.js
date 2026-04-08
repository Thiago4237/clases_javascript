// fizzbuzz multiplos 3 imprimir fizz, los de 5 buzz, los de 3 y 5 fizzbuzz con 100 numeros

for(let i = 0; i < 100; i++) {
    if(i % 3 == 0 && i % 5 == 0 || i % 15 == 0) {
        console.log(`${i} fizzbuzz`)
    }
    else if (i % 5 == 0) {
        console.log(`${i} buzz`)
    }
    else if ( i % 3 == 0) {
        console.log(`${i} fizz`)
    }
}
