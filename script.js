let dados = [];

function iniciarBusca() {
    // Pega o valor do campo de busca e converte para minúsculas para busca case-insensitive
    const termoBusca = document.getElementById("campo-busca").value.toLowerCase();
    
    // Seleciona todos os artigos dentro da seção principal
    const artigos = document.querySelectorAll("main section article");

    // Itera sobre cada artigo para verificar se corresponde ao termo de busca
    artigos.forEach(artigo => {
        // Pega o texto do título h2 do artigo e converte para minúsculas
        const titulo = artigo.querySelector("h2").textContent.toLowerCase();

        // Verifica se o título do artigo inclui o termo buscado
        if (titulo.includes(termoBusca)) {
            // Se corresponder, garante que o artigo seja exibido
            artigo.style.display = ""; 
        } else {
            // Se não corresponder, oculta o artigo
            artigo.style.display = "none";
        }
    });
}

const botaoBusca = document.getElementById("botao-busca");
botaoBusca.addEventListener("click", iniciarBusca);

const campoBusca = document.getElementById("campo-busca");
campoBusca.addEventListener("keyup", iniciarBusca);