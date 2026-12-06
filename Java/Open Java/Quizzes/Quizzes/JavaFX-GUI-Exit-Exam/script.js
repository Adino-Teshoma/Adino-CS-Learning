// JavaFX GUI Exit Examination - Chapter 3
// The answer key is stored in this script and is only shown after submission.
const QUESTIONS = [{"id":1,"level":"Easy","question":"What is the main purpose of a GUI?","options":["To compile source code","To let users interact visually with an application","To store data permanently","To manage network protocols"],"answer":1,"explanation":"A GUI provides visual controls such as buttons, fields, menus, and windows for user interaction."},{"id":2,"level":"Easy","question":"Which Java library was bundled with Java when it was introduced in 1996 for GUI development?","options":["Swing","JavaFX","AWT","Scene Builder"],"answer":2,"explanation":"The lecture states that AWT was bundled with Java when Java was introduced in 1996."},{"id":3,"level":"Easy","question":"Which library replaced AWT components with a richer set of GUI components?","options":["Swing","JDBC","Servlet","JavaFX"],"answer":0,"explanation":"Swing followed AWT and provided a more robust and versatile component set."},{"id":4,"level":"Easy","question":"According to the lecture, JavaFX became the platform for rich internet applications with which JDK release?","options":["JDK 5","JDK 6","JDK 7","JDK 8"],"answer":3,"explanation":"The slides associate JavaFX replacing AWT/Swing as the platform with JDK 8 (2014)."},{"id":5,"level":"Easy","question":"Which statement best describes JavaFX?","options":["A database management system","A Java library for building GUIs","A programming language separate from Java","A command-line shell"],"answer":1,"explanation":"JavaFX is a Java library for building graphical user interfaces and rich applications."},{"id":6,"level":"Easy","question":"In JavaFX, which object represents the application window?","options":["Node","Scene","Stage","Pane"],"answer":2,"explanation":"A Stage acts as the window/container for JavaFX content."},{"id":7,"level":"Easy","question":"What does a Scene contain?","options":["The nodes displayed in the application window","Only the application title","Only CSS files","The Java compiler"],"answer":0,"explanation":"A Scene holds the visual contents, which are nodes."},{"id":8,"level":"Easy","question":"Which method displays a JavaFX Stage?","options":["start()","show()","launch()","init()"],"answer":1,"explanation":"Calling show() on the Stage displays the window."},{"id":9,"level":"Easy","question":"What is a Node in JavaFX?","options":["Only a database record","A Java package","A compiler instruction","A visual element such as a button, text field, or layout"],"answer":3,"explanation":"Buttons, text fields, layouts, images, and similar visual elements are nodes."},{"id":10,"level":"Easy","question":"Which layout arranges children in one horizontal row?","options":["VBox","GridPane","HBox","BorderPane"],"answer":2,"explanation":"HBox arranges its child nodes horizontally in a single row."},{"id":11,"level":"Easy","question":"Which layout arranges children vertically in a column?","options":["VBox","HBox","FlowPane","TilePane"],"answer":0,"explanation":"VBox places child nodes vertically, one above another."},{"id":12,"level":"Easy","question":"Which layout can wrap children to another row or column when space is insufficient?","options":["StackPane","FlowPane","AnchorPane","BorderPane"],"answer":1,"explanation":"FlowPane lays out nodes horizontally or vertically and wraps them when needed."},{"id":13,"level":"Easy","question":"Which layout has top, bottom, left, right, and center regions?","options":["GridPane","TilePane","HBox","BorderPane"],"answer":3,"explanation":"BorderPane provides five regions: top, bottom, left, right, and center."},{"id":14,"level":"Easy","question":"Which layout places each new node on top of the previous node?","options":["StackPane","VBox","FlowPane","AnchorPane"],"answer":0,"explanation":"StackPane stacks its children, with later nodes placed over earlier ones."},{"id":15,"level":"Easy","question":"Which layout organizes nodes into rows and columns?","options":["HBox","BorderPane","GridPane","StackPane"],"answer":2,"explanation":"GridPane places nodes in a grid of rows and columns."},{"id":16,"level":"Easy","question":"Which control is designed to display read-only text or an image?","options":["TextField","Label","TextArea","PasswordField"],"answer":1,"explanation":"A Label displays text, an image, or both; it is not an editable text input."},{"id":17,"level":"Easy","question":"Which control is intended for single-line text input?","options":["TextArea","Label","Button","TextField"],"answer":3,"explanation":"TextField is used to enter or display a single line of text."},{"id":18,"level":"Easy","question":"Which control is suitable for entering multiple lines of text?","options":["TextArea","TextField","PasswordField","RadioButton"],"answer":0,"explanation":"TextArea supports multi-line text input."},{"id":19,"level":"Easy","question":"Which control hides the characters typed by the user?","options":["Label","TextArea","PasswordField","ComboBox"],"answer":2,"explanation":"PasswordField is a text input control designed to conceal entered characters."},{"id":20,"level":"Easy","question":"Which control is normally used to choose one option from a grouped set?","options":["CheckBox","RadioButton","TextArea","MenuBar"],"answer":1,"explanation":"Radio buttons are used for a single choice from a group when grouped together."},{"id":21,"level":"Medium","question":"Which control allows a user to select several independent options?","options":["RadioButton","Label","PasswordField","CheckBox"],"answer":3,"explanation":"CheckBoxes are appropriate when multiple independent selections are allowed."},{"id":22,"level":"Medium","question":"Which statement about ComboBox matches the lecture?","options":["It supports dropdown selections and can be editable","It only displays images","It arranges nodes in rows","It handles only mouse events"],"answer":0,"explanation":"ComboBox provides dropdown choices and supports editable mode."},{"id":23,"level":"Medium","question":"Which JavaFX classes are used to create menus and their top-level bar?","options":["Button, Label, TextField","Scene, Stage, Node","Menu, MenuItem, MenuBar","HBox, VBox, GridPane"],"answer":2,"explanation":"Menu, MenuItem, and MenuBar are the classes identified for menu construction."},{"id":24,"level":"Medium","question":"Which method registers a simple button-click action handler?","options":["setScene()","setOnAction()","setTitle()","getChildren()"],"answer":1,"explanation":"The lecture demonstrates btn.setOnAction(e -> ...) for button actions."},{"id":25,"level":"Medium","question":"What is an event in a GUI application?","options":["A permanent database table","A CSS selector","A layout container","A user action or notification of a change that the application can respond to"],"answer":3,"explanation":"Events include button clicks and key presses and notify the program about actions or state changes."},{"id":26,"level":"Medium","question":"Which event class represents keyboard events?","options":["KeyEvent","MouseEvent","DragEvent","WindowEvent"],"answer":0,"explanation":"KeyEvent represents keyboard actions such as pressed, released, and typed."},{"id":27,"level":"Medium","question":"Which event class is associated with mouse actions?","options":["ActionEvent","TouchEvent","MouseEvent","KeyEvent"],"answer":2,"explanation":"MouseEvent represents mouse clicks, presses, releases, movement, and related actions."},{"id":28,"level":"Medium","question":"Which event class is commonly associated with a button being pressed?","options":["WindowEvent","ActionEvent","ScrollEvent","DragEvent"],"answer":1,"explanation":"ActionEvent is commonly used for actions such as pressing a button."},{"id":29,"level":"Medium","question":"What does event.getCode() return in a key-pressed handler?","options":["The node's CSS style","The event source window","The typed text string only","The key code, represented by KeyCode"],"answer":3,"explanation":"getCode() provides the key code, such as KeyCode.ENTER."},{"id":30,"level":"Medium","question":"In a JavaFX event, what is the event source?","options":["The origin responsible for generating the event","Always the Stage","The final CSS property","The event dispatch chain"],"answer":0,"explanation":"The source identifies the origin that generated the event."},{"id":31,"level":"Medium","question":"What is the event target?","options":["The JavaFX package","The node on which the event is created or targeted","The stylesheet file","The event handler method name"],"answer":1,"explanation":"The target is the node selected to receive the event."},{"id":32,"level":"Medium","question":"Which sequence correctly lists the main event-handling phases described in the slides?","options":["Bubbling, capturing, route construction, target selection","Route construction, target selection, bubbling, capturing","Target selection, route construction, capturing, bubbling","Capturing, target selection, bubbling, route construction"],"answer":2,"explanation":"The lecture lists target selection, route construction, event capturing, and event bubbling."},{"id":33,"level":"Medium","question":"During event capturing, in which direction does the event travel?","options":["From the target to the Stage","Only between sibling nodes","From the CSS file to the Scene","From the root/Stage down toward the target"],"answer":3,"explanation":"Capturing travels down the event dispatch chain from the root toward the target."},{"id":34,"level":"Medium","question":"During event bubbling, in which direction does the event travel?","options":["From the target back toward the root","From the root to the target","From the Stage to the operating system","From the handler to the compiler"],"answer":0,"explanation":"Bubbling travels back from the target node toward the root."},{"id":35,"level":"Medium","question":"Which method registers an event filter?","options":["addEventHandler()","addEventFilter()","setOnAction()","removeEventHandler()"],"answer":1,"explanation":"addEventFilter() registers a filter that processes events during capturing."},{"id":36,"level":"Medium","question":"At which phase do event filters process events?","options":["Bubbling phase only","After the application closes","Capturing phase","Before target selection"],"answer":2,"explanation":"The slides state that event filters process events during the event-capturing phase."},{"id":37,"level":"Medium","question":"Which method registers an event handler on a node for a specified event type?","options":["setScene()","show()","addEventFilter()","addEventHandler()"],"answer":3,"explanation":"addEventHandler(eventType, eventHandler) registers an event handler."},{"id":38,"level":"Medium","question":"Which package contains JavaFX 2D shape classes?","options":["javafx.scene.shape","javafx.scene.paint","javafx.scene.text","javafx.animation"],"answer":0,"explanation":"Shape classes such as Circle, Rectangle, and Line belong to javafx.scene.shape."},{"id":39,"level":"Medium","question":"Which class is the base class for JavaFX 2D shapes, according to the lecture?","options":["Node","Shape","Paint","Group"],"answer":1,"explanation":"The Shape class is identified as the base class for 2D shapes."},{"id":40,"level":"Medium","question":"Which three values define a circle's geometry in the lecture?","options":["x, y, width","startX, startY, endX","centerX, centerY, radius","top, left, bottom"],"answer":2,"explanation":"A circle is defined by its center coordinates and radius."},{"id":41,"level":"Hard & Conceptual","question":"A developer wants a form with labels and fields aligned in rows and columns. Which layout is the most direct choice?","options":["StackPane","FlowPane","HBox","GridPane"],"answer":3,"explanation":"GridPane is designed for row-and-column placement and is suitable for aligned forms."},{"id":42,"level":"Hard & Conceptual","question":"A window contains a toolbar at the top, navigation on the left, and content in the center. Which layout best matches this structure?","options":["BorderPane","TilePane","VBox","FlowPane"],"answer":0,"explanation":"BorderPane directly provides top, left, and center regions."},{"id":43,"level":"Hard & Conceptual","question":"A node must react while an event travels from the root toward the target. Which mechanism should be registered?","options":["An event handler only","An event filter","A bidirectional binding","A FillTransition"],"answer":1,"explanation":"Event filters operate during capturing, as the event travels down toward the target."},{"id":44,"level":"Hard & Conceptual","question":"A child node receives an event and then an ancestor should also get the event while it travels upward. Which phase describes this?","options":["Capturing","Target selection","Bubbling","Route construction"],"answer":2,"explanation":"Bubbling is the return journey from the target node toward the root."},{"id":45,"level":"Hard & Conceptual","question":"A TextField should print its contents when Enter is pressed. Which condition is appropriate inside setOnKeyPressed?","options":["e.getCode() == KeyCode.ENTER","e.getText().equals(KeyCode.ENTER)","input.getText() == KeyCode.ENTER","e.isShortcutDown() == KeyCode.ENTER"],"answer":0,"explanation":"The key code should be compared with KeyCode.ENTER in a key-pressed event."},{"id":46,"level":"Hard & Conceptual","question":"Two text properties must always mirror each other: editing either one updates the other. Which binding is appropriate?","options":["Unidirectional binding","Invalidation listener only","A CSS rule","Bidirectional binding"],"answer":3,"explanation":"Bidirectional binding propagates changes in both directions between two properties."},{"id":47,"level":"Hard & Conceptual","question":"A target property must follow a source property, but direct changes to the target are not allowed while bound. Which technique is this?","options":["Bidirectional binding","Unidirectional binding","Mouse event bubbling","Inline CSS"],"answer":1,"explanation":"Unidirectional binding makes the dependent property mirror the source and prevents direct setting while bound."},{"id":48,"level":"Hard & Conceptual","question":"A listener needs both the previous value and the new value after a property changes. Which listener should be used?","options":["InvalidationListener","EventFilter","ChangeListener","EventDispatcher"],"answer":2,"explanation":"ChangeListener provides the observable, old value, and new value."},{"id":49,"level":"Hard & Conceptual","question":"A listener only needs to know that a property may have become invalid, not the new value. Which listener fits?","options":["InvalidationListener","ChangeListener","MouseEvent","ActionEvent"],"answer":0,"explanation":"InvalidationListener signals possible invalidation but does not directly provide the new value."},{"id":50,"level":"Hard & Conceptual","question":"Which design idea explains how JavaFX properties notify interested objects when values change?","options":["Singleton pattern","Factory pattern","Adapter pattern","Observer pattern"],"answer":3,"explanation":"The Observer pattern allows a subject to notify observers when its state changes."},{"id":51,"level":"Hard & Conceptual","question":"A circle's interior should be red and its outline blue. Which pair of methods is appropriate?","options":["setStroke(Color.RED); setFill(Color.BLUE)","setFill(Color.RED); setStroke(Color.BLUE)","setTextFill(Color.RED); setFont(Color.BLUE)","setStyle(Color.RED); setScene(Color.BLUE)"],"answer":1,"explanation":"setFill sets the interior paint; setStroke sets the outline paint."},{"id":52,"level":"Hard & Conceptual","question":"Which statement correctly distinguishes FillTransition from StrokeTransition?","options":["Both move a node along a path","FillTransition changes opacity; StrokeTransition changes size","FillTransition changes fill color; StrokeTransition changes stroke color","Both rotate a node"],"answer":2,"explanation":"FillTransition animates fill paint, while StrokeTransition animates stroke paint."},{"id":53,"level":"Hard & Conceptual","question":"An object should rotate around its center over time. Which JavaFX transition is intended?","options":["RotateTransition","TranslateTransition","FadeTransition","PauseTransition"],"answer":0,"explanation":"RotateTransition rotates a node around its pivot, typically its center when configured that way."},{"id":54,"level":"Hard & Conceptual","question":"An object should move from one position to another. Which transition is the best match?","options":["ScaleTransition","FillTransition","StrokeTransition","TranslateTransition"],"answer":3,"explanation":"TranslateTransition changes a node's position over time."},{"id":55,"level":"Hard & Conceptual","question":"A node should gradually become transparent or opaque. Which transition should be used?","options":["PathTransition","FadeTransition","RotateTransition","SequentialTransition"],"answer":1,"explanation":"FadeTransition changes opacity over time."},{"id":56,"level":"Hard & Conceptual","question":"An animation should increase or decrease an object's size. Which transition is appropriate?","options":["PauseTransition","FillTransition","ScaleTransition","StrokeTransition"],"answer":2,"explanation":"ScaleTransition changes the scale of a node, making it appear larger or smaller."},{"id":57,"level":"Hard & Conceptual","question":"Three animations must run one after another on the same node. Which transition combines them in order?","options":["SequentialTransition","ParallelTransition","PauseTransition","PathTransition"],"answer":0,"explanation":"SequentialTransition runs its child transitions one after another."},{"id":58,"level":"Hard & Conceptual","question":"Two animations must run at the same time on one object. Which transition should be selected?","options":["SequentialTransition","PauseTransition","PathTransition","ParallelTransition"],"answer":3,"explanation":"ParallelTransition runs multiple child transitions concurrently."},{"id":59,"level":"Hard & Conceptual","question":"An object must travel along a specified continuous path. Which transition is designed for this?","options":["FadeTransition","PathTransition","ScaleTransition","FillTransition"],"answer":1,"explanation":"PathTransition moves a node along a supplied path."},{"id":60,"level":"Hard & Conceptual","question":"A JavaFX application should pause briefly between animation steps. Which transition is designed for that purpose?","options":["RotateTransition","TranslateTransition","PauseTransition","StrokeTransition"],"answer":2,"explanation":"PauseTransition introduces a timed pause before the next animation in a sequence."}];

