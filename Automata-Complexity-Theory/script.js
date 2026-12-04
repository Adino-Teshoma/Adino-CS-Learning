const quizData = [
  {
    question: "A machine receives a string and changes its state according to each input symbol. Which property makes it an automaton?",
    options: [
      "It stores every possible input permanently",
      "It follows defined state-transition rules while processing input",
      "It must contain an unlimited number of states",
      "It produces an output for every possible alphabet"
    ],
    correct: 1,
    explanation: "An automaton is characterized by its defined states and transition rules for processing input."
  },
  {
    question: "Suppose Q = {q0, q1, q2, q3}. What can be concluded about this automaton?",
    options: [
      "Its input alphabet has four symbols",
      "It has exactly four states",
      "It must have four accepting states",
      "It accepts only strings of length four"
    ],
    correct: 1,
    explanation: "Q represents the set of states. Here it contains exactly four states."
  },
  {
    question: "A finite automaton has Q={q0, q1}, Σ={0, 1}, q0=q0 and F={q1}. Which statement is necessarily correct?",
    options: [
      "q0 must be the only accepting state",
      "q1 is an accepting state",
      "Both states must be accepting",
      "The machine cannot process input 0"
    ],
    correct: 1,
    explanation: "F={q1} means q1 is the only accepting state in this particular automaton."
  },
  {
    question: "Why is an alphabet required to be finite in the standard definition of a finite automaton?",
    options: [
      "Because its input strings must all have equal length",
      "Because it specifies a finite collection of allowed input symbols",
      "Because every alphabet must contain exactly two symbols",
      "Because it determines the number of accepting states"
    ],
    correct: 1,
    explanation: "An alphabet is a finite, non-empty set of symbols from which input strings are constructed."
  },
  {
    question: "Given Σ={a, b}, which statement about the string abba is correct?",
    options: [
      "It is invalid because a symbol is repeated",
      "It is valid and has length four",
      "It is an alphabet containing four symbols",
      "It is an empty string of length zero"
    ],
    correct: 1,
    explanation: "All symbols belong to Σ, and abba contains four symbol occurrences."
  },
  {
    question: "Let w=101101. If the first and last symbols are removed, what is the length of the remaining string?",
    options: [
      "2",
      "3",
      "4",
      "5"
    ],
    correct: 2,
    explanation: "Removing the first and last symbols from 101101 leaves 0110, which has length 4."
  },
  {
    question: "Which statement correctly distinguishes ε from ∅?",
    options: [
      "Both represent the same empty string",
      "ε is an empty string, whereas ∅ is an empty set",
      "ε is a final state, whereas ∅ is an alphabet",
      "∅ is a string of length zero, whereas ε is a set"
    ],
    correct: 1,
    explanation: "ε is a string containing zero symbols; ∅ is a set containing no elements."
  },
  {
    question: "For Σ={a, b}, which statement about Σ* is correct?",
    options: [
      "It contains only strings of length one",
      "It excludes all strings containing repeated symbols",
      "It contains ε and every finite string formed from a and b",
      "It contains only strings with equal numbers of a and b"
    ],
    correct: 2,
    explanation: "Kleene Star (Σ*) contains every finite string over the alphabet, including ε."
  },
  {
    question: "A student claims that Σ+ and Σ* are identical for every non-empty alphabet. What is the main error?",
    options: [
      "Σ+ contains only strings of even length",
      "Σ* includes the empty string, while Σ+ excludes it",
      "Σ+ contains no strings of length one",
      "Σ* represents only infinite strings"
    ],
    correct: 1,
    explanation: "The essential distinction is that Kleene Star (Σ*) includes ε while Kleene Plus (Σ+) excludes ε."
  },
  {
    question: "If Σ={0, 1}, how many distinct strings of length exactly three can be generated?",
    options: [
      "4",
      "6",
      "8",
      "9"
    ],
    correct: 2,
    explanation: "There are 2 choices for each of three positions: 2³ = 8."
  },
  {
    question: "If Σ={a, b}, which expression represents all strings of positive length?",
    options: [
      "Σ⁰",
      "Σ*",
      "Σ+",
      "∅"
    ],
    correct: 2,
    explanation: "Σ+ includes strings of length one or greater and excludes ε."
  },
  {
    question: "A language L over Σ={a, b} contains {a, ab, abb, abbb, ...}. Which property describes this language?",
    options: [
      "It is finite because all strings start with a",
      "It is infinite because additional valid strings can always be formed",
      "It is invalid because strings have different lengths",
      "It is empty because ε is absent"
    ],
    correct: 1,
    explanation: "There is no upper limit on the number of b symbols, so infinitely many strings belong to L."
  },
  {
    question: "Suppose L={aa, ab, ba, bb} over Σ={a, b}. What property defines membership in L?",
    options: [
      "Every string has length exactly two",
      "Every string starts with a",
      "Every string ends with b",
      "Every string contains exactly one a"
    ],
    correct: 0,
    explanation: "All four possible strings of length two over {a, b} are included."
  },
  {
    question: "Which statement best explains the relationship between a language and Σ*?",
    options: [
      "Every language must equal Σ*",
      "A language is a subset of Σ*",
      "Σ* contains only accepted strings of one language",
      "A language is always an infinite alphabet"
    ],
    correct: 1,
    explanation: "A language is any selected set of strings over an alphabet, and therefore L ⊆ Σ*."
  },
  {
    question: "What is the main purpose of production rules in a formal grammar?",
    options: [
      "To specify how valid strings can be generated",
      "To determine the number of states in a DFA",
      "To define the initial arrow in a transition diagram",
      "To calculate the length of every input string"
    ],
    correct: 0,
    explanation: "Production rules specify how strings in a language are generated from grammar symbols."
  },
  {
    question: "In a transition diagram, a directed edge from q0 to q1 labeled 1 means:",
    options: [
      "q1 must be the initial state",
      "The machine moves from q0 to q1 when it reads 1",
      "The machine accepts every string containing 1",
      "The machine deletes the input symbol 1"
    ],
    correct: 1,
    explanation: "The label indicates the input symbol that causes the transition."
  },
  {
    question: "A machine reaches an accepting state before all input symbols have been processed. What determines its final acceptance?",
    options: [
      "Whether it entered the accepting state at least once",
      "Whether the remaining input is empty and the final state is accepting",
      "Whether the initial state is also accepting",
      "Whether the input alphabet contains two symbols"
    ],
    correct: 1,
    explanation: "For ordinary finite automata, the entire input must be consumed and the ending state must be accepting."
  },
  {
    question: "In a transition table, what does the entry in row q1 and column 0 represent?",
    options: [
      "The number of times state q1 occurs",
      "The next state when the machine is in q1 and reads 0",
      "The total number of symbols in q1",
      "The accepting status of the alphabet"
    ],
    correct: 1,
    explanation: "Rows identify current states, columns identify input symbols, and cells identify next states."
  },
  {
    question: "Consider a DFA where δ(q0, 0)=q1 and δ(q0, 1)=q2. Which property is demonstrated?",
    options: [
      "One input from q0 has two possible destinations",
      "Different input symbols can lead to different unique states",
      "The machine contains an ε-transition",
      "Both q1 and q2 must be final states"
    ],
    correct: 1,
    explanation: "A DFA may have different destinations for different symbols, but each state-symbol pair has exactly one destination."
  },
  {
    question: "A transition function for a standard DFA is expected to have which mathematical form?",
    options: [
      "δ: Q × Σ → Q",
      "δ: Q → Σ",
      "δ: Σ → F",
      "δ: F × F → Σ"
    ],
    correct: 0,
    explanation: "For a DFA, the transition function maps each state-input pair to exactly one state."
  },
  {
    question: "Suppose δ(q0, a)={q1, q2}. Which conclusion is appropriate?",
    options: [
      "This is a valid standard DFA transition",
      "This indicates multiple possible next states, characteristic of an NFA",
      "This proves q0 is an accepting state",
      "This means the alphabet has no symbols"
    ],
    correct: 1,
    explanation: "A set of possible next states indicates nondeterministic behavior."
  },
  {
    question: "Why can an NFA be easier to construct than a DFA for some regular languages?",
    options: [
      "An NFA does not require states",
      "An NFA can represent multiple possible transitions without immediately resolving them",
      "An NFA accepts every possible string",
      "An NFA does not need an input alphabet"
    ],
    correct: 1,
    explanation: "Multiple possible transitions can make an NFA design more straightforward."
  },
  {
    question: "Which statement about converting an NFA into a DFA is correct?",
    options: [
      "Conversion is impossible if the NFA has ε-transitions",
      "An equivalent DFA can be constructed",
      "The conversion always creates only one state",
      "The conversion changes the language being recognized"
    ],
    correct: 1,
    explanation: "Every NFA has an equivalent DFA recognizing exactly the same language."
  },
  {
    question: "A DFA has two accepting states. Is this permitted?",
    options: [
      "No, a DFA must have exactly one final state",
      "Yes, a DFA may have multiple final states",
      "No, only an NFA can have accepting states",
      "Yes, but only when the alphabet has two symbols"
    ],
    correct: 1,
    explanation: "A DFA can contain multiple accepting states; there is no requirement for exactly one."
  },
  {
    question: "Which statement correctly describes an ε-transition in an NFA?",
    options: [
      "It consumes exactly one input symbol",
      "It changes state without consuming an input symbol",
      "It moves only from a final state",
      "It permanently rejects the input"
    ],
    correct: 1,
    explanation: "An epsilon transition allows state movement without reading an input symbol."
  },
  {
    question: "A machine recognizes all binary strings beginning with 1. Which string must be rejected?",
    options: [
      "1010",
      "1111",
      "1001",
      "0101"
    ],
    correct: 3,
    explanation: "0101 begins with 0, so it does not belong to the specified language."
  },
  {
    question: "For the language of all binary strings starting with 1, why is a dead state useful?",
    options: [
      "It makes invalid starting symbols lead to a non-accepting state permanently",
      "It makes every string acceptable",
      "It removes the initial state",
      "It allows the DFA to skip input symbols"
    ],
    correct: 0,
    explanation: "Once the first symbol is 0, the string can never satisfy the condition. The dead state keeps it rejected."
  },
  {
    question: "A lexical analyzer identifies keywords, identifiers and operators in source code. Which concept is directly relevant?",
    options: [
      "Finite automata and pattern recognition",
      "Database normalization only",
      "Memory allocation only",
      "Network routing only"
    ],
    correct: 0,
    explanation: "Finite automata are commonly used in lexical analysis to recognize token patterns."
  },
  {
    question: "A text editor searches for a specific sequence of characters. Which application of automata is most relevant?",
    options: [
      "Pattern recognition and string matching",
      "Grammar production only",
      "State minimization of hardware",
      "Cryptographic key generation only"
    ],
    correct: 0,
    explanation: "Automata can recognize patterns and locate matching strings."
  },
  {
    question: "A protocol requires messages to follow a particular sequence of valid stages. How can automata help?",
    options: [
      "By ignoring the order of messages",
      "By modeling states and allowed transitions between protocol stages",
      "By converting every message into an alphabet",
      "By ensuring that every possible message is accepted"
    ],
    correct: 1,
    explanation: "Finite automata model valid states and enforce allowed transitions between stages in a communication protocol."
  }
];

