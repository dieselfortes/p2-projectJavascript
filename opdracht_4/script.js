let outputText = document.getElementById("leeftijd");
let geboortejaar = prompt("In welk jaar ben je geboren?");
const jaar = new Date().getFullYear();
let leeftijd = jaar - geboortejaar;
outputText.innerHTML = "Hallo, je bent ongeveer " + leeftijd + " jaar oud!";