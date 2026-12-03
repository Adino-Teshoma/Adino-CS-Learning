
const questions = [
    {
        question: "1. What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Home Tool Markup Language",
            "Hyperlinks Text Management Language"
        ],
        answer: 0
    },
    {
        question: "2. Which tag creates a paragraph?",
        options: ["<h1>", "<p>", "<br>", "<div>"],
        answer: 1
    },
    {
        question: "3. Which tag creates a hyperlink?",
        options: ["<img>", "<link>", "<a>", "<href>"],
        answer: 2
    },
    {
        question: "4. Which tag inserts an image?",
        options: ["<picture>", "<image>", "<src>", "<img>"],
        answer: 3
    },
    {
        question: "5. Which tag creates an unordered list?",
        options: ["<ol>", "<ul>", "<li>", "<list>"],
        answer: 1
    }
];

const quiz = document.getElementById("quiz");
const form = document.getElementById("quizForm");
const result = document.getElementById("result");
const retry = document.getElementById("retry");

function loadQuiz() {
    quiz.innerHTML = "";

    questions.forEach((q, index) => {
        let html = `<div class="question">
            <h3>${q.question}</h3>`;

        q.options.forEach((option, i) => {
            html += `
                <label class="option" id="option${index}_${i}">
                    <input type="radio"
                    name="question${index}" value="${i}">
                    ${option}
                </label>`;
        });

        html += `<div id="feedback${index}"></div></div>`;
        quiz.innerHTML += html;
    });
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    let score = 0;
    let answered = 0;

    questions.forEach((q, index) => {
        const selected = document.querySelector(
            `input[name="question${index}"]:checked`
        );

        if (selected) answered++;
    });

    if (answered !== questions.length) {
        result.innerHTML = "Please answer all questions!";
        return;
    }

    questions.forEach((q, index) => {
        const selected = document.querySelector(
            `input[name="question${index}"]:checked`
        );

        const userAnswer = Number(selected.value);
        const feedback = document.getElementById(
            `feedback${index}`
        );

        if (userAnswer === q.answer) {
            score++;
            feedback.innerHTML = "<p class='correct'>Correct!</p>";
        } else {
            feedback.innerHTML =
                `<p class='incorrect'>Incorrect!</p>
                Correct answer: ${q.options[q.answer]}`;
        }

        document.getElementById(
            `option${index}_${q.answer}`
        ).classList.add("correct");

        if (userAnswer !== q.answer) {
            document.getElementById(
                `option${index}_${userAnswer}`
            ).classList.add("incorrect");
        }
    });

    result.innerHTML =
        `Your Score: ${score}/${questions.length}
        <br>Percentage: ${score / questions.length * 100}%`;

    document.querySelectorAll("input").forEach(input => {
        input.disabled = true;
    });

    form.querySelector("button").disabled = true;
    retry.hidden = false;
});

function restartQuiz() {
    result.innerHTML = "";
    retry.hidden = true;
    form.querySelector("button").disabled = false;
    loadQuiz();
}

loadQuiz();
