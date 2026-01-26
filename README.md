# Reativação do Login com Banco de Dados

Este documento descreve **passo a passo** como sair do **modo demonstração (HTML)** e voltar a usar **login real com backend e banco de dados**.

---

## 1️⃣ Reativar o JavaScript de login

No arquivo `login.html`, **descomente** o script responsável pela autenticação:

```html
<script src="js/login.js" defer></script>
Esse arquivo será responsável por enviar os dados ao backend.

2️⃣ Remover o redirecionamento automático do formulário
Troque o formulário atual:

<form action="dashboard.html">
Por:

<form id="loginForm">
Isso impede que o HTML redirecione sem validação.

3️⃣ Garantir id e name nos campos
Os inputs precisam ter name para serem enviados ao backend:

<input type="text" id="user" name="user" required>
<input type="password" id="pass" name="password" required>
4️⃣ Interceptar o submit no login.js
No arquivo js/login.js, capture o envio do formulário:

const form = document.getElementById("loginForm");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    // envio para o backend
});
5️⃣ Enviar os dados para o backend
Exemplo usando fetch():

fetch("/login", {
    method: "POST",
    body: new FormData(form)
});
O backend deve:

Receber user e password

Validar no banco de dados

Retornar sucesso ou erro

6️⃣ Redirecionar apenas após validação
Somente após o backend retornar sucesso:

window.location.href = "dashboard.html";
Em caso de erro, exibir mensagem no HTML.

7️⃣ Remover modo demonstração
Confirme que:

❌ Não existe mais action="dashboard.html"

✅ O redirecionamento ocorre apenas via JavaScript

✅ O backend está ativo e conectado ao banco

✅ Login reativado
Após esses passos, o login volta a funcionar com:

Validação real

Banco de dados

Controle de acesso correto


---

Se quiser, eu posso:
- adaptar esse README pro **backend que você usa**
- criar uma versão **ultra curta** (checklist)
- revisar seu `login.js` pra ver se já está pronto

Só falar 👌