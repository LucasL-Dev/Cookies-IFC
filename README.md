# Exemplo Didático de Cookies com JavaScript

Este projeto mostra, de forma simples e prática, como usar **cookies** no navegador com **HTML, CSS e JavaScript**.

## O que são Cookies?

Cookies são pequenos dados salvos pelo navegador no computador/celular do usuário.

Eles podem ser usados para guardar informações simples, como:

- Nome do usuário;
- Tema escolhido, como claro ou escuro;
- Preferências de idioma;
- Sessão de login;
- Aceite de termos ou aviso de cookies.

## Como um Cookie funciona?

Um cookie normalmente possui:

```txt
nome=valor; expires=data; path=/
```

Exemplo:

```js
document.cookie = "usuario=Levi; expires=Fri, 31 Dec 2027 23:59:59 GMT; path=/";
```

Isso cria um cookie chamado `usuario` com o valor `Levi`.

## Arquivos do projeto

```txt
exemplo-cookies-js/
├── index.html
├── style.css
├── script.js
└── README.md
```

## O que o exemplo faz?

Na página, você pode:

1. Digitar seu nome;
2. Salvar esse nome em um cookie;
3. Recarregar a página e ver que o nome continua salvo;
4. Apagar o cookie quando quiser.

## Como testar

1. Baixe ou extraia a pasta do projeto;
2. Abra o arquivo `index.html` no navegador;
3. Digite um nome e clique em **Salvar Cookie**;
4. Recarregue a página;
5. Veja que o nome foi lembrado pelo navegador.

## Observação importante

Cookies salvos usando `document.cookie` podem ser vistos e modificados pelo usuário no navegador.

Por isso, **não salve dados sensíveis em cookies usando JavaScript**, como:

- Senhas;
- Tokens importantes;
- Dados bancários;
- Informações pessoais sensíveis.

Para dados de login reais, o ideal é usar cookies seguros criados pelo servidor com opções como `HttpOnly`, `Secure` e `SameSite`.

## Conceitos usados no JavaScript

### Criar cookie

```js
function setCookie(nome, valor, dias) {
  const data = new Date();
  data.setTime(data.getTime() + dias * 24 * 60 * 60 * 1000);

  const expires = "expires=" + data.toUTCString();
  document.cookie = nome + "=" + encodeURIComponent(valor) + ";" + expires + ";path=/";
}
```

### Ler cookie

```js
function getCookie(nome) {
  const nomeCookie = nome + "=";
  const cookies = document.cookie.split(";");

  for (let cookie of cookies) {
    cookie = cookie.trim();

    if (cookie.indexOf(nomeCookie) === 0) {
      return decodeURIComponent(cookie.substring(nomeCookie.length));
    }
  }

  return "";
}
```

### Apagar cookie

```js
function deleteCookie(nome) {
  document.cookie = nome + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
}
```

## Resumo

Cookies servem para guardar pequenas informações no navegador.

Neste projeto, usamos cookies para salvar o nome do usuário e exibir uma saudação personalizada quando ele voltar para a página.
