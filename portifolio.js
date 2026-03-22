function mostrarMensagem(){
    alert("Bem-vindo ao meu portfólio 💗");
}

const form = document.querySelector("form");
if(form){
    form.addEventListener("submit", function(e){
        e.preventDefault();
        alert("Mensagem enviada 💗");
    });
}

//calculadora
function verificaAprovacao()
{
    let nota = document.getElementById("nota").value;

    nota = Number(nota);

    if(isNaN(nota)){
        alert("Digite uma nota válida!");
        return;
    }

    if(nota >= 7){
        document.getElementById("resultado").innerHTML = "Aluno(a) Aprovado(a)";
    } else {
        document.getElementById("resultado").innerHTML = "Aluno(a) Reprovado(a)";
    }
}

//lista de tarefas
function adicionarTarefa(){

    let input = document.getElementById("tarefa");
    let texto = input.value;

    if(texto === ""){
        alert("Digite uma tarefa!");
        return;
    }

    let li = document.createElement("li");
    li.textContent = texto;

    li.addEventListener("click", function(){
    li.remove();
});

    document.getElementById("lista").appendChild(li);

    input.value = "";
}

// jogo da velha
const celulas = document.querySelectorAll('.celula');
const botao = document.getElementById("botaoReiniciar");

let vezDoX = true;

if(celulas.length > 0 && botao){

    botao.addEventListener('click', iniciaJogo);

    function iniciaJogo(){
        vezDoX = true;

        celulas.forEach(celula => {
            celula.textContent = "";
            celula.addEventListener('click', tratarClique, {once:true});
        });
    }

    function tratarClique(evento){
        evento.target.textContent = vezDoX ? "X" : "O";
        vezDoX = !vezDoX;
    }

    iniciaJogo();
}