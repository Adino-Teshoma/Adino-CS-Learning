
// ======================================
// HTML ONLINE EXAMINATION
// Total Questions: 70
// ======================================

const questions = [

    // CHAPTER 1: INTRODUCTION TO HTML

    {
        question: "1. What does HTML stand for?",
        options: [
            "A) Hyperlinks and Text Markup Language",
            "B) HyperText Markup Language",
            "C) Home Tool Markup Language",
            "D) HyperText Machine Language"
        ],
        answer: 1
    },
    {
        question: "2. HTML is best categorized as which type of language?",
        options: [
            "A) Object-Oriented Programming Language",
            "B) Styling Language",
            "C) Markup Language",
            "D) Database Query Language"
        ],
        answer: 2
    },
    {
        question: "3. What is the primary purpose of <!DOCTYPE html>?",
        options: [
            "A) It links an external CSS file",
            "B) It tells the browser to render in modern standards mode",
            "C) It creates a comment",
            "D) It defines the page title"
        ],
        answer: 1
    },
    {
        question: "4. Which element is the root of an HTML document?",
        options: ["A) <body>", "B) <head>", "C) <html>", "D) <main>"],
        answer: 2
    },
    {
        question: "5. Where should metadata and the title be placed?",
        options: [
            "A) Inside body",
            "B) Inside header",
            "C) Inside head",
            "D) Inside footer"
        ],
        answer: 2
    },
    {
        question: "6. What tree structure does a browser build from HTML?",
        options: [
            "A) CSSOM",
            "B) DOM (Document Object Model)",
            "C) SQL Tree",
            "D) JSON Schema"
        ],
        answer: 1
    },
    {
        question: "7. Which tag sets character encoding to UTF-8?",
        options: [
            "A) <encoding='UTF-8'>",
            "B) <meta charset='UTF-8'>",
            "C) <charset='UTF-8'>",
            "D) <head encoding='UTF-8'>"
        ],
        answer: 1
    },
    {
        question: "8. How do you write a valid HTML comment?",
        options: [
            "A) // This is a comment",
            "B) /* This is a comment */",
            "C) <!-- This is a comment -->",
            "D) # This is a comment"
        ],
        answer: 2
    },
    {
        question: "9. What is the key difference between static and dynamic web pages?",
        options: [
            "A) Static HTML cannot use CSS",
            "B) Static pages serve fixed content, while dynamic pages can update content",
            "C) Dynamic pages do not use HTML",
            "D) Static HTML only works offline"
        ],
        answer: 1
    },
    {
        question: "10. What does semantic HTML mean?",
        options: [
            "A) Using only div and span",
            "B) Writing HTML in uppercase",
            "C) Using tags that describe content meaning and role",
            "D) Compressing HTML files"
        ],
        answer: 2
    },

    // CHAPTER 2: HTML ELEMENTS AND TAGS

    {
        question: "11. Which is a void element?",
        options: ["A) <p>", "B) <div>", "C) <img>", "D) <section>"],
        answer: 2
    },
    {
        question: "12. Which element is block-level by default?",
        options: ["A) <span>", "B) <a>", "C) <strong>", "D) <p>"],
        answer: 3
    },
    {
        question: "13. Which element is inline by default?",
        options: ["A) <h1>", "B) <div>", "C) <span>", "D) <ul>"],
        answer: 2
    },
    {
        question: "14. What is the semantic difference between <strong> and <b>?",
        options: [
            "A) Strong indicates importance; b is stylistic bolding",
            "B) B is larger",
            "C) Strong makes text italic",
            "D) There is no difference"
        ],
        answer: 0
    },
    {
        question: "15. Which tag provides stress emphasis?",
        options: ["A) <i>", "B) <em>", "C) <u>", "D) <small>"],
        answer: 1
    },
    {
        question: "16. Which heading represents the highest level?",
        options: ["A) <h6>", "B) <head>", "C) <h1>", "D) <header>"],
        answer: 2
    },
    {
        question: "17. Which attribute should have a unique value per page?",
        options: ["A) class", "B) id", "C) style", "D) title"],
        answer: 1
    },
    {
        question: "18. Which tag preserves spaces and line breaks?",
        options: ["A) <p>", "B) <pre>", "C) <br>", "D) <code>"],
        answer: 1
    },
    {
        question: "19. Which entity displays a literal less-than sign?",
        options: ["A) &gt;", "B) &amp;", "C) &lt;", "D) &quot;"],
        answer: 2
    },
    {
        question: "20. Which element is used for a long quotation?",
        options: ["A) <q>", "B) <blockquote>", "C) <cite>", "D) <abbr>"],
        answer: 1
    },
    {
        question: "21. Which tags represent deleted and inserted text?",
        options: [
            "A) <remove> and <add>",
            "B) <strike> and <u>",
            "C) <del> and <ins>",
            "D) <cut> and <paste>"
        ],
        answer: 2
    },
    {
        question: "22. What does the hidden attribute do?",
        options: [
            "A) Makes text white",
            "B) Prevents the element from being rendered",
            "C) Deletes the element from DOM",
            "D) Disables JavaScript"
        ],
        answer: 1
    },
    {
        question: "23. What happens when HTML tags are improperly overlapped?",
        options: [
            "A) Browser crashes",
            "B) Page refuses to load",
            "C) Browser attempts error recovery",
            "D) Text is deleted"
        ],
        answer: 2
    },
    {
        question: "24. Which is a valid global HTML attribute?",
        options: ["A) href", "B) src", "C) title", "D) colspan"],
        answer: 2
    },
    {
        question: "25. Which element is a generic inline container?",
        options: ["A) <div>", "B) <span>", "C) <section>", "D) <aside>"],
        answer: 1
    },

    // CHAPTER 3: LISTS AND TABLES

    {
        question: "26. Which tag creates an unordered list?",
        options: ["A) <ol>", "B) <ul>", "C) <dl>", "D) <list>"],
        answer: 1
    },
    {
        question: "27. Which attribute changes the numbering style of an ordered list?",
        options: ["A) style", "B) format", "C) type", "D) kind"],
        answer: 2
    },
    {
        question: "28. Where should a nested list be placed?",
        options: [
            "A) Directly inside ol",
            "B) Inside a parent li element",
            "C) Before ul",
            "D) Inside dl"
        ],
        answer: 1
    },
    {
        question: "29. Which tags create a description list?",
        options: [
            "A) <dl>, <dt>, <dd>",
            "B) <ul>, <li>, <dd>",
            "C) <ol>, <dt>, <li>",
            "D) <list>, <term>, <desc>"
        ],
        answer: 0
    },
    {
        question: "30. Which tag defines a table row?",
        options: ["A) <td>", "B) <th>", "C) <tr>", "D) <row>"],
        answer: 2
    },
    {
        question: "31. Which attribute spans a cell across columns?",
        options: ["A) rowspan", "B) colspan", "C) span", "D) cellspan"],
        answer: 1
    },
    {
        question: "32. Which attribute spans a cell across rows?",
        options: ["A) colspan", "B) vspan", "C) rowspan", "D) height"],
        answer: 2
    },
    {
        question: "33. Which th attribute improves header accessibility?",
        options: ["A) target", "B) scope", "C) rel", "D) headers-type"],
        answer: 1
    },
    {
        question: "34. Which element adds a caption to a table?",
        options: ["A) <title>", "B) <label>", "C) <caption>", "D) <legend>"],
        answer: 2
    },
    {
        question: "35. Which elements divide a table into sections?",
        options: [
            "A) <head>, <body>, <footer>",
            "B) <thead>, <tbody>, <tfoot>",
            "C) <thgroup>, <tbgroup>, <tfgroup>",
            "D) <top>, <middle>, <bottom>"
        ],
        answer: 1
    },

    // CHAPTER 4: HTML FORMS

    {
        question: "36. Which form attribute specifies the submission URL?",
        options: ["A) method", "B) target", "C) action", "D) enctype"],
        answer: 2
    },
    {
        question: "37. Which HTTP method appends form data to the URL?",
        options: ["A) POST", "B) GET", "C) PUT", "D) SEND"],
        answer: 1
    },
    {
        question: "38. Which enctype is required for file uploads?",
        options: [
            "A) text/plain",
            "B) application/x-www-form-urlencoded",
            "C) multipart/form-data",
            "D) application/json"
        ],
        answer: 2
    },
    {
        question: "39. How do you associate a label with input id='email'?",
        options: [
            "A) <label name='email'>",
            "B) <label for='email'>",
            "C) <label link='email'>",
            "D) <label id='email'>"
        ],
        answer: 1
    },
    {
        question: "40. How do you group radio buttons?",
        options: [
            "A) Give them the same id",
            "B) Give them the same class",
            "C) Give them the same name",
            "D) Put them in separate forms"
        ],
        answer: 2
    },
    {
        question: "41. What is the default type of a button inside a form?",
        options: ["A) button", "B) reset", "C) submit", "D) menu"],
        answer: 2
    },
    {
        question: "42. Which element groups options in a select dropdown?",
        options: [
            "A) <fieldset>",
            "B) <optgroup>",
            "C) <datalist>",
            "D) <group>"
        ],
        answer: 1
    },
    {
        question: "43. Which element creates a multiline text input?",
        options: [
            "A) <input type='multiline'>",
            "B) <textbox>",
            "C) <textarea>",
            "D) <text>"
        ],
        answer: 2
    },
    {
        question: "44. Which attribute specifies a regular expression?",
        options: ["A) regex", "B) match", "C) pattern", "D) validate"],
        answer: 2
    },
    {
        question: "45. What is the difference between disabled and readonly?",
        options: [
            "A) Readonly values are submitted; disabled values are not",
            "B) Disabled allows typing",
            "C) Readonly works on checkboxes only",
            "D) There is no difference"
        ],
        answer: 0
    },
    {
        question: "46. Which element provides suggestions while allowing free text?",
        options: [
            "A) <select>",
            "B) <datalist>",
            "C) <menu>",
            "D) <output>"
        ],
        answer: 1
    },
    {
        question: "47. Which elements group related form controls with a caption?",
        options: [
            "A) <section> and <h1>",
            "B) <fieldset> and <legend>",
            "C) <div> and <caption>",
            "D) <group> and <label>"
        ],
        answer: 1
    },
    {
        question: "48. Which input type creates a slider?",
        options: ["A) number", "B) slider", "C) range", "D) progress"],
        answer: 2
    },
    {
        question: "49. Which attribute prevents an empty field submission?",
        options: ["A) mandatory", "B) validate", "C) required", "D) notnull"],
        answer: 2
    },
    {
        question: "50. Why is server-side validation still necessary?",
        options: [
            "A) HTML5 validation only works in Firefox",
            "B) Client-side validation can be bypassed",
            "C) HTML5 validation slows the server",
            "D) HTML5 cannot check text inputs"
        ],
        answer: 1
    },

    // CHAPTER 5: LINKS AND IMAGES

    {
        question: "51. Which attribute specifies a link destination?",
        options: ["A) src", "B) link", "C) href", "D) url"],
        answer: 2
    },
    {
        question: "52. Which target value opens a link in a new tab?",
        options: ["A) _self", "B) _parent", "C) _top", "D) _blank"],
        answer: 3
    },
    {
        question: "53. Why use rel='noopener noreferrer' with target='_blank'?",
        options: [
            "A) It opens links faster",
            "B) It protects window.opener and hides referrer information",
            "C) It downloads the linked page",
            "D) It underlines the link"
        ],
        answer: 1
    },
    {
        question: "54. How do you create an email link?",
        options: [
            "A) <a href='email:test@example.com'>",
            "B) <a href='mailto:test@example.com'>",
            "C) <a mail='test@example.com'>",
            "D) <a href='send:test@example.com'>"
        ],
        answer: 1
    },
    {
        question: "55. What alt value is suitable for a decorative image?",
        options: [
            "A) Omit alt",
            "B) alt='decorative image'",
            "C) alt=''",
            "D) alt='none'"
        ],
        answer: 2
    },
    {
        question: "56. How do width and height improve image loading experience?",
        options: [
            "A) Compress the image",
            "B) Reserve space and help prevent layout shifts",
            "C) Convert PNG to WebP",
            "D) Enable hover zoom"
        ],
        answer: 1
    },
    {
        question: "57. Which attributes help select image resolution for screen widths?",
        options: [
            "A) src and alt",
            "B) srcset and sizes",
            "C) media and type",
            "D) width and scale"
        ],
        answer: 1
    },
    {
        question: "58. Which element is required inside picture as the fallback image?",
        options: ["A) <source>", "B) <figure>", "C) <img>", "D) <canvas>"],
        answer: 2
    },
    {
        question: "59. What does loading='lazy' do?",
        options: [
            "A) Reduces image quality",
            "B) Delays loading until the image is near the viewport",
            "C) Loads before CSS",
            "D) Converts the image to grayscale"
        ],
        answer: 1
    },
    {
        question: "60. Which image format is vector-based?",
        options: ["A) JPEG", "B) PNG", "C) WebP", "D) SVG"],
        answer: 3
    },

    // CHAPTER 6: HTML5

    {
        question: "61. Which element represents the dominant unique page content?",
        options: ["A) <section>", "B) <article>", "C) <main>", "D) <aside>"],
        answer: 2
    },
    {
        question: "62. Which element represents self-contained content?",
        options: ["A) <aside>", "B) <article>", "C) <nav>", "D) <div>"],
        answer: 1
    },
    {
        question: "63. Which element adds subtitles to video or audio?",
        options: ["A) <caption>", "B) <subtitle>", "C) <track>", "D) <source>"],
        answer: 2
    },
    {
        question: "64. How does canvas differ from SVG?",
        options: [
            "A) Canvas draws bitmap graphics via JavaScript; SVG uses scalable vector elements",
            "B) SVG cannot use CSS",
            "C) Canvas does not require JavaScript for drawing",
            "D) SVG only supports black and white"
        ],
        answer: 0
    },
    {
        question: "65. How do you access data-product-id='99' using dataset?",
        options: [
            "A) element.dataset.product-id",
            "B) element.dataset.productId",
            "C) element.dataset['data-product-id']",
            "D) element.data.productId"
        ],
        answer: 1
    },
    {
        question: "66. Which storage persists after closing the browser?",
        options: [
            "A) sessionStorage",
            "B) tempStorage",
            "C) localStorage",
            "D) tabStorage"
        ],
        answer: 2
    },
    {
        question: "67. Which pair creates a native collapsible disclosure widget?",
        options: [
            "A) <accordion> and <title>",
            "B) <details> and <summary>",
            "C) <dialog> and <header>",
            "D) <collapse> and <label>"
        ],
        answer: 1
    },
    {
        question: "68. Which element represents a scalar measurement within a known range?",
        options: ["A) <progress>", "B) <meter>", "C) <time>", "D) <mark>"],
        answer: 1
    },
    {
        question: "69. What happens to template content when the page first loads?",
        options: [
            "A) It renders at the bottom",
            "B) It is inert until cloned and inserted",
            "C) It repeats 10 times",
            "D) It is sent as JSON"
        ],
        answer: 1
    },
    {
        question: "70. Which element provides native dialog functionality?",
        options: ["A) <popup>", "B) <modal>", "C) <dialog>", "D) <alert>"],
        answer: 2
    }

];

