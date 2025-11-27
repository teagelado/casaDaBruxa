let cardContainer = document.querySelector(".card-container");
let dados = [];

async function iniciarBusca() {
    // 1. Pega o valor do input da busca e converte para minúsculas para uma busca case-insensitive.
    const termoBusca = document.querySelector(".busca").value.toLowerCase();

    // 2. Faz o fetch dos dados do arquivo JSON.
    let resposta = await fetch("data.json");
    dados = await resposta.json();

    // 3. Filtra os dados com base no termo da busca.
    // A busca verifica se o termo está presente no nome, descrição ou categoria do item.
    const dadosFiltrados = dados.filter(dado =>
        dado.nome.toLowerCase().includes(termoBusca) ||
        dado.descricao.toLowerCase().includes(termoBusca) ||
        dado.categoria.toLowerCase().includes(termoBusca)
    );

    // 4. Renderiza os cards com os dados que foram filtrados.
    renderizarCards(dadosFiltrados);
}

function renderizarCards(dadosParaRenderizar) {
    // Limpa o container de cards antes de adicionar os novos resultados.
    cardContainer.innerHTML = "";

    for (let dado of dadosParaRenderizar) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
    <h2>${dado.nome}</h2>
    <p>${dado.descricao}</p>
    <p><strong>Categoria:</strong> ${dado.categoria}</p>
    <a href="${dado.link}" target="blank">Sabia mais</a> `;

        cardContainer.appendChild(article);
    }
}