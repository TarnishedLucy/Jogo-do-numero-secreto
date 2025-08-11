let ListaDeNumerosSorteados = [];
let numeroLimite = 10;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;

function exibirTextoNaTela(tag, texto){
	let campo = document.querySelector(tag);
	campo.innerHTML = texto;
	 if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 1.2; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }
}

function exibirMensagemInicial() {
	exibirTextoNaTela('h1', 'Jogo do numero secreto');
    exibirTextoNaTela('p', 'escolha um número de 1 e 10');
}

exibirMensagemInicial();

function verificarChute() {
	let chute = document.querySelector('input').value;
	if (chute == numeroSecreto){
		exibirTextoNaTela('h1', 'Parabéns, você acertou!');	
let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa'; 
		let mensagemtentativas = `voce acertou o número secreto com ${tentativas} ${palavraTentativa}`;
		exibirTextoNaTela('p', mensagemtentativas);
	document.getElementById('reiniciar').removeAttribute('disabled'); 
	}else if (chute < numeroSecreto) {
        exibirTextoNaTela('p', 'O número secreto é maior!');
    } else if (chute > numeroSecreto) {
        exibirTextoNaTela('p', 'O número secreto é menor!');
    }
	//tentativas = tentativas + 1; =
	tentativas++;
	limparCampo();
}

function gerarNumeroAleatorio() {
    let NumeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
	let QuantidadeDeElementosNaLista = ListaDeNumerosSorteados.length; 

if (QuantidadeDeElementosNaLista == numeroLimite) {
	ListaDeNumerosSorteados = [];
}
	
    if (ListaDeNumerosSorteados.includes(NumeroEscolhido)) {
        return gerarNumeroAleatorio();
	} else {
		ListaDeNumerosSorteados.push(NumeroEscolhido);
		return NumeroEscolhido;
	 }
    
    return NumeroEscolhido;
}

function limparCampo() {
	chute = document.querySelector('input');
	chute.value = '';
}

function reiniciarJogo() {
	numeroSecreto = gerarNumeroAleatorio();
	limparCampo();
	tentativas = 1;
	exibirMensagemInicial();
}