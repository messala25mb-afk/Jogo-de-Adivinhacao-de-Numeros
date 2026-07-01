// ===== Configuração inicial do jogo =====
let numeroSecreto;
let tentativasMaximas = 10;
let tentativasRestantes;
let jogoAtivo = true;

// Elementos da página
const inputPalpite = document.getElementById('palpite');
const btnChutar = document.getElementById('btnChutar');
const btnReiniciar = document.getElementById('btnReiniciar');
const mensagemEl = document.getElementById('mensagem');
const tentativasEl = document.getElementById('tentativasRestantes');

// Inicia (ou reinicia) o jogo
function iniciarJogo() {
  numeroSecreto = Math.floor(Math.random() * 100) + 1; // número entre 1 e 100
  tentativasRestantes = tentativasMaximas;
  jogoAtivo = true;

  mensagemEl.textContent = '';
  mensagemEl.className = 'mensagem';
  tentativasEl.textContent = `Tentativas restantes: ${tentativasRestantes}`;

  inputPalpite.value = '';
  inputPalpite.disabled = false;
  btnChutar.disabled = false;
  btnReiniciar.style.display = 'none';
}

// Verifica o palpite do jogador
function verificarPalpite() {
  if (!jogoAtivo) return;

  const palpite = parseInt(inputPalpite.value);

  // Validação: precisa ser um número entre 1 e 100
  if (isNaN(palpite) || palpite < 1 || palpite > 100) {
    mensagemEl.textContent = 'Digite um número válido entre 1 e 100!';
    mensagemEl.className = 'mensagem erro';
    return;
  }

  tentativasRestantes--;

  if (palpite === numeroSecreto) {
    mensagemEl.textContent = 'Você acertou! 🎉';
    mensagemEl.className = 'mensagem sucesso';
    finalizarJogo();
  } else if (tentativasRestantes <= 0) {
    mensagemEl.textContent = `Você perdeu! O número secreto era ${numeroSecreto}.`;
    mensagemEl.className = 'mensagem erro';
    finalizarJogo();
  } else if (palpite < numeroSecreto) {
    mensagemEl.textContent = 'O número secreto é maior.';
    mensagemEl.className = 'mensagem';
  } else {
    mensagemEl.textContent = 'O número secreto é menor.';
    mensagemEl.className = 'mensagem';
  }

  tentativasEl.textContent = `Tentativas restantes: ${tentativasRestantes}`;
  inputPalpite.value = '';
  inputPalpite.focus();
}

// Encerra o jogo (vitória ou derrota)
function finalizarJogo() {
  jogoAtivo = false;
  inputPalpite.disabled = true;
  btnChutar.disabled = true;
  btnReiniciar.style.display = 'inline-block';
}

// Eventos
btnChutar.addEventListener('click', verificarPalpite);

// Permite chutar apertando Enter
inputPalpite.addEventListener('keypress', (evento) => {
  if (evento.key === 'Enter') {
    verificarPalpite();
  }
});

btnReiniciar.addEventListener('click', iniciarJogo);

// Inicia o jogo assim que a página carrega
iniciarJogo();