const EXAM_DURATION_SECONDS = 120 * 60;
let currentIndex = 0;
let answers = Array(QUESTIONS.length).fill(null);
let remainingSeconds = EXAM_DURATION_SECONDS;
let timerId = null;
let submitted = false;

const $ = (id) => document.getElementById(id);
const intro = $("intro");
const exam = $("exam");
const results = $("results");

$("startBtn").addEventListener("click", startExam);
$("previousBtn").addEventListener("click", () => showQuestion(currentIndex - 1));
$("nextBtn").addEventListener("click", () => showQuestion(currentIndex + 1));
$("submitBtn").addEventListener("click", () => submitExam(false));
$("backToTopBtn").addEventListener("click", () => window.scrollTo({top: 0, behavior: "smooth"}));

function startExam() {
  intro.classList.add("hidden");
  exam.classList.remove("hidden");
  renderQuestionMap();
  showQuestion(0);
  updateTimer();
  timerId = setInterval(() => {
    remainingSeconds -= 1;
    updateTimer();
    if (remainingSeconds <= 0) {
      clearInterval(timerId);
      submitExam(true);
    }
  }, 1000);
  window.scrollTo({top: 0, behavior: "smooth"});
}

function updateTimer() {
  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;
  $("timer").textContent = `${String(minutes).padStart(2,"0")}:${String(seconds).padStart(2,"0")}`;
  $("timer").style.color = remainingSeconds <= 300 ? "#ff6474" : "";
}

