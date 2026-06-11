document.addEventListener("DOMContentLoaded", function() {
    // Seleciona o botão e a mensagem oculta
    const botao = document.getElementById("btnVerMais");
    const mensagem = document.getElementById("mensagemOculta");

    // Adiciona o evento de clique
    botao.addEventListener("click", function() {
        // Verifica se a mensagem está oculta ou visível
        if (mensagem.style.display === "block") {
            mensagem.style.display = "none";
            botao.textContent = "Ver Impacto do Crescimento";
        } else {
            mensagem.style.display = "block";
            botao.textContent = "Ocultar Detalhes";
        }
    });
});