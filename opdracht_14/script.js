let drank =prompt("wat wilt u drinken water cola of koffie?");
let drankje = document.getElementById("tekst");

if(drank === "water"){
    drankje.innerHTML = "Goed bezig, lekker gezond 💧"
} 

if(drank ==="cola"){
    drankje.innerHTML = "Je krijgt een blikje cola 🥤"
}

if(drank ==="koffie"){
    drankje.innerHTML = "Energie incoming ☕"
}