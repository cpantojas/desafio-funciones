function pintar(elemento){
    elemento.style.backgroundColor = "black";
}

const div1 = document.getElementById("div1");
div1.addEventListener("click", function(){pintar(div1)});

const div2 = document.getElementById("div2");
div2.addEventListener("click", function(){pintar(div2)});

const div3 = document.getElementById("div3");
div3.addEventListener("click", function(){pintar(div3)});

const div4 = document.getElementById("div4");
div4.addEventListener("click", function(){pintar(div4)});