function showQuestion(index) {
  if (submitted || index < 0 || index >= QUESTIONS.length) return;
  currentIndex = index;
  const q = QUESTIONS[index];
  $("levelTag").textContent = q.level.toUpperCase();
  $("questionNumber").textContent = `Question ${q.id}`;
  $("questionCount").textContent = `${index + 1} / ${QUESTIONS.length}`;
  $("questionText").textContent = q.question;
  const options = $("options");
  options.innerHTML = "";
  q.options.forEach((optionText, optionIndex) => {
    const label = document.createElement("label");
    label.className = "option" + (answers[index] === optionIndex ? " selected" : "");
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = `question-${q.id}`;
    radio.value = optionIndex;
    radio.checked = answers[index] === optionIndex;
    radio.addEventListener("change", () => {
      answers[index] = optionIndex;
      showQuestion(index);
    });
    const letter = document.createElement("span");
    letter.className = "letter";
    letter.textContent = `${String.fromCharCode(65 + optionIndex)}.`;
    const text = document.createElement("span");
    text.textContent = optionText;
    label.append(radio, letter, text);
    options.appendChild(label);
  });
  $("previousBtn").disabled = index === 0;
  $("nextBtn").disabled = index === QUESTIONS.length - 1;
  updateProgress();
  updateQuestionMap();
}

