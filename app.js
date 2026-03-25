let contador = 0;
let contadorHtml = document.getElementById("contador");

contadorHtml.innerHTML = contador;

let aumentar = document.getElementById("btnAumentar");
let disminuir = document.getElementById("btnDisminuir");

aumentar.addEventListener("click", function(){
    contador++;
    contadorHtml.innerHTML = contador;

    if(contador >= 10) {
        contadorHtml.classList.add("cambio-color-contador");
    }
});

disminuir.addEventListener("click", function(){
    contador--;
    contadorHtml.innerHTML = contador;

    if(contador < 10) {
        contadorHtml.classList.remove("cambio-color-contador");
    }
});