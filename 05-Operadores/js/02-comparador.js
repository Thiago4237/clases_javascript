const num1 = 20;
const num2 = "20";
const num3 = 30;

// numeros iguales ( comparador no estricto, por valor)
console.log(num1 == num3); // true
console.log(num1 == num2); // true

// numeros iguales ( comparador estricto, por valor y tipo)
console.log(num1 === num2); // false
console.log(typeof num1);
console.log(typeof num2);

// numero iguales garantizando tipo y valor
console.log(num1 === parseInt(num2)); // true

// diferente
const pass1 = "admin";
const pass2 = "Admin";

// comparador no estricto
console.log(pass1 != pass2); // true
console.log(num1 != num2);

// comparador estricto
console.log(num1 !== num2);
console.log(num1 !== parseInt(num2));
