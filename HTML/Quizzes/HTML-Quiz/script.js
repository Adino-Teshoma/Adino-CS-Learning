const questions = [
    // CHAPTER 1: INTRODUCTION TO HTML
    {
        question: "1. What does HTML stand for?",
        options: ["Hyperlinks and Text Markup Language", "HyperText Markup Language", "Home Tool Markup Language", "HyperText Machine Language"],
        answer: 1
    },
    {
        question: "2. HTML is best categorized as which type of language?",
        options: ["Object-Oriented Programming Language", "Styling Language", "Markup Language", "Database Query Language"],
        answer: 2
    },
    {
        question: "3. What is the primary purpose of <!DOCTYPE html>?",
        options: ["It links an external CSS file", "It tells the browser to render the page in modern standards mode", "It creates a comment for developers", "It defines the page title"],
        answer: 1
    },
    {
        question: "4. Which element acts as the root container of an HTML document?",
        options: ["<body>", "<head>", "<html>", "<main>"],
        answer: 2
    },
    {
        question: "5. Where should metadata, <title>, and stylesheet links be placed?",
        options: ["Inside <body>", "Inside <header>", "Inside <head>", "Inside <footer>"],
        answer: 2
    },
    {
        question: "6. What tree structure does a browser build when parsing HTML?",
        options: ["CSSOM", "DOM (Document Object Model)", "SQL Tree", "JSON Schema"],
        answer: 1
    },
    {
        question: "7. Which tag sets the character encoding to UTF-8?",
        options: ["<encoding='UTF-8'>", "<meta charset='UTF-8'>", "<charset='UTF-8'>", "<head encoding='UTF-8'>"],
        answer: 1
    },
    {
        question: "8. How do you write a valid comment in HTML?",
        options: ["// This is a comment", "/* This is a comment */", "<!-- This is a comment -->", "# This is a comment"],
        answer: 2
    },
    {
        question: "9. What is the key difference between static and dynamic web pages?",
        options: ["Static HTML cannot use CSS", "Static pages serve fixed files, while dynamic pages can update content using server code or JavaScript", "Dynamic pages do not use HTML", "Static HTML only works offline"],
        answer: 1
    },
    {
        question: "10. What does semantic HTML mean?",
        options: ["Using only <div> and <span>", "Writing HTML in uppercase", "Using tags that describe the meaning and role of content", "Compressing HTML files"],
        answer: 2
    },

    // CHAPTER 2: HTML ELEMENTS AND TAGS
    {
        question: "11. Which of the following is a void element?",
        options: ["<p>", "<div>", "<img>", "<section>"],
        answer: 2
    },
    {
        question: "12. Which element is a block-level element by default?",
        options: ["<span>", "<a>", "<strong>", "<p>"],
        answer: 3
    },
    {
        question: "13. Which element is an inline element by default?",
        options: ["<h1>", "<div>", "<span>", "<ul>"],
        answer: 2
    },
    {
        question: "14. What is the semantic difference between <strong> and <b>?",
        options: ["<strong> indicates importance, while <b> is mainly stylistic bolding", "<b> is larger than <strong>", "<strong> makes text italic", "There is no difference"],
        answer: 0
    },
    {
        question: "15. Which tag represents stress emphasis?",
        options: ["<i>", "<em>", "<u>", "<small>"],
        answer: 1
    },
    {
        question: "16. Which heading tag represents the highest level?",
        options: ["<h6>", "<head>", "<h1>", "<header>"],
        answer: 2
    },
    {
        question: "17. Which attribute must have a unique value per HTML page?",
        options: ["class", "id", "style", "title"],
        answer: 1
    },
    {
        question: "18. Which tag preserves spaces, tabs, and line breaks?",
        options: ["<p>", "<pre>", "<br>", "<code>"],
        answer: 1
    },
    {
        question: "19. Which HTML entity displays a less-than sign?",
        options: ["&gt;", "&amp;", "&lt;", "&quot;"],
        answer: 2
    },
    {
        question: "20. Which element is used for a long quotation?",
        options: ["<q>", "<blockquote>", "<cite>", "<abbr>"],
        answer: 1
    },
    {
        question: "21. Which pair represents deleted and inserted text?",
        options: ["<remove> and <add>", "<strike> and <u>", "<del> and <ins>", "<cut> and <paste>"],
        answer: 2
    },
    {
        question: "22. What does the hidden attribute do?",
        options: ["Makes text white", "Prevents the browser from rendering the element", "Deletes the element from the DOM", "Disables JavaScript"],
        answer: 1
    },
    {
        question: "23. What happens when HTML tags are improperly overlapped?",
        options: ["The browser crashes", "The page refuses to load", "The browser attempts error recovery, possibly creating an unexpected DOM", "The text is deleted"],
        answer: 2
    },
    {
        question: "24. Which is a valid global HTML attribute?",
        options: ["href", "src", "title", "colspan"],
        answer: 2
    },
    {
        question: "25. Which element is a generic inline container?",
        options: ["<div>", "<span>", "<section>", "<aside>"],
        answer: 1
    },

    // CHAPTER 3: LISTS AND TABLES
    {
        question: "26. Which tag creates a bulleted list?",
        options: ["<ol>", "<ul>", "<dl>", "<list>"],
        answer: 1
    },
    {
        question: "27. Which attribute changes the numbering style of an <ol>?",
        options: ["style", "format", "type", "kind"],
        answer: 2
    },
    {
        question: "28. Where should a nested list be placed?",
        options: ["Directly inside <ol> alongside <li>", "Inside a parent <li> element", "Before the opening <ul>", "Inside <dl>"],
        answer: 1
    },
    {
        question: "29. Which tags create a description list?",
        options: ["<dl>, <dt>, <dd>", "<ul>, <li>, <dd>", "<ol>, <dt>, <li>", "<list>, <term>, <desc>"],
        answer: 0
    },
    {
        question: "30. Which tag defines a table row?",
        options: ["<td>", "<th>", "<tr>", "<row>"],
        answer: 2
    },
    {
        question: "31. Which attribute allows a table cell to span multiple columns?",
        options: ["rowspan", "colspan", "span", "cellspan"],
        answer: 1
    },
    {
        question: "32. Which attribute allows a table cell to span multiple rows?",
        options: ["colspan", "vspan", "rowspan", "height"],
        answer: 2
    },
    {
        question: "33. Which <th> attribute improves screen-reader accessibility?",
        options: ["target", "scope", "rel", "headers-type"],
        answer: 1
    },
    {
        question: "34. Which element adds a title directly to a table?",
        options: ["<title>", "<label>", "<caption>", "<legend>"],
        answer: 2
    },
    {
        question: "35. Which elements divide a table into header, body, and footer?",
        options: ["<head>, <body>, <footer>", "<thead>, <tbody>, <tfoot>", "<thgroup>, <tbgroup>, <tfgroup>", "<top>, <middle>, <bottom>"],
        answer: 1
    },

    // CHAPTER 4: HTML FORMS
    {
        question: "36. Which <form> attribute specifies where form data is sent?",
        options: ["method", "target", "action", "enctype"],
        answer: 2
    },
    {
        question: "37. Which HTTP form method appends data to the URL?",
        options: ["POST", "GET", "PUT", "SEND"],
        answer: 1
    },
    {
        question: "38. Which enctype is required for uploading files?",
        options: ["text/plain", "application/x-www-form-urlencoded", "multipart/form-data", "application/json"],
        answer: 2
    },
    {
        question: "39. How do you associate a label with <input id='email'>?",
        options: ["<label name='email'>", "<label for='email'>", "<label link='email'>", "<label id='email'>"],
        answer: 1
    },
    {
        question: "40. How do you group radio buttons so only one can be selected?",
        options: ["Give them the same id", "Give them the same class", "Give them the same name", "Put them in separate forms"],
        answer: 2
    },
    {
        question: "41. What is the default type of a button inside a form?",
        options: ["button", "reset", "submit", "menu"],
        answer: 2
    },
    {
        question: "42. Which element groups related options in a dropdown?",
        options: ["<fieldset>", "<optgroup>", "<datalist>", "<group>"],
        answer: 1
    },
    {
        question: "43. Which element creates a multi-line text input?",
        options: ["<input type='multiline'>", "<textbox>", "<textarea>", "<text>"],
        answer: 2
    },
    {
        question: "44. Which attribute specifies a regular expression for input validation?",
        options: ["regex", "match", "pattern", "validate"],
        answer: 2
    },
    {
        question: "45. What is the key difference between disabled and readonly?",
        options: ["Readonly values are submitted; disabled values are not", "Disabled allows typing; readonly does not", "Readonly works on checkboxes; disabled does not", "There is no difference"],
        answer: 0
    },
    {
        question: "46. Which element provides predefined suggestions while allowing free text?",
        options: ["<select>", "<datalist>", "<menu>", "<output>"],
        answer: 1
    },
    {
        question: "47. Which elements group related form controls with a caption?",
        options: ["<section> and <h1>", "<fieldset> and <legend>", "<div> and <caption>", "<group> and <label>"],
        answer: 1
    },
    {
        question: "48. Which input type creates a slider?",
        options: ["number", "slider", "range", "progress"],
        answer: 2
    },
    {
        question: "49. Which attribute prevents a field from being empty?",
        options: ["mandatory", "validate", "required", "notnull"],
        answer: 2
    },
    {
        question: "50. Why is server-side validation still necessary?",
        options: ["HTML5 validation only works in Firefox", "Client-side validation can be bypassed", "HTML5 validation slows the server", "HTML5 validation does not check text inputs"],
        answer: 1
    },

    // CHAPTER 5: LINKS AND IMAGES
    {
        question: "51. Which <a> attribute specifies the destination URL?",
        options: ["src", "link", "href", "url"],
        answer: 2
    },
    {
        question: "52. Which target value opens a link in a new tab or window?",
        options: ["_self", "_parent", "_top", "_blank"],
        answer: 3
    },
    {
        question: "53. Why is rel='noopener noreferrer' recommended with target='_blank'?",
        options: ["It makes links open faster", "It prevents access to window.opener and hides referrer information", "It downloads the linked page", "It underlines the link"],
        answer: 1
    },
    {
        question: "54. How do you create a link that opens an email client?",
        options: ["<a href='email:test@example.com'>", "<a href='mailto:test@example.com'>", "<a mail='test@example.com'>", "<a href='send:test@example.com'>"],
        answer: 1
    },
    {
        question: "55. What should alt be for a purely decorative image?",
        options: ["Omit alt completely", "alt='decorative image'", "alt=''", "alt='none'"],
        answer: 2
    },
    {
        question: "56. How do width and height attributes improve image display?",
        options: ["They compress the image", "They reserve space before loading and help prevent layout shifts", "They convert PNG to WebP", "They enable zoom on hover"],
        answer: 1
    },
    {
        question: "57. Which attributes help the browser choose image resolutions for different screens?",
        options: ["src and alt", "srcset and sizes", "media and type", "width and scale"],
        answer: 1
    },
    {
        question: "58. Which element is required inside <picture> as the fallback image?",
        options: ["<source>", "<figure>", "<img>", "<canvas>"],
        answer: 2
    },
    {
        question: "59. What does loading='lazy' do?",
        options: ["Reduces image quality", "Defers loading until the image is near the viewport", "Loads the image before CSS", "Converts the image to grayscale"],
        answer: 1
    },
    {
        question: "60. Which image format is vector-based and scales without losing sharpness?",
        options: ["JPEG", "PNG", "WebP", "SVG"],
        answer: 3
    },

    // CHAPTER 6: HTML5
    {
        question: "61. Which semantic element represents the dominant unique content of a page?",
        options: ["<section>", "<article>", "<main>", "<aside>"],
        answer: 2
    },
    {
        question: "62. Which element represents self-contained content like a blog post?",
        options: ["<aside>", "<article>", "<nav>", "<div>"],
        answer: 1
    },
    {
        question: "63. Which element adds subtitles or captions to video or audio?",
        options: ["<caption>", "<subtitle>", "<track>", "<source>"],
        answer: 2
    },
    {
        question: "64. How does <canvas> differ from <svg>?",
        options: ["Canvas draws bitmap graphics using JavaScript; SVG uses scalable vector elements", "SVG cannot be styled with CSS", "Canvas does not require JavaScript", "SVG only supports black and white"],
        answer: 0
    },
    {
        question: "65. How do you access data-product-id='99' using dataset?",
        options: ["element.dataset.product-id", "element.dataset.productId", "element.dataset['data-product-id']", "element.data.productId"],
        answer: 1
    },
    {
        question: "66. Which Web Storage object persists after the browser is closed?",
        options: ["sessionStorage", "tempStorage", "localStorage", "tabStorage"],
        answer: 2
    },
    {
        question: "67. Which elements create a native collapsible disclosure widget?",
        options: ["<accordion> and <title>", "<details> and <summary>", "<dialog> and <header>", "<collapse> and <label>"],
        answer: 1
    },
    {
        question: "68. Which element represents a scalar measurement within a known range?",
        options: ["<progress>", "<meter>", "<time>", "<mark>"],
        answer: 1
    },
    {
        question: "69. What happens to content inside <template> when the page first loads?",
        options: ["It renders at the bottom", "It is not rendered until cloned and inserted using JavaScript", "It repeats automatically", "It is sent to the server as JSON"],
        answer: 1
    },
    {
        question: "70. Which HTML5 element provides native modal and non-modal dialogs?",
        options: ["<popup>", "<modal>", "<dialog>", "<alert>"],
        answer: 2
    }
];

