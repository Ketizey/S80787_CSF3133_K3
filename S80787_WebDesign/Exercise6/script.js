// Questions Array (based on topics from your previous exercises)
const questions = [
    {
        question: "Which attribute is used to link an external JavaScript file?",
        options: ["href", "src", "link", "script"],
        answer: "src"
    },
    {
        question: "Which event is used to detect a right-click in JavaScript?",
        options: ["onclick", "onsubmit", "contextmenu", "onhover"],
        answer: "contextmenu"
    },
    {
        question: "Which function checks if a value is Not-a-Number?",
        options: ["parseInt()", "isNaN()", "Math.floor()", "alert()"],
        answer: "isNaN()"
    },
    {
        question: "Which method generates a random number between 0 and 1?",
        options: ["Math.random()", "Math.floor()", "Math.round()", "Math.ceil()"],
        answer: "Math.random()"
    }
];

let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 15;
let timerInterval;
let answered = false;

// Randomly shuffles the questions
function shuffleQuestions() {
    for (let i = questions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [questions[i], questions[j]] = [questions[j], questions[i]];
    }
}

// Sets a countdown timer for answering each question
function startTimer() {
    clearInterval(timerInterval);
    timeLeft = 15;
    document.getElementById("timer").innerText = `Time Left: ${timeLeft}s`;

    timerInterval = setInterval(function() {
        timeLeft--;
        document.getElementById("timer").innerText = `Time Left: ${timeLeft}s`;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            if (!answered) {
                answered = true;
                document.getElementById("feedback").innerText = `Time's up! The correct answer was: ${questions[currentQuestionIndex].answer}`;
                document.getElementById("feedback").style.color = "red";
                document.getElementById("submitBtn").style.display = "none";
                document.getElementById("nextBtn").style.display = "inline-block";
            }
        }
    }, 1000);
}

// Displays the current question and answer options
function displayQuestion() {
    answered = false;
    document.getElementById("feedback").innerText = "";
    document.getElementById("submitBtn").style.display = "inline-block";
    document.getElementById("nextBtn").style.display = "none";

    const currentQ = questions[currentQuestionIndex];
    document.getElementById("questionText").innerText = `${currentQuestionIndex + 1}. ${currentQ.question}`;

    let optionsHTML = "";
    for (let i = 0; i < currentQ.options.length; i++) {
        optionsHTML += `
            <div class="option-item">
                <input type="radio" id="opt${i}" name="quizOption" value="${currentQ.options[i]}">
                <label for="opt${i}">${currentQ.options[i]}</label>
            </div>
        `;
    }
    document.getElementById("optionsContainer").innerHTML = optionsHTML;
}

// Checks whether the selected answer is correct and updates the score
function checkAnswer() {
    const selectedOption = document.querySelector('input[name="quizOption"]:checked');

    // Validate if an option is selected
    if (!selectedOption) {
        alert("Please select an answer before submitting.");
        return;
    }

    if (answered) return;
    answered = true;
    clearInterval(timerInterval);

    const userAnswer = selectedOption.value;
    const correctAnswer = questions[currentQuestionIndex].answer;

    if (userAnswer === correctAnswer) {
        score++;
        document.getElementById("feedback").innerText = "Correct! Good Work!";
        document.getElementById("feedback").style.color = "green";
    } else {
        document.getElementById("feedback").innerText = `Incorrect. The correct answer is: ${correctAnswer}`;
        document.getElementById("feedback").style.color = "red";
    }

    document.getElementById("submitBtn").style.display = "none";
    document.getElementById("nextBtn").style.display = "inline-block";
}

// Moves to the next question, resetting the timer and updating the score
function nextQuestion() {
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        displayQuestion();
        startTimer();
    } else {
        // Quiz finished
        clearInterval(timerInterval);
        document.getElementById("quizContainer").innerHTML = "<h3>Quiz Completed!</h3>";
        document.getElementById("scoreText").innerText = `Your Final Score: ${score} out of ${questions.length}`;
    }
}

// Starts the quiz
function startQuiz() {
    shuffleQuestions();
    displayQuestion();
    startTimer();
}

// Run when the page loads
startQuiz();
