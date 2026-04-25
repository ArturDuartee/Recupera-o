const botaoVermelho = document.getElementById('btnRed');
const botaoAzul = document.getElementById('btnBlu');
const corpoDaPagina = document.body;

botaoVermelho.addEventListener('click', function() {
    corpoDaPagina.classList.add('bg-red'); 
    corpoDaPagina.classList.remove('bg-blu'); 
});

botaoAzul.addEventListener('click', function() {
    corpoDaPagina.classList.add('bg-blu');    
    corpoDaPagina.classList.remove('bg-red'); 
});

// Halloween

const botao = document.getElementById('btn-halloween');
const caixa = document.getElementById('caixa-mensagem');

botao.addEventListener('click', function() {

    const hoje = new Date();
    const halloween = new Date(2026, 9, 31);
    const diferenca = halloween - hoje;
    const dias = Math.ceil(diferenca / (1000 * 60 * 60 * 24));

    caixa.innerText = "Faltam " + dias + " dias para o Halloween!";

    caixa.classList.remove('oculto');

    setTimeout(function() {
        caixa.classList.add('oculto');
    }, 5000);
});

//lançamento

const btnLancamento = document.getElementById('btn-lancamento');
const campoLancamento = document.getElementById('texto-lancamento');

btnLancamento.addEventListener('click', function() {
    const dataLancamento = 2007;
    const anoAtual = new Date().getFullYear();
    const idadeJogo = anoAtual - dataLancamento;

    campoLancamento.innerText = "O TF2 lançou em 10 de outubro de 2007. Já faz " + idadeJogo + " anos que a gente empurra o carrinho!";
    
    campoLancamento.classList.toggle('oculto');
});