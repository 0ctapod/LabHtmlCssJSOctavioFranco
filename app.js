let cuenta = 0;

const elemento = document.getElementById("cuenta");

const botonIncremento = document.getElementById("btnIncrementarCuenta");

const botonDisminuir = document.getElementById("btnDisminuirCuenta");

function aumentar() {
    cuenta++;
    if (cuenta >= 10) {
        elemento.style.color = "red"
    } else {
        elemento.style.color = "#eee";
    };
    elemento.textContent = cuenta;
};

function disminuir() {
    cuenta--;
    if (cuenta >= 10) {
        elemento.style.color = "red"
    } else {
        elemento.style.color = "#eee"
    };
    elemento.textContent = cuenta;
};

botonIncremento.addEventListener("click", aumentar);

botonDisminuir.addEventListener("click", disminuir);