function updateProgress() {
  const answered = answers.filter(answer => answer !== null).length;
  $("answeredCount").textContent = `${answered} / ${QUESTIONS.length}`;
  $("progressBar").style.width = `${(answered / QUESTIONS.length) * 100}%`;
  $("unansweredNotice").textContent = `${QUESTIONS.length - answered} question(s) unanswered. You can still submit, but unanswered questions receive no marks.`;
}

function renderQuestionMap() {
  const map = $("questionMap");
  map.innerHTML = "";
  QUESTIONS.forEach((q, index) => {
    const button = document.createElement("button");
    button.className = "map-btn";
    button.textContent = q.id;
    button.type = "button";
    button.title = `Go to question ${q.id}`;
    button.addEventListener("click", () => showQuestion(index));
    map.appendChild(button);
  });
  updateQuestionMap();
}

function updateQuestionMap() {
  [...$("questionMap").children].forEach((button, index) => {
    button.classList.toggle("answered", answers[index] !== null);
    button.classList.toggle("current", index === currentIndex);
  });
}

function submitExam(autoSubmitted) {
  if (submitted) return;
  const unanswered = answers.filter(answer => answer === null).length;
  if (!autoSubmitted && unanswered > 0) {
    const confirmSubmit = window.confirm(`You have ${unanswered} unanswered question(s). Submit anyway?`);
    if (!confirmSubmit) return;
  } else if (!autoSubmitted) {
    if (!window.confirm("Are you sure you want to submit your examination? You cannot change answers afterward.")) return;
  }
  submitted = true;
  if (timerId) clearInterval(timerId);
  exam.classList.add("hidden");
  results.classList.remove("hidden");
  calculateAndShowResults(autoSubmitted);
  window.scrollTo({top: 0, behavior: "smooth"});
}

