
let i = 0;
let score = 0;

showQuestion();

function showQuestion() {
    let q = quizData[i];

    quiz.innerHTML =
        `<h2>${i + 1}. ${q.question}</h2>` +
        q.options.map(option =>
            `<button onclick="nextQuestion('${option}')">${option}</button>`
        ).join("");
}

function nextQuestion(answer) {
    if (answer === quizData[i].correct) {
        score++;
    }

    i++;

    if (i < quizData.length) {
        showQuestion();
    } else {
        localStorage.setItem("score", score);
        location = "result.html";
    }
}