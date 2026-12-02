let title = document.getElementById("title");



function lightmode(){
 title.style.color="black"
 document.body.style.backgroundColor="white"
 document.getElementById("emoji").innerText="☀️"
 document.getElementById("btn").style.color="black"
}

function darkmode(){
 title.style.color="white"
 document.body.style.backgroundColor="black"
 document.getElementById("emoji").innerText="🌙"
 document.getElementById("btn").style.color="white"
}

