//DOM => Document Object Model

//Script de Manipulação DOM

//getElementById => variavel Simples - Id é sempre única

//usar sempre document para manipular o dom
let titulo = document.getElementById("titulo");
console.log(titulo);
titulo.innerText = "Outro titulo para o site";

//getElementByTagName => Vetor (Array) de elementos
let paragrafo = document.getElementsByTagName("p");
paragrafo[0].innerText = "Exemplo de parágrafo modificado por DOM"
paragrafo[1].style.color = "red";

let descricao = document.getElementsByClassName("descricao");
//modificar elementos array
for (let i=0; i<descricao.length;i++){
    descricao[i].style.color = "blue";
}

//querySelector => variavel simples = seleciona sempre o primeiro elemento com a seletor
let p = document.querySelector("p");
//modificar a fonte
p.style.fontWeight = "bold";
//querySelectorAll => Vetor de Elementos => seleciona todos os elementos
let descricaoAll = document.querySelectorAll(".descricao");
descricaoAll.forEach(e => e.style.fontWeight = "bold");

//eventos Listener (ouvintes)

//chamar pelo nome da função
function MudarCorFundo(){
    let body = document.querySelector("body");
    body.style.backgroundColor = "green";
}

//chamar diretamente no script o ouvinte
document.getElementById("btnColor").addEventListener("click",OutraCor);

function OutraCor(){
    let body = document.querySelector("body");
    body.style.backgroundColor = "orange";
}