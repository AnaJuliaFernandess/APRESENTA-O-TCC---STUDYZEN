class Simulados {
    constructor() {
        this.questoesPorSimulado = 20;
        this.tempoLimite = 30 * 60; 
    }

    gerarSimulado() {
        const todasQuestoes = [];

        exercicios.forEach(categoria => {
            categoria.questoes.forEach(questao => {
                todasQuestoes.push({
                    ...questao,
                    categoria: categoria.titulo
                });
            });
        });

        const questoesEmbaralhadas = todasQuestoes.sort(() => Math.random() - 0.5);

        return questoesEmbaralhadas.slice(0, this.questoesPorSimulado);
    }

    iniciarSimulado() {
        const simulado = this.gerarSimulado();

        localStorage.setItem("simuladoAtual", JSON.stringify(simulado));
        localStorage.setItem("inicioSimulado", new Date().toISOString());

        window.location.href = "simulado.html";
    }

    finalizarSimulado(respostas) {
        const simulado = JSON.parse(localStorage.getItem("simuladoAtual"));
        let acertos = 0;

        respostas.forEach((resposta, index) => {
            if (resposta === simulado[index].correta) {
                acertos++;
            }
        });

        const pontuacaoFinal = Math.round((acertos / simulado.length) * 1000);

        const resultado = {
            data: new Date().toISOString(),
            acertos: acertos,
            total: simulado.length,
            pontuacao: pontuacaoFinal,
            tempo: this.calcularTempoDecorrido()
        };

        const historico = JSON.parse(localStorage.getItem("historicoSimulados")) || [];
        historico.push(resultado);
        localStorage.setItem("historicoSimulados", JSON.stringify(historico));

        alert(
            `Simulado Finalizado!\n\n` +
            `✔ Acertos: ${resultado.acertos} de ${resultado.total}\n` +
            `⭐ Pontuação: ${resultado.pontuacao}\n` +
            `⏱ Tempo: ${resultado.tempo} segundos`
        );

        window.location.href = "sim.html";

        return resultado;
    }

    calcularTempoDecorrido() {
        const inicio = new Date(localStorage.getItem("inicioSimulado"));
        const fim = new Date();

        return Math.round((fim - inicio) / 1000); // segundos
    }
}

const simulados = new Simulados();