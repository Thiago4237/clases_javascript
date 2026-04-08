let elemento;

// documento --> siempre para seleccionar elementos 

elemento = document; // todo lo del html visto 
elemento = document.all; 
elemento = document.head; // datos de la etiqueta de head
elemento = document.body; // datos de la etiqueta del body
elemento = document.domain; // dominio donde ejecuta
elemento = document.forms; // dato de formularios
elemento = document.links; // dato de links o etiquetas a

// los html collection son similares a los arreglos
elemento = document.forms[0];
elemento = document.forms[0].id;
elemento = document.forms[0].method;
elemento = document.forms[0].classList;
elemento = document.forms[0].action;

elemento = document.links[4];
elemento = document.links[4].classList;
elemento = document.links[4].className;

// informacion mas concreta como imagenes contenidos a scrips asociados
elemento = document.images;
elemento = document.scripts;

console.log(elemento);