const optionLetters = ["A", "B", "C", "D"];

const quizForm = document.getElementById("quizForm");
const quizContainer = document.getElementById("quiz");
const resultContainer = document.getElementById("result");
const retryButton = document.getElementById("retry");
const submitButton = quizForm ? quizForm.querySelector('button[type="submit"]') : null;

function displayQuiz() {
  quizContainer.innerHTML = "";
  resultContainer.innerHTML = "";
  if (retryButton) {
    retryButton.hidden = true;
  }
  if (submitButton) {
    submitButton.disabled = false;
  }

  quizData.forEach((q, qIndex) => {
    const qNumber = qIndex + 1;
    const questionDiv = document.createElement("div");
    questionDiv.className = "question";

    const questionTitle = document.createElement("h3");
    questionTitle.textContent = `${qNumber}. ${q.question}`;
    questionDiv.appendChild(questionTitle);

    q.options.forEach((optText, optIndex) => {
      const letter = optionLetters[optIndex];
      const label = document.createElement("label");
      label.className = "option";
      label.id = `option-${qNumber}-${optIndex}`;

      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = `question-${qNumber}`;
      radio.value = String(optIndex);

      label.appendChild(radio);
      label.appendChild(document.createTextNode(` ${letter}. ${optText}`));
      questionDiv.appendChild(label);
    });

    quizContainer.appendChild(questionDiv);
  });
}

quizForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let score = 0;
  let answered = 0;

  quizData.forEach((q, qIndex) => {
    const qNumber = qIndex + 1;
    const selected = document.querySelector(`input[name="question-${qNumber}"]:checked`);
    const selectedIndex = selected ? Number(selected.value) : null;

    if (selectedIndex !== null) {
      answered++;
    }

    q.options.forEach((_, optIndex) => {
      const label = document.getElementById(`option-${qNumber}-${optIndex}`);
      if (!label) return;

      label.classList.remove("correct", "incorrect");

      if (optIndex === q.correct) {
        label.classList.add("correct");
      }

      if (selectedIndex === optIndex) {
        if (optIndex === q.correct) {
          score++;
        } else {
          label.classList.add("incorrect");
        }
      }
    });
  });

  const percentage = ((score / quizData.length) * 100).toFixed(1);

  resultContainer.innerHTML = "";

  const heading = document.createElement("h2");
  heading.textContent = "Exam Result";

  const scoreEl = document.createElement("h3");
  scoreEl.textContent = `Score: ${score} / ${quizData.length}`;

  const percentEl = document.createElement("h3");
  percentEl.textContent = `Percentage: ${percentage}%`;

  const answeredEl = document.createElement("p");
  answeredEl.textContent = `Answered: ${answered} / ${quizData.length}`;

  const expHeading = document.createElement("h3");
  expHeading.textContent = "Explanations";

  resultContainer.append(heading, scoreEl, percentEl, answeredEl, expHeading);

  quizData.forEach((q, qIndex) => {
    const qNumber = qIndex + 1;
    const selected = document.querySelector(`input[name="question-${qNumber}"]:checked`);
    const selectedIndex = selected ? Number(selected.value) : null;
    const statusText =
      selectedIndex === null
        ? "Unanswered"
        : selectedIndex === q.correct
          ? "Correct"
          : `Incorrect (You chose ${optionLetters[selectedIndex]})`;

    const explanation = document.createElement("p");
    explanation.textContent = `${qNumber}. [${statusText}] Correct answer: ${optionLetters[q.correct]}. ${q.explanation}`;
    resultContainer.appendChild(explanation);
  });

  if (submitButton) {
    submitButton.disabled = true;
  }
  if (retryButton) {
    retryButton.hidden = false;
  }

  document.querySelectorAll('input[type="radio"]').forEach((input) => {
    input.disabled = true;
  });
});

function restartQuiz() {
  quizForm.reset();
  displayQuiz();
}

window.restartQuiz = restartQuiz;

displayQuiz();
