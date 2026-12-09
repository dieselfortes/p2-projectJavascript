let redbull = 0; 

let button = document.getElementById("button");

let reset = document.getElementById("reset");

function addRedbull() {
    redbull += 1
    document.getElementById("redbull").innerHTML = redbull;
    if (redbull > 10){
    document.getElementById("notify").innerHTML = "rustig aan!";
}
}


function resetRedbull(){
    redbull = 0
    document.getElementById("redbull").innerHTML = redbull;
    document.getElementById("notify").innerHTML = "goed bezig";
}

