// Classe Parquímetro
class Parquimetro {
    constructor(valorInserido) {
        this.valorInserido = valorInserido;
        this.tabelaPrecos = {
            1.00: 30,   // R$1,00 = 30min
            1.75: 60,   // R$1,75 = 1 hora
            3.00: 120   // R$3,00 = 2 horas
        };
    }

    calcularTempo() {
        if (this.valorInserido < 1) {
            return { mensagem: "Valor insuficiente para estacionar." };
        }

        let tempo = 0;
        let troco = 0;

        // Pega a melhor opção que não ultrapasse o valor
        let valoresPossiveis = Object.keys(this.tabelaPrecos).map(Number).sort((a, b) => b - a);

        for (let preco of valoresPossiveis) {
            if (this.valorInserido >= preco) {
                tempo = this.tabelaPrecos[preco];
                troco = (this.valorInserido - preco).toFixed(2);
                break;
            }
        }

        return { tempo, troco };
    }
}

document.getElementById("btnCalcular").addEventListener("click", () => {
    let valor = parseFloat(document.getElementById("valor").value);

    let parquimetro = new Parquimetro(valor);
    let resultado = parquimetro.calcularTempo();

    let divResultado = document.getElementById("resultado");

    if (resultado.mensagem) {
        divResultado.innerHTML = `<p style="color:red">${resultado.mensagem}</p>`;
    } else {
        divResultado.innerHTML = `
        <p>Tempo: <strong>${resultado.tempo} minutos</strong></p>
        <p>Troco: <strong>R$ ${resultado.troco}</strong></p>
        `;
    }
});