// ======================================
// GET HTML ELEMENTS
// ======================================

const quiz = document.getElementById("quiz");
const form = document.getElementById("quizForm");
const result = document.getElementById("result");
const retry = document.getElementById("retry");

// ======================================
// LOAD QUESTIONS
// ======================================

function loadQuiz() {

    quiz.innerHTML = "";

    questions.forEach((q, index) => {

        let html = `
            <div class="question">
                <h3>${q.question}</h3>
        `;

        q.options.forEach((option, i) => {

            html += `
                <label class="option" id="option${index}_${i}">
                    <input
                        type="radio"
                        name="question${index}"
                        value="${i}"
                    >
                    ${option}
                </label>
            `;

        });

        html += `
            <div id="feedback${index}"></div>
            </div>
        `;

        quiz.innerHTML += html;

    });

}

// ======================================
// SUBMIT EXAMINATION
// ======================================

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let score = 0;
    let answered = 0;

    // Check whether all questions are answered

    questions.forEach((q, index) => {

        const selected = document.querySelector(
            `input[name="question${index}"]:checked`
        );

        if (selected) {
            answered++;
        }

    });

    if (answered !== questions.length) {

        result.innerHTML =
            `Please answer all questions! You answered ${answered} of ${questions.length}.`;

        return;

    }

    // Check answers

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

            feedback.innerHTML =
                "<p class='correct'>Correct!</p>";

        } else {

            feedback.innerHTML = `
                <p class="incorrect">Incorrect!</p>
                Correct answer: ${q.options[q.answer]}
            `;

        }

        // Highlight correct answer

        document.getElementById(
            `option${index}_${q.answer}`
        ).classList.add("correct");

        // Highlight user's wrong answer

        if (userAnswer !== q.answer) {

            document.getElementById(
                `option${index}_${userAnswer}`
            ).classList.add("incorrect");

        }

    });

    // Calculate percentage

    const percentage = (score / questions.length) * 100;

    // Display result

    result.innerHTML = `
        <h2>Examination Result</h2>
        <p>Your Score: ${score}/${questions.length}</p>
        <p>Percentage: ${percentage.toFixed(2)}%</p>
    `;

    // Disable inputs after submission

    document.querySelectorAll("input").forEach(input => {
        input.disabled = true;
    });

    form.querySelector("button").disabled = true;

    // Show Try Again button

    retry.hidden = false;

});

// ======================================
// RESTART EXAMINATION
// ======================================

function restartQuiz() {

    result.innerHTML = "";

    retry.hidden = true;

    form.querySelector("button").disabled = false;

    loadQuiz();

}

// ======================================
// START QUIZ
// ======================================

loadQuiz();