// DISPLAY ALL QUESTIONS
const quiz = document.getElementById("quiz");
const quizForm = document.getElementById("quizForm");
const result = document.getElementById("result");

// Show questions on the webpage
function loadQuiz() {
    quiz.innerHTML = "";

    questions.forEach((q, index) => {
        const questionBox = document.createElement("div");
        questionBox.className = "question";

        const questionTitle = document.createElement("h3");
        questionTitle.textContent = q.question;
        questionBox.appendChild(questionTitle);

        q.options.forEach((option, optionIndex) => {
            const label = document.createElement("label");
            label.className = "option";

            const radio = document.createElement("input");
            radio.type = "radio";
            radio.name = "question" + index;
            radio.value = optionIndex;

            const optionText = document.createElement("span");
            optionText.textContent =
                String.fromCharCode(65 + optionIndex) + ") " + option;

            label.appendChild(radio);
            label.appendChild(optionText);

            questionBox.appendChild(label);
            questionBox.appendChild(document.createElement("br"));
        });

        quiz.appendChild(questionBox);
    });
}

// Check answers after submission
quizForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let score = 0;
    let unanswered = [];
    const userAnswers = [];

    questions.forEach((q, index) => {
        const selected = document.querySelector(
            'input[name="question' + index + '"]:checked'
        );

        if (!selected) {
            unanswered.push(index + 1);
            userAnswers.push(null);
        } else {
            const chosenIndex = Number(selected.value);
            userAnswers.push(chosenIndex);
            if (chosenIndex === q.answer) {
                score++;
            }
        }
    });

    if (unanswered.length > 0) {
        result.textContent =
            "Please answer all questions. Unanswered: " +
            unanswered.join(", ");
        return;
    }

    const percentage = (score / questions.length) * 100;

    result.innerHTML =
        "<h2>Exam Result</h2>" +
        "<h3>Your Score: " + score + " / " + questions.length + "</h3>" +
        "<h3>Percentage: " + percentage.toFixed(2) + "%</h3>";

    // Display correct answers
    questions.forEach((q, index) => {
        const isCorrect = userAnswers[index] === q.answer;
        const selectedAnswer = q.options[userAnswers[index]];
        const correctAnswer = q.options[q.answer];

        const review = document.createElement("p");
        review.className = isCorrect ? "review-item correct" : "review-item wrong";
        review.textContent =
            (index + 1) +
            ". " +
            (isCorrect ? "Correct" : "Incorrect") +
            " — Your answer: " +
            selectedAnswer +
            " | Correct answer: " +
            correctAnswer;

        result.appendChild(review);

        document.querySelectorAll(
            'input[name="question' + index + '"]'
        ).forEach(input => {
            input.disabled = true;
        });
    });

    const retryBtn = document.getElementById("retry");
    if (retryBtn) {
        retryBtn.hidden = false;
    }
});

// Restart examination
function restartQuiz() {
    quizForm.reset();
    result.textContent = "";
    loadQuiz();

    const retryBtn = document.getElementById("retry");
    if (retryBtn) {
        retryBtn.hidden = true;
    }

    window.scrollTo(0, 0);
}

// Make restartQuiz available to the HTML button
window.restartQuiz = restartQuiz;

// Load questions when the page opens
loadQuiz();
