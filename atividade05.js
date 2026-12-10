let bateria = 0.10;
let carregando = true;

if (bateria >= 0.20 && carregando === true) {
    console.log(bateria * 100 + "% Bateria carregando")
}
else{
    console.log("Bateria em " + (bateria * 100) + "% Modo economia ativado.")
}


