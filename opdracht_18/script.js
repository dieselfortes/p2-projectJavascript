let wachtwoord = document.getElementById("wachtwoord");
let melding = document.getElementById("melding");

wachtwoord.addEventListener("input", function () {
    if (wachtwoord.value.length < 6) {
        melding.textContent = "te kort";
    } else {
        melding.textContent = "sterk wachtwoord";
    }
});