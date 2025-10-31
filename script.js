const quizData = [
    {
        question: "Qual é uma característica notável da Mata Atlântica em termos de sua avifauna?",
        options: [
            "É um bioma com poucas espécies de aves, a maioria migratórias.",
            "Abriga uma alta diversidade, com mais de 890 espécies de aves, tipo o sabiá-laranjeira, tucano-de-bico-verde e o papagaio-de-peito-roxo.",
            "A maioria das suas aves não possui cores vibrantes, predominando tons de cinza e marrom.",
            "As aves da Mata Atlântica são, em sua totalidade, espécies não endêmicas (encontradas em vários outros biomas)."
        ],
        correct: 1
    },
    {
        question: "Qual das seguintes afirmações sobre a fauna de mamíferos da Mata Atlântica é a mais precisa, destacando uma espécie de grande porte?",
        options: [
            "O mico-leão-dourado é o maior mamífero da Mata Atlântica, podendo ultrapassar 100 kg.",
            "A onça-pintada é a única espécie de felino presente, e não corre risco de extinção no bioma.",
            "Um dos maiores mamíferos encontrados no bioma é o tatu-canastra, que já foi visto em áreas da Mata Atlântica e pode pesar até 60 kg.",
            "O preguiça-de-coleira é um marsupial exclusivo da Mata Atlântica e é conhecido por ser um predador de topo."
        ],
        correct: 2
    },
    {
        question: "Qual é a Unidade de Conservação Federal localizada no Vale do Itajaí, em Santa Catarina, e abrange os municípios relevantes (Blumenau, Gaspar, Ascurra, Indaial e outros), sendo um dos maiores remanescentes da Mata Atlântica no sul do Brasil?",
        options: [
            "Reserva Biológica Estadual do Sassafrás.",
            "Parque Estadual da Serra Furada.",
            "Parque Nacional da Serra do Itajaí.",
            "Área de Proteção Ambiental (APA) da Baleia Franca."
        ],
        correct: 2
    },
    {
        question: "Qual característica da flora da Mata Atlântica demonstra seu nível excepcional de biodiversidade em comparação com outros continentes?",
        options: [
            "As árvores da Mata Atlântica são as mais altas do mundo, devido ao alto índice pluviométrico.",
            "A Mata Atlântica possui mais espécies de samambaias e musgos do que qualquer floresta tropical.",
            "A vegetação é majoritariamente composta por palmeiras, usada na produção de palmito.",
            "Num único hectare da Mata Atlântica, podem ser encontradas mais espécies de árvores do que em toda a Europa."
        ],
        correct: 3
    },
    {
        question: "Na Mata Atlântica, a presença de qual animal é considerada um importante bioindicador do equilíbrio e saúde do ecossistema, por ser o predador do topo do bioma?",
        options: [
            "O tucano-de-bico-verde, devido à sua ampla distribuição.",
            "O mico-leão-dourado, por ser um dos mais ameaçados.",
            "O tatu-canastra, por ser o maior tatu do mundo.",
            "Uma onça-pintada, cuja presença indica um ecossistema equilibrado."
        ],
        correct: 3
    },
    {
        question: "Qual espécie nativa da Mata Atlântica é considerada um símbolo nacional e tem importância histórica por ter dado origem ao nome do Brasil?",
        options: [
            "O ipê-amarelo.",
            "Uma araucária.",
            "Uma embaúba.",
            "O pau-brasil."
        ],
        correct: 3
    },
    {
        question: "Em relação à sua fauna, qual é o número aproximado de espécies de animais vertebrados (incluindo aves, mamíferos, anfíbios e répteis) que o bioma da Mata Atlântica abriga?",
        options: [
            "Cerca de 500 espécies.",
            "Menos de 1.000 espécies.",
            "Mais de 2 mil espécies.",
            "Exatamente 890 espécies."
        ],
        correct: 2
    },
    {
        question: "Qual o significado histórico da Mata Atlântica em relação ao processo de colonização do Brasil?",
        options: [
            "Foi o último bioma a ser explorado devido à sua densidade e dificuldade de acesso.",
            "Foi o bioma escolhido para o cultivo exclusivo de cana-de-açúcar, ignorando outras atividades.",
            "Foi o primeiro bioma a ser explorado durante a colonização.",
            "Nunca foi alvo de exploração, mantendo-se intacto até ao século XX."
        ],
        correct: 2
    },
    {
        question: "Em qual dia é comemorado o Dia Nacional da Mata Atlântica?",
        options: [
            "7 de Setembro.",
            "22 de Abril.",
            "27 de Maio.",
            "15 de Novembro."
        ],
        correct: 2
    },
    {
        question: "Qual é o papel ecológico crucial da Mata Atlântica que beneficia diretamente as atividades humanas no Brasil?",
        options: [
            "É a principal fonte de gás carbônico (CO₂) para a atmosfera.",
            "Promover uma variedade de sementes de espécies exóticas.",
            "Atua como uma barreira natural contra a entrada de massas de ar frio.",
            "Desempenha um papel fundamental na regulação climática, possibilitando a formação de umidade e pluviosidade."
        ],
        correct: 3
    }
];

let currentQuestion = 0;
let score = 0;
const quizContainer = document.getElementById("quiz");
const scoreContainer = document.getElementById("score");

function showQuestion() {
    quizContainer.style.opacity = 0;
    setTimeout(() => {
        const q = quizData[currentQuestion];
        quizContainer.innerHTML = `
            <h2>${q.question}</h2>
            ${q.options.map((opt, i) => `<button onclick='checkAnswer(${i})'>${opt}</button>`).join('')}
        `;
        quizContainer.style.opacity = 1;
    }, 500);
}

function checkAnswer(selected) {
    const buttons = document.querySelectorAll("button");
    buttons.forEach((btn, i) => {
        btn.disabled = true;
        if (i === quizData[currentQuestion].correct) btn.classList.add("correct");
        else if (i === selected && i !== quizData[currentQuestion].correct) btn.classList.add("wrong");
    });

    if (selected === quizData[currentQuestion].correct) score++;

    setTimeout(() => {
        nextQuestion();
    }, 5000);
}

function nextQuestion() {
    currentQuestion++;
    if (currentQuestion < quizData.length) {
        showQuestion();
    } else {
        showScore();
    }
}

function showScore() {
    quizContainer.classList.add("hidden");
    scoreContainer.classList.remove("hidden");
    scoreContainer.innerHTML = `<h2>Você acertou ${score} de ${quizData.length} perguntas!</h2>`;
}

showQuestion();
