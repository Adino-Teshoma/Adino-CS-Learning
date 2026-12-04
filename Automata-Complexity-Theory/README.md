# Automata & Complexity Theory Examination

An interactive web-based multiple-choice examination built with **HTML**, **CSS**, and **JavaScript** for practicing foundational Automata Theory concepts. It features 30 questions, radio-button answer selection, form submission grading, percentage scoring out of **100%**, visual highlighting for correct and incorrect choices, post-submission explanations, and a **Try Again** reset option.

## Project Structure

- `indexEEE.html` — Page layout, exam form (`#quizForm`), question container (`#quiz`), result panel (`#result`), and retry button (`#retry`).
- `SytleEEE.css` — Styling for questions, option labels, `.correct` and `.incorrect` feedback states, buttons, and layout spacing.
- `script.js` — Question bank (`quizData` with 30 items), dynamic radio-button rendering, answer grading, score and percentage calculation, explanation output, and `restartQuiz()`.

## Topics Covered (30 Questions)

- **Automata & Finite State Machines:** Transition rules, state sets (`Q`), accepting/final states (`F`), and acceptance conditions.
- **Alphabets, Strings & Languages:** Finite alphabets (`Σ`), string length, `ε` (empty string) vs. `∅` (empty set), Kleene star (`Σ*`), Kleene plus (`Σ+`), finite vs. infinite languages, and `L ⊆ Σ*`.
- **Grammars & Representations:** Formal grammar production rules, state transition diagrams, and transition tables.
- **DFA vs. NFA:** Deterministic transition functions (`δ: Q × Σ → Q`), nondeterministic transitions, NFA-to-DFA conversion, multiple accepting states, `ε`-transitions, and dead/trap states.
- **Real-World Applications:** Lexical analysis, string matching in text editors, and protocol state modeling.

## How to Run

1. Place `indexEEE.html`, `SytleEEE.css`, `script.js`, and `README.md` in the same directory.
2. Open `indexEEE.html` in any web browser (such as Chrome, Edge, or Firefox), or serve the folder with a local web server.
3. Select answers using the radio buttons and click **Submit Answers** to view your score, percentage out of `100%`, and explanations.
4. Click **Try Again** to reset the exam and take it again.
