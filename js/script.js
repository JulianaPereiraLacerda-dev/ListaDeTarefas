const inputTarefa = document.getElementById("input-tarefa");
const botaoAdicionar = document.getElementById("botao-adicionar");
const listaTarefas = document.getElementById("lista-tarefas");
const contador = document.getElementById("contador");
const botaoLimpar = document.getElementById("botao-limpar");

//criando lista vazia
let tarefas = [];

//função para salvar tarefas ------------------------------------------------------------------------------------
function salvarTarefas(){

    /*
        localSorage -> armazenamento local
        seItem -> salva no armazenamento o conteúdo recebido 
        JSON.stringfy(tarefas) -> pega a lista de tarefas, converte para texto (string) e armazena esse texto
    */
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

//função para mostrar as tarefas na tela
function mostrarTarefas(){
    listaTarefas.innerHTML ="";

    let concluidas = 0;

    for(let i =0; i< tarefas.length; i++){

        const li = document.createElement("li");

        const texto = document.createElement("span");
        texto.innerText = tarefas[i].texto;
    
        // se estiver concluída
        if(tarefas[i].concluida){
            
            texto.style.opacity = "0.6";
            concluidas++;
        }

        // clicar para concluir
        texto.addEventListener("click", () => {
            tarefas[i].concluida = !tarefas[i].concluida;
            salvarTarefas();
            mostrarTarefas();
        });

        //botão remmover
        const botaoRemover = document.createElement("button");
        botaoRemover.innerText = "🗑️";
        botaoRemover.className = "botao-remover";

        botaoRemover.addEventListener("click", () => {
            removerTarefas(i);
        });

        li.appendChild(texto);
        li.appendChild(botaoRemover);
        listaTarefas.appendChild(li);
    }

    // contador
    contador.innerText = `Total: ${tarefas.length} | Concluídas: ${concluidas}`;
}


function removerTarefas(posicaoTarefa){

    //splice -> dentro dele nos temos (posição inicial, quantidade de itens)
    tarefas.splice(posicaoTarefa, 1);

    //depois de remover chamo a função de salvar no LocalStorage
    salvarTarefas();

    //mostra as tarefas que foram atualizadas, sem as que foram removidas 
    mostrarTarefas();
}


/*
    let i = o -> valor inicial da repetição vai iniciar em zero
    // i< lista.lenght -> valida se o i é menor que o tamanho da lista lenght-> verifica o tamanho da lista 
*/

//função adicionar tarefas
function adicionarTarefas(){
    const valorTarefa = inputTarefa.value.trim();

    if(valorTarefa === ""){
        alert("Digite uma tarefa!");
        return;
    }

    // impedir tarefas repetidas
    const existe = tarefas.some(t => t.texto === valorTarefa);
    if(existe){
        alert("Essa tarefa já existe.");
        return;
    }

    tarefas.push({
        texto: valorTarefa,
        concluida: false
    });// adiciona a tarefa digitada dentro do array

    inputTarefa.value = "";

    salvarTarefas();
    mostrarTarefas();
}

//função para carregar tarefas salvas no localStorage
function carregarTarefas(){
    const tarefasSalvas = localStorage.getItem("tarefas");// pega as tarefas e armazena na variável
    
    //Se exisitir alguma coisa dentro de tarefas salvas, então converte a tarefa e mostra na tela.
    if(tarefasSalvas){
        tarefas = JSON.parse(tarefasSalvas); //transforma o texto em array novamente

    }

    mostrarTarefas();
}

// limpar tudo
function limparTudo(){
    if(confirm("Tem certeza que deseja apagar tudo?")){
        tarefas = [];
        salvarTarefas();
        mostrarTarefas();
    }
}

botaoAdicionar.addEventListener("click", adicionarTarefas);
botaoLimpar.addEventListener("click", limparTudo);

// iniciar carregando tarefas
carregarTarefas();