document.addEventListener('DOMContentLoaded', () => {
  const btn = document.querySelector('.input-submit'),
        user = document.getElementById('user'),
        pass = document.getElementById('pass'),
        msg = document.getElementById('msg-area');

  const showMsg = (txt, type = 'error') => {
    msg.textContent = txt;
    msg.className = type; 
  };

  btn.addEventListener('click', async () => {
    const usuario = user.value.trim();
    const senha = pass.value.trim();

    if (!usuario || !senha) {
      showMsg("Preencha todos os campos!", "error");
      return;
    }

    try {
      const response = await fetch("https://normally-reg-broadcast-colleagues.trycloudflare.com/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ usuario, senha })
      });

      const data = await response.json();
      if (response.ok) {
        showMsg(data.message, "success");
        setTimeout(() => location.href = "outrapg/index.html", 1500);
      } else {
        showMsg(data.error || "Erro ao fazer login", "error");
      }
    } catch (err) {
      showMsg("Erro de conexão com o servidor", "error");
    }
  });
});
