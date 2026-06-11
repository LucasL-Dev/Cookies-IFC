// ===============================
// Título visual do código
// ===============================

// Procura no HTML o formulário com id="cookieForm"
const form = document.getElementById("cookieForm");

// Procura o campo de texto onde o usuário digita o nome
const inputNome = document.getElementById("nomeUsuario");

// Procura a área onde as mensagens serão exibidas
const resultado = document.getElementById("resultado");

// Procura o botão "Ler Cookie"
const btnLer = document.getElementById("btnLer");

// Procura o botão "Apagar Cookie"
const btnApagar = document.getElementById("btnApagar");


// ======================================
// FUNÇÃO PARA CRIAR/SALVAR UM COOKIE
// ======================================
function setCookie(nome, valor, dias) {

  // Cria um objeto Date com a data atual
  const data = new Date();

  // Soma a quantidade de dias desejada
  // Convertendo dias para milissegundos
  data.setTime(
    data.getTime() + dias * 24 * 60 * 60 * 1000
  );

  // Converte a data para o formato aceito pelos cookies
  const expires = "expires=" + data.toUTCString();

  // Cria o cookie
  // encodeURIComponent protege caracteres especiais
  document.cookie =
    `${nome}=${encodeURIComponent(valor)}; ${expires}; path=/`;
}


// ======================================
// FUNÇÃO PARA LER UM COOKIE
// ======================================
function getCookie(nome) {

  // Monta o início do cookie procurado
  // Exemplo: "nomeUsuario="
  const nomeCookie = nome + "=";

  // Pega todos os cookies do navegador
  // Exemplo:
  // "nomeUsuario=Levi; tema=escuro"
  const cookies = document.cookie.split(";");

  // Percorre todos os cookies encontrados
  for (let cookie of cookies) {

    // Remove espaços extras
    cookie = cookie.trim();

    // Verifica se o cookie atual começa
    // com o nome procurado
    if (cookie.indexOf(nomeCookie) === 0) {

      // Retorna apenas o valor
      // decodeURIComponent desfaz o encode
      return decodeURIComponent(
        cookie.substring(nomeCookie.length)
      );
    }
  }

  // Se não encontrar nada retorna string vazia
  return "";
}


// ======================================
// FUNÇÃO PARA APAGAR UM COOKIE
// ======================================
function deleteCookie(nome) {

  // Define uma data antiga (1970)
  // Fazendo o navegador remover o cookie
  document.cookie =
    `${nome}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
}


// ======================================
// EVENTO DE ENVIO DO FORMULÁRIO
// ======================================
form.addEventListener("submit", function (event) {

  // Impede o formulário de recarregar a página
  event.preventDefault();

  // Obtém o texto digitado e remove espaços
  const nome = inputNome.value.trim();

  // Verifica se o campo está vazio
  if (nome === "") {

    // Mostra mensagem de erro
    resultado.textContent =
      "Digite um nome antes de salvar.";

    // Sai da função
    return;
  }

  // Salva o nome em um cookie válido por 7 dias
  setCookie("nomeUsuario", nome, 7);

  // Exibe mensagem de sucesso
  resultado.textContent =
    `Cookie salvo! Nome armazenado: ${nome}`;

  // Limpa o campo de texto
  inputNome.value = "";
});


// ======================================
// EVENTO DO BOTÃO "LER COOKIE"
// ======================================
btnLer.addEventListener("click", function () {

  // Busca o cookie salvo
  const nomeSalvo = getCookie("nomeUsuario");

  // Se encontrou algum valor
  if (nomeSalvo) {

    // Exibe saudação
    resultado.textContent =
      `Cookie encontrado! Olá, ${nomeSalvo}.`;

  } else {

    // Caso não encontre o cookie
    resultado.textContent =
      "Nenhum cookie chamado 'nomeUsuario' foi encontrado.";
  }
});


// ======================================
// EVENTO DO BOTÃO "APAGAR COOKIE"
// ======================================
btnApagar.addEventListener("click", function () {

  // Remove o cookie
  deleteCookie("nomeUsuario");

  // Exibe mensagem de confirmação
  resultado.textContent =
    "Cookie apagado com sucesso.";
});


// ======================================
// AO ABRIR A PÁGINA
// ======================================
window.addEventListener("load", function () {

  // Tenta recuperar o cookie automaticamente
  const nomeSalvo = getCookie("nomeUsuario");

  // Se existir um cookie salvo
  if (nomeSalvo) {

    // Dá boas-vindas ao usuário
    resultado.textContent =
      `Bem-vindo de volta, ${nomeSalvo}! O cookie guardou seu nome.`;
  }
});