const questions = [
    {
        question: "What is the capital of France?",
        choices: ["Berlin", "Madrid", "Paris", "Rome"],
        answer: "Paris"
    },
    {
        question: "What is 2 + 2?",
        choices: ["3", "4", "5", "6"],
        answer: "4"
    },
    {
        question: "What is the largest planet in our solar system?",
        choices: ["Earth", "Jupiter", "Mars", "Saturn"],
        answer: "Jupiter"
    },
    {
        question: "which language is this script written in?",
        choices: ["Python", "Java", "JavaScript", "C++"],
        answer: "JavaScript"
    }
];
let currentQuestionIndex = 0;
let score = 0;

const questionEl = document.getElementById('question');
const choicesEl = document.getElementById('choices');
const nextBtn = document.getElementById('next-btn');
const scoreEl = document.getElementById('score');

function loadQuestion() {
    const currentQuestion = questions[currentQuestionIndex];
    questionEl.innerText = currentQuestion.question;
    choicesEl.innerHTML = '';
    currentQuestion.choices.forEach(choice => {
        const button = document.createElement('button');
        button.innerText = choice;
        button.oneclick = () => selectAnswer(choice);
        answersElment.appendChild(button);
    });
    nextBtn.disabled=true;
}
function checkAnswer(selectedChoice) {
    const currentQuestion = questions[currentQuestionIndex];
    if (selectedChoice === currentQuestion.correctAnswer) {
        score++;
        scoreEl.innerText = score:
    }
    nextBtn.disabled = false;
}
function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        alert(`Quiz over! Your final score: ${score};
            resetQuiz();
    }
}
function resetQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    scoreEl.innerText = score;
    loadQuestion();
        }
    loadQuestion();
