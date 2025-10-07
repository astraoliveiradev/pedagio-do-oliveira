const DISTANCIA = 120; 
const VALOR_PEDAGIO = 20; 
let velocidades = [];
let totalValores = 0;
let inicioProcesso = "";
let finalProcesso = "";

document.getElementById("formPedagio").addEventListener("submit", function(e) {
    e.preventDefault();

    const placa = document.getElementById("placa").value.toUpperCase();
    const horaEntrada = document.getElementById("horaEntrada").value;
    const horaSaida = document.getElementById("horaSaida").value;

    if (!horaEntrada || !horaSaida) {
        alert("Preencha os horários corretamente!");
        return;
    }

    const tempoHoras = calcularTempo(horaEntrada, horaSaida);
    const velocidade = DISTANCIA / tempoHoras;

    const desconto = calcularDesconto(velocidade);
    const valorPago = VALOR_PEDAGIO - (VALOR_PEDAGIO * desconto);

    velocidades.push(velocidade);
    totalValores += valorPago;

    if (velocidades.length === 1) inicioProcesso = horaEntrada;
    finalProcesso = horaSaida;

    exibirTicket(placa, horaEntrada, horaSaida, tempoHoras, velocidade, valorPago);
    document.getElementById("fecharCaixa").classList.remove("hidden");

    document.getElementById("formPedagio").reset();
});

document.getElementById("fecharCaixa").addEventListener("click", function() {
    gerarRelatorio();
    this.classList.add("hidden");
});

function calcularTempo(hEntrada, hSaida) {
    const [h1, m1] = hEntrada.split(":").map(Number);
    const [h2, m2] = hSaida.split(":").map(Number);
    const minutos = (h2 * 60 + m2) - (h1 * 60 + m1);
    return minutos / 60;
}

function calcularDesconto(vel) {
    if (vel <= 60) return 0.15;
    if (vel <= 100) return 0.10;
    return 0;
}

function exibirTicket(placa, entrada, saida, tempo, vel, valor) {
    const ticketDiv = document.getElementById("ticket");
    ticketDiv.innerHTML = `
        <h3>Ticket de Cobrança</h3>
        <p><strong>Placa:</strong> ${placa}</p>
        <p><strong>Hora Entrada:</strong> ${entrada}</p>
        <p><strong>Hora Saída:</strong> ${saida}</p>
        <p><strong>Tempo Gasto:</strong> ${tempo.toFixed(2)} h</p>
        <p><strong>Velocidade Média:</strong> ${vel.toFixed(2)} km/h</p>
        <p><strong>Valor Pago:</strong> R$ ${valor.toFixed(2)}</p>
        <hr>
    `;
}

function gerarRelatorio() {
    const menorVel = Math.min(...velocidades).toFixed(2);
    const maiorVel = Math.max(...velocidades).toFixed(2);
    const mediaVel = (velocidades.reduce((a, b) => a + b, 0) / velocidades.length).toFixed(2);

    const relatorioDiv = document.getElementById("relatorio");
    relatorioDiv.classList.remove("hidden");
    relatorioDiv.innerHTML = `
        <h3>Relatório Final</h3>
        <p><strong>Menor Velocidade:</strong> ${menorVel} km/h</p>
        <p><strong>Maior Velocidade:</strong> ${maiorVel} km/h</p>
        <p><strong>Média das Velocidades:</strong> ${mediaVel} km/h</p>
        <p><strong>Total Arrecadado:</strong> R$ ${totalValores.toFixed(2)}</p>
        <p><strong>Início do Processo:</strong> ${inicioProcesso}</p>
        <p><strong>Final do Processo:</strong> ${finalProcesso}</p>
    `;
}

