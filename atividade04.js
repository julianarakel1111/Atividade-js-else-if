let valorcompra = 129.90;
let fretegratis = 150;
let frete = 19.90
let compratotal = (valorcompra >= fretegratis)

if (valorcompra >= fretegratis) {
    console.log("Total: " + (valorcompra) + " (frete Grátis)")
}
else {
    console.log("Total: " + (valorcompra + 19.90) + " (frete de R$ 19.90)" +
        " Faltam R$ 20.10 para ganhar frete grátis.")
}
