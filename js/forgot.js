document.addEventListener('DOMContentLoaded', () => {
  const btn = document.querySelector('.input-submit'),
        user = document.getElementById('user'),
        msg = document.getElementById('msg-area');

  const showMsg = (txt, type = 'error') => {
    msg.textContent = txt;
    msg.className = type;
  };

  btn.addEventListener('click', async () => {
    const usuario = user.value.trim();

    if (!usuario) {
      showMsg("Informe seu usuário!", "error");
      return;
    }

    try {
      const response = await fetch("https://normally-reg-broadcast-colleagues.trycloudflare.com/forgot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ usuario })
      });

      const data = await response.json();
      if (response.ok) {
        showMsg(data.message, "success");
      } else {
        showMsg(data.error || "Erro ao recuperar senha", "error");
      }
    } catch (err) {
      showMsg("Erro de conexão com o servidor", "error");
    }
  });
});
