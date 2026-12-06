@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap');

:root {
  --bg: #0b1020;
  --panel: #151e33;
  --panel2: #10182a;
  --text: #edf3ff;
  --muted: #9aa9c2;
  --accent: #53a7ff;
  --green: #28c98b;
  --red: #ff6474;
  --border: #293753;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: radial-gradient(circle at top right, #172c4c 0%, #0b1020 42%);
  color: var(--text);
  font-family: 'Inter', Arial, sans-serif;
  line-height: 1.6;
  min-height: 100vh;
}

.app {
  width: min(980px, 94%);
  margin: 36px auto 60px;
}

/* Header */
.hero {
  text-align: center;
  margin: 0 0 26px;
}

.eyebrow {
  color: #75bdff;
  text-transform: uppercase;
  letter-spacing: 2px;
  font-size: 0.78rem;
  font-weight: 800;
}

h1 {
  font-size: clamp(2rem, 5vw, 3rem);
  line-height: 1.15;
  margin: 10px 0;
}

.hero p,
.muted {
  color: var(--muted);
}

/* Panels & Buttons */
.panel {
  background: linear-gradient(145deg, rgba(24, 36, 59, 0.98), rgba(17, 26, 44, 0.98));
  border: 1px solid var(--border);
  border-radius: 18px;
  padding: 26px;
  box-shadow: 0 18px 50px rgba(0, 0, 0, 0.2);
}

.intro h2,
.result-panel h2 {
  margin-top: 0;
}

.intro li {
  margin: 10px 0;
  color: #dce6f7;
}

.distribution {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin: 22px 0;
}

.distribution span {
  background: #203653;
  border: 1px solid #345477;
  border-radius: 30px;
  padding: 7px 13px;
  font-size: 0.86rem;
}

button {
  border: 0;
  border-radius: 10px;
  padding: 12px 19px;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  transition: 0.15s ease;
}

button:hover {
  filter: brightness(1.12);
  transform: translateY(-1px);
}

button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
  transform: none;
}

.primary {
  background: var(--accent);
  color: #071426;
}

.secondary {
  background: #273750;
  color: var(--text);
  border: 1px solid #405573;
}

.submit {
  background: #f1b84b;
  color: #241704;
}

.hidden {
  display: none !important;
}

/* Status Bar & Progress */
.statusbar {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin: 18px 0 12px;
}

.statusbar > div {
  background: var(--panel);
  border: 1px solid var(--border);
  border-radius: 13px;
  padding: 12px 16px;
  display: flex;
  flex-direction: column;
}

.statusbar strong {
  font-size: 1.25rem;
}

.timer {
  color: #ffd078;
}

.progress-track {
  height: 8px;
  background: #202d43;
  border-radius: 20px;
  overflow: hidden;
  margin-bottom: 18px;
}

.progress-track div {
  height: 100%;
  width: 0%;
  background: var(--green);
  transition: width 0.25s ease;
}

/* Question Card */
.question-panel {
  min-height: 370px;
  display: flex;
  flex-direction: column;
}

.question-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.level-tag {
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 1px;
  padding: 5px 10px;
  border-radius: 20px;
  background: #203c5b;
  color: #8ecaff;
}

#questionText {
  font-size: 1.28rem;
  line-height: 1.5;
  margin: 22px 0;
}

.options {
  display: grid;
  gap: 11px;
}

.option {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  background: #111b2e;
  border: 1px solid #30415e;
  border-radius: 12px;
  padding: 13px 15px;
  cursor: pointer;
  transition: 0.15s ease;
}

.option:hover {
  border-color: var(--accent);
  background: #172741;
}

.option.selected {
  border-color: var(--accent);
  background: #173252;
  box-shadow: inset 0 0 0 1px var(--accent);
}

.option input {
  margin-top: 5px;
  accent-color: var(--accent);
  transform: scale(1.15);
}

.letter {
  font-weight: 800;
  color: #8ecaff;
  min-width: 22px;
}

.navigation {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-top: auto;
  padding-top: 26px;
}

/* Question Map */
.question-map-panel {
  margin-top: 16px;
}

.map-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.map-heading h3 {
  margin: 0;
}

.question-map {
  display: grid;
  grid-template-columns: repeat(10, 1fr);
  gap: 7px;
}

.map-btn {
  padding: 8px 0;
  background: #202c42;
  color: #dbe6f7;
  border: 1px solid #354661;
  border-radius: 7px;
  font-size: 0.82rem;
}

.map-btn.answered {
  background: #155d48;
  border-color: #238c6c;
}

.map-btn.current {
  outline: 2px solid var(--accent);
  outline-offset: 1px;
}

.submit-area {
  text-align: center;
  margin: 24px 0;
}

.submit-area p {
  color: var(--muted);
  margin-bottom: 10px;
}

/* Results & Review */
.result-panel {
  text-align: center;
}

.score-ring {
  width: 150px;
  height: 150px;
  border: 9px solid #2b8d75;
  border-radius: 50%;
  margin: 20px auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.score-ring strong {
  font-size: 2rem;
}

.score-ring span {
  color: var(--muted);
  font-size: 0.85rem;
}

.score-summary {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  margin: 20px 0;
}

.score-summary div {
  background: #101a2c;
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 12px;
}

.score-summary strong,
.score-summary span {
  display: block;
}

.score-summary strong {
  font-size: 1.25rem;
}

.score-summary span {
  font-size: 0.8rem;
  color: var(--muted);
}

.review-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  margin: 28px 0 14px;
}

.review-heading h2 {
  margin: 0;
}

.review-heading p {
  margin: 3px 0;
  color: var(--muted);
}

.review-count {
  white-space: nowrap;
  color: #8ecaff;
}

.review-item {
  background: var(--panel);
  border: 1px solid var(--border);
  border-radius: 14px;
  margin: 12px 0;
  overflow: hidden;
}

.review-top {
  padding: 16px 18px;
  display: flex;
  justify-content: space-between;
  gap: 12px;
}

.review-top h3 {
  font-size: 1rem;
  margin: 0;
}

.status {
  font-weight: 800;
  white-space: nowrap;
}

.status.correct {
  color: var(--green);
}

.status.incorrect {
  color: var(--red);
}

.review-detail {
  padding: 0 18px 17px;
  color: #d5e0f1;
}

.review-detail p {
  margin: 7px 0;
}

.answer-correct {
  color: var(--green);
}

.answer-wrong {
  color: var(--red);
}

.explanation {
  background: #101a2c;
  border-left: 3px solid var(--accent);
  padding: 10px 13px;
  border-radius: 5px;
  margin-top: 10px;
}

.back-top {
  display: block;
  margin: 24px auto;
}

footer {
  text-align: center;
  color: #71819d;
  font-size: 0.8rem;
  margin-top: 32px;
}

/* Responsive */
@media (max-width: 620px) {
  .app {
    margin-top: 20px;
  }

  .panel {
    padding: 18px;
  }

  .statusbar {
    grid-template-columns: 1fr 1fr;
  }

  .statusbar > div:last-child {
    grid-column: 1 / -1;
  }

  .question-map {
    grid-template-columns: repeat(6, 1fr);
  }

  .score-summary {
    grid-template-columns: repeat(2, 1fr);
  }

  .review-heading {
    align-items: flex-start;
    flex-direction: column;
  }

  .review-top {
    flex-direction: column;
    gap: 4px;
  }

  .navigation button {
    flex: 1;
    padding: 11px 8px;
  }
}
