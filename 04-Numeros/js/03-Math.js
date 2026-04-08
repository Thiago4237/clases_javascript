// math es una funcion global de js

let resultado; 

resultado = Math.PI; // numero pi
resultado = Math.round(2.8); // redondea al numero mas cercano
resultado = Math.ceil(2.1); // redondea hacia arriba
resultado = Math.floor(2.9); // redondea hacia abajo
resultado = Math.sqrt(144); // raiz cuadrada
resultado = Math.abs(-500); // valor absoluto
resultado = Math.pow(8, 3); // 8 elevado a la 3
resultado = Math.min(3,5,1,6,8,-2); // numero minimo
resultado = Math.max(3,5,1,6,8,-2); // numero maximo
resultado = Math.random(); // numero aleatorio entre 0 y 1
resultado = Math.round(Math.random() * 100); // numero aleatorio
resultado = Math.floor(Math.random() * 30 + 1); // numero aleatorio entre 1 y 30

console.log(resultado);