
// Connect JavaScript with your HTML
const quizForm = document.getElementById("quizForm");
const quizContainer = document.getElementById("quiz");
const resultContainer = document.getElementById("result");
const retryButton = document.getElementById("retry");

// Display all questions
function displayQuiz() {
    quizContainer.innerHTML = "";
    resultContainer.innerHTML = "";
    retryButton.hidden = true;

    automataQuestions.forEach((q, index) => {

        const questionDiv = document.createElement("div");
        questionDiv.className = "question";

        const questionTitle = document.createElement("h3");
        questionTitle.textContent = `${index + 1}. ${q.question}`;

        questionDiv.appendChild(questionTitle);

        Object.entries(q.options).forEach(([key, value]) => {

            const label = document.createElement("label");
            label.className = "option";
            label.id = `option-${q.id}-${key}`;

            const radio = document.createElement("input");
            radio.type = "radio";
            radio.name = `question-${q.id}`;
            radio.value = key;

            label.appendChild(radio);
            label.appendChild(
                document.createTextNode(` ${key}. ${value}`)
            );

            questionDiv.appendChild(label);
        });

        quizContainer.appendChild(questionDiv);
    });
}

// Check answers when Submit is clicked
quizForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let score = 0;
    let answered = 0;

    automataQuestions.forEach(q => {

        const selected = document.querySelector(
            `input[name="question-${q.id}"]:checked`
        );

        if (selected) {
            answered++;
        }

        Object.keys(q.options).forEach(key => {

            const label = document.getElementById(
                `option-${q.id}-${key}`
            );

            if (key === q.correct) {
                label.classList.add("correct");
            }

            if (selected && selected.value === key) {

                if (key === q.correct) {
                    score++;
                } else {
                    label.classList.add("incorrect");
                }
            }
        });
    });

    const percentage = (score / automataQuestions.length) * 100;

    resultContainer.innerHTML = `
        <h2>Exam Result</h2>
        <h3>Score: ${score} / ${automataQuestions.length}</h3>
        <h3>Percentage: ${percentage.toFixed(1)}%</h3>
        <p>Answered: ${answered} / ${automataQuestions.length}</p>
        <h3>Explanations</h3>
    `;

    automataQuestions.forEach(q => {

        const selected = document.querySelector(
            `input[name="question-${q.id}"]:checked`
        );

        const explanation = document.createElement("p");

        explanation.textContent =
            `${q.id}. Correct answer: ${q.correct}. ${q.explanation}`;

        resultContainer.appendChild(explanation);
    });

    retryButton.hidden = false;

    // Prevent changing answers after submission
    document.querySelectorAll("input[type='radio']").forEach(input => {
        input.disabled = true;
    });

});

// Restart the quiz
function restartQuiz() {
    quizForm.reset();
    displayQuiz();
}

// Make restartQuiz available to the HTML button
window.restartQuiz = restartQuiz;

// Start the quiz
displayQuiz();
