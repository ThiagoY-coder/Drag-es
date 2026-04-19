const botoesCarrossel = document.querySelectorAll(".botao");
const imagens = document.querySelectorAll(".imagem");
const informacoes = document.querySelectorAll(".informacoes");

// 1. Criamos variáveis para controlar o estado atual
let indiceAtual = 0; 
let emTransicao = false; // "Trava" para o scroll não disparar feito louco

// 2. Escutamos o evento de scroll ("wheel") na tela inteira
window.addEventListener("wheel", (evento) => {
  // Se estiver no meio de uma transição (trava ativada), ignoramos o scroll
  if (emTransicao) return;

  // evento.deltaY > 0 significa que rolou para BAIXO (Próxima imagem)
  if (evento.deltaY > 0) {
    indiceAtual++;
    // Se passar da última imagem, volta para a primeira
    if (indiceAtual >= imagens.length) {
      indiceAtual = 0; 
    }
  } 
  // evento.deltaY < 0 significa que rolou para CIMA (Imagem anterior)
  else if (evento.deltaY < 0) {
    indiceAtual--;
    // Se voltar antes da primeira imagem, vai para a última
    if (indiceAtual < 0) {
      indiceAtual = imagens.length - 1; 
    }
  }

  // 3. Executamos as mudanças na tela com o novo índice
  atualizarInterface(indiceAtual);

  // 4. Ativamos a "trava" por meio segundo (500 milissegundos)
  emTransicao = true;
  setTimeout(() => {
    emTransicao = false;
  }, 500); 
});

// Opcional: Se quiser manter o clique nos botões funcionando também!
botoesCarrossel.forEach((botao, indice) => {
  botao.addEventListener("click", () => {
    indiceAtual = indice; // Atualiza a variável global
    atualizarInterface(indiceAtual);
  });
});

// --- FUNÇÃO CENTRALIZADORA ---
// Criamos essa função para não repetir os 6 passos toda hora
function atualizarInterface(indice) {
  desativarBotaoSelecionado();
  marcarBotaoSelecionado(botoesCarrossel[indice]);

  esconderImagemAtiva();
  mostrarImagemDeFundo(indice);

  esconderInformacoesAtivas();
  mostrarInformacoes(indice);
}

// --- SUAS FUNÇÕES ORIGINAIS (Mantidas intactas) ---
function marcarBotaoSelecionado(botao) {
  botao.classList.add("selecionado");
}

function mostrarInformacoes(indice) {
  informacoes[indice].classList.add("ativa");
}

function esconderInformacoesAtivas() {
  const informacoesAtiva = document.querySelector(".informacoes.ativa");
  if (informacoesAtiva) informacoesAtiva.classList.remove("ativa");
}

function mostrarImagemDeFundo(indice) {
  imagens[indice].classList.add("ativa");
}

function esconderImagemAtiva() {
  const imagemAtiva = document.querySelector(".imagem.ativa");
  if (imagemAtiva) imagemAtiva.classList.remove("ativa");
}

function desativarBotaoSelecionado() {
  const botaoSelecionado = document.querySelector(".botao.selecionado");
  if (botaoSelecionado) botaoSelecionado.classList.remove("selecionado");
}