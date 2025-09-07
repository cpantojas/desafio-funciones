function pintar(elemento,color="green"){
    elemento.style.backgroundColor = color;
}

const ele = document.getElementById("ele1");
//pintando con color por defecto verde
pintar(ele);
//escuchando el evento click y pintando de amarillo
ele.addEventListener("click", function(){pintar(ele,"yellow")});
