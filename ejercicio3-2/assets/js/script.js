//variable global para colores de tecla A, S y D
var colordivASD="";

//Definiendo colores para teclas Q, W y E
var colorQ="purple";
var colorW="grey";
var colorE="#6F4E37";

//Seleccionando el div con id 'key'
let divKey=document.getElementById('key');

//Añadiendo el escuchador de eventos para la pulsación de teclas
document.addEventListener('keydown', function (event) {
if (event.key.toLowerCase() === 'a') {
    colordivASD="pink";
    divKey.style.backgroundColor = colordivASD;
} else if (event.key.toLowerCase() === 's') {
    colordivASD="orange";
    divKey.style.backgroundColor = colordivASD;
} else if (event.key.toLowerCase() === 'd') {
    colordivASD="skyblue";
    divKey.style.backgroundColor = colordivASD;
} else if (event.key.toLowerCase() === 'q') {
    var hijo = document.createElement("div");
    hijo.style.width = "200px";
    hijo.style.height = "200px";
    hijo.style.border = "1px solid black";
    hijo.style.backgroundColor = colorQ;   
    document.body.appendChild(hijo);
} else if (event.key.toLowerCase() === 'w') {
    var hijo = document.createElement("div");
    hijo.style.width = "200px";
    hijo.style.height = "200px";
    hijo.style.border = "1px solid black";
    hijo.style.backgroundColor = colorW;
    document.body.appendChild(hijo);
} else if (event.key.toLowerCase() === 'e') {
    var hijo = document.createElement("div");
    hijo.style.width = "200px";
    hijo.style.height = "200px";
    hijo.style.border = "1px solid black";
    hijo.style.backgroundColor = colorE;
    document.body.appendChild(hijo);  
}
else{
    alert("Tecla no válida. Usa A, S, D, Q, W o E.");
}
})