function calculateAndShowResults(autoSubmitted) {
  let correct = 0;
  let incorrect = 0;
  let unanswered = 0;
  QUESTIONS.forEach((q, index) => {
    if (answers[index] === null) unanswered++;
    else if (answers[index] === q.answer) correct++;
    else incorrect++;
  });
  const percentage = Math.round((correct / QUESTIONS.length) * 10000) / 100;
  $("scorePercent").textContent = `${Number.isInteger(percentage) ? percentage : percentage.toFixed(2)}%`;
  $("scoreFraction").textContent = `${correct} / ${QUESTIONS.length}`;
  $("correctTotal").textContent = correct;
  $("wrongTotal").textContent = incorrect;
  $("unansweredTotal").textContent = unanswered;
  $("resultMessage").textContent = autoSubmitted
    ? "Time expired. Your examination was submitted automatically. Please review every answer below."
    : "Your examination has been submitted. Review all 60 questions below to learn from correct and incorrect answers.";
  buildMandatoryReview();
}

function buildMandatoryReview() {
  const review = $("reviewList");
  review.innerHTML = "";
  let reviewed = 0;
  QUESTIONS.forEach((q, index) => {
    const selected = answers[index];
    const isCorrect = selected === q.answer;
    const item = document.createElement("article");
    item.className = "review-item";
    const top = document.createElement("div");
    top.className = "review-top";
    const heading = document.createElement("h3");
    heading.textContent = `Q${q.id}. ${q.question}`;
    const status = document.createElement("span");
    status.className = `status ${isCorrect ? "correct" : "incorrect"}`;
    status.textContent = selected === null ? "UNANSWERED" : (isCorrect ? "CORRECT" : "INCORRECT");
    top.append(heading, status);
    const detail = document.createElement("div");
    detail.className = "review-detail";
    const chosen = document.createElement("p");
    chosen.textContent = selected === null
      ? "Your answer: Not answered"
      : `Your answer: ${String.fromCharCode(65 + selected)}. ${q.options[selected]}`;
    chosen.className = isCorrect ? "answer-correct" : "answer-wrong";
    const correctAnswer = document.createElement("p");
    correctAnswer.textContent = `Correct answer: ${String.fromCharCode(65 + q.answer)}. ${q.options[q.answer]}`;
    correctAnswer.className = "answer-correct";
    const level = document.createElement("p");
    level.textContent = `Level: ${q.level}`;
    const explanation = document.createElement("p");
    explanation.className = "explanation";
    explanation.textContent = `Explanation: ${q.explanation}`;
    detail.append(chosen, correctAnswer, level, explanation);
    item.append(top, detail);
    review.appendChild(item);
    reviewed++;
  });
  $("reviewProgress").textContent = `${reviewed} / ${QUESTIONS.length} reviewed`;
}
