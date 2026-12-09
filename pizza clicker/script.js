let pizzaPng = document.getElementById("pizza_img")

let pizza = 0;

let win_scr = document.getElementById("win")



ui_update();

function slice() {
    pizza += 1
    ui_update();
    if (pizza === 10) {
        win()
    }
}

function win() {
    win_scr.style.display = "block";
}

function ui_update() {
    document.getElementById("pizza").innerHTML = "Aantal pizza's: " + pizza

}

function reset() {
    pizza = 0
    document.getElementById("pizza").innerHTML = "Aantal pizza's: " + pizza
    win_scr.style.display = "none";
}

function yes() {
    win_scr.style.display = "none";
}
