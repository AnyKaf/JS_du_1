let hodnotaFahrenheita = Number(prompt("Zadejte stupně Fahrenheita pro převod: "));
let hodnotaCelsia = (5 * (hodnotaFahrenheita - 32)) / 9
document.body.innerHTML += "<p> Hodnota " + hodnotaFahrenheita + "°F odpovídá " + Math.round(hodnotaCelsia*10)/10 + "°C </p>"