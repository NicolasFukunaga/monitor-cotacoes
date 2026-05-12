const labels = [];

const valores = [];

const ctx = document.getElementById("grafico");

const grafico = new Chart(ctx, {
    type: "line",

    data: {
        labels: labels,

        datasets: [{
            label: "Cotação",

            data: valores,

            borderWidth: 2,
            tension: 0.3
        }]
    },

    options: {
        responsive: true
    }
});

async function buscarCotacao() {

    document.getElementById("moeda")
        .addEventListener("change", buscarCotacao);

    const moeda = document.getElementById("moeda").value;

    const url = `https://economia.awesomeapi.com.br/json/last/${moeda}`;

    const resposta = await fetch(url);

    const dados = await resposta.json();

    const chave = Object.keys(dados)[0];

    const cotacao = dados[chave].bid;

    const horario = new Date().toLocaleTimeString();

    labels.push(horario);

    valores.push(cotacao);

    if (labels.length > 4) {

        labels.shift();

        valores.shift();

    }

    grafico.update();

    document.getElementById("valor-moeda").innerText =
        `R$ ${Number(cotacao).toFixed(2)}`;
}

buscarCotacao();

setInterval(buscarCotacao, 5000);