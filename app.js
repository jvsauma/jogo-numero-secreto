//O document.querySelector() recebe como argumento um seletor CSS (como "h1", ".classe", "#id") e retorna o primeiro elemento que encontrar na página que combine com esse seletor.

//O innerHTML é uma propriedade que permite ler ou alterar o conteúdo HTML de um elemento / variavel.innerHTML se usa para pegar o conteúdo ou para trocar o que está dentro da tag selecionada

//A função exibirTextoNaTela() otimiza o código para não ter repetições desnecessárias, por isso, colocarei a linha 6, 7, 8 e 9 como comentários já que a função da linha 33 otimiza tudo.
//let titulo = document.querySelector("h1");
//titulo.innerHTML = "Jogo do Número Secreto";
//let paragrafo = document.querySelector("p");
//paragrafo.innerHTML = "Escolha um número entre 1 e 10.";

// O JS tem uma característica que é: independente de qual linha você cria a função, você sempre pode chamar ela antes do seu código de criação.

let numeroLimite = prompt("Digite o número limite de adivinhação");

function verificarNumeroLimite() {
    numeroLimite = Number(numeroLimite)
    while (!Number.isInteger(numeroLimite) || numeroLimite <= 0){
        numeroLimite = prompt("Por favor, digite um número válido (diferente de zero)");
        numeroLimite = Number(numeroLimite)
}
}
verificarNumeroLimite()

let listaNumerosSorteados = [];

let numeroSecreto = gerarNúmeroRandom();
console.log(numeroSecreto);
let tentativas = 1;

function gerarNúmeroRandom() {
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeElementoLista = listaNumerosSorteados.length;

    if (quantidadeElementoLista == numeroLimite){
        console.log("A lista foi esvaziada! Reiniciando os números...");
        listaNumerosSorteados = [];
        alert("O jogo foi reiniciado.");
        numeroLimite = prompt("Escolha outro número limite de adivinhação");
        verificarNumeroLimite();
    }
    //includes(elemento) é uma verificação se há o elemento em uma lista, caso sim: retorna True, caso não: retorna False
    if (listaNumerosSorteados.includes(numeroEscolhido)){
        return gerarNúmeroRandom();
    }
    else {
        //push(elemento) adiciona um elemento ao final da lista
        listaNumerosSorteados.push(numeroEscolhido);
        console.log(listaNumerosSorteados);
        return numeroEscolhido;
    }
}
function exibirTextoNaTela(tag, texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
     if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 1.5; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }

}

function limparCampo(){
    chute = document.querySelector("input");
    chute.value = "";
}

function habilitarBotao(id, atributo){
    document.getElementById(id).removeAttribute(atributo);
}

function desabilitarBotao(id, atributo) {
    document.getElementById(id).setAttribute(atributo, true);
}

function exibirMensagemInicial() {
    exibirTextoNaTela("h1", "Jogo do Número Secreto");
    exibirTextoNaTela("p", `Escolha um número de 1 a ${numeroLimite}:`);
}

exibirMensagemInicial()

//Para criar funções, se utiliza function
//O .value (elemento.querySelector("input").value) representa que queremos APENAS o conteúdo digitado, e não todo o elemento HTML
function verificarChute(){
    let chute = Number(document.querySelector("input").value);
    if (chute == numeroSecreto && tentativas == 1){
        exibirTextoNaTela("h1", "CARAMBA");
        exibirTextoNaTela("p", "Você acertou com apenas uma tentativa!");
        habilitarBotao("reiniciar", "disabled");

    }
    else if (chute == numeroSecreto){
        exibirTextoNaTela("h1", "Você acertou!");
        exibirTextoNaTela("p", `Você acertou em ${tentativas} tentativas!`);
        habilitarBotao("reiniciar", "disabled");
    }
    else {
        if (chute > numeroSecreto){
            exibirTextoNaTela("p", "O número secreto é MENOR");
        }
        else {
            exibirTextoNaTela("p", "O número secreto é MAIOR");
        }
        tentativas ++;
        limparCampo();

    }
}

function reiniciarJogo() {
    numeroSecreto = gerarNúmeroRandom();
    limparCampo();
    tentativas = 1;
    exibirMensagemInicial();
    desabilitarBotao("reiniciar", "disabled");
}

