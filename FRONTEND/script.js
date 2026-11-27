const nomeRecruta = "Ygor"

let nivelAtual = 1

const nomeMissao = "aprendendo java script com IA"

console.log(nomeRecruta)
console.log(nivelAtual)
console.log(nomeMissao)


// alterar nome no html

const statusElemento = document.getElementById("statusRecruta")

// statusElemento.textContent = "Recruta " + nomeRecruta + " identificado!"

const botaoIdentificar = document.getElementById("btn-identificar")

botaoIdentificar.addEventListener("click", function() {
    statusElemento.textContent = "Recruta " + nomeRecruta + " identificado!";
});