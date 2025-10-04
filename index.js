const quiz = [
    { question: "What is the capital of France?", options: ["Berlin", "Paris", "Madrid", "Rome"], answer: "Paris" },
    { question: "What is 2 + 2?", options: ["3", "4", "5", "6"], answer: "4" },
    { question: "Which language is used for web development?", options: ["Python", "JavaScript", "C", "Java"], answer: "JavaScript" }
];

let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 15;
let userAnswers = new Array(quiz.length).fill(null);

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const timeEl = document.getElementById("timer");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");
const progressEl = document.getElementById("progress");
const resultBox = document.getElementById("result-box");
const quizBox = document.getElementById("quiz-box");
const scoreEl = document.getElementById("score");
const restartBtn = document.getElementById("restart-btn");
const toggleThemeBtn = document.getElementById("toggle-theme");

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    userAnswers.fill(null); 
    quizBox.classList.remove('hidden');
    resultBox.classList.add('hidden');
    showQuestion();
}

function showQuestion() {
    resetState();
    const ques = quiz[currentQuestion];
    questionEl.textContent = ques.question;

    ques.options.forEach(option => {
        const li = document.createElement("li");
        li.textContent = option;
        li.addEventListener('click', () => selectAnswer(li));
        optionsEl.appendChild(li);
    });
    
    if (userAnswers[currentQuestion] !== null) {
        showPreviousAnswer();
    }

    prevBtn.disabled = currentQuestion === 0;
    nextBtn.disabled = userAnswers[currentQuestion] === null;
    updateProgress();
    resetTimer();
}

function selectAnswer(selectedLi) {
    if (userAnswers[currentQuestion] !== null) return;

    stopTimer();
    const selectedAnswer = selectedLi.textContent;
    const correctAnswer = quiz[currentQuestion].answer;
    userAnswers[currentQuestion] = selectedAnswer; 

    const options = optionsEl.querySelectorAll("li");
    options.forEach(option => {
        option.classList.add("disabled");
        if (option.textContent === correctAnswer) {
            option.classList.add("correct");
        }
    });

    if (selectedAnswer !== correctAnswer) {
        selectedLi.classList.add("wrong");
    }

    nextBtn.disabled = false;
}

function showPreviousAnswer() {
    stopTimer();
    const correctAnswer = quiz[currentQuestion].answer;
    const userAnswer = userAnswers[currentQuestion];
    const options = optionsEl.querySelectorAll("li");

    options.forEach(option => {
        option.classList.add("disabled");
        if (option.textContent === correctAnswer) {
            option.classList.add("correct");
        }
        if (option.textContent === userAnswer && userAnswer !== correctAnswer) {
            option.classList.add("wrong");
        }
    });
}

function resetState() {
    clearInterval(timer);
    timeLeft = 15;
    timeEl.textContent = `Time Left: ${timeLeft}s`;
    optionsEl.innerHTML = "";
}

function resetTimer() {
    if (userAnswers[currentQuestion] !== null) {
        timeEl.textContent = "Answered";
        return;
    }
    
    clearInterval(timer);
    timeLeft = 15;
    timeEl.textContent = `Time Left: ${timeLeft}s`;
    timer = setInterval(() => {
        timeLeft--;
        timeEl.textContent = `Time Left: ${timeLeft}s`;
        if (timeLeft <= 0) {
            clearInterval(timer);
            autoSelect();
        }
    }, 1000);
}

function autoSelect() {
    userAnswers[currentQuestion] = "Timed Out"; 
    const correctAnswer = quiz[currentQuestion].answer;
    const options = optionsEl.querySelectorAll("li");

    options.forEach(option => {
        option.classList.add("disabled");
        if (option.textContent === correctAnswer) {
            option.classList.add("correct");
        }
    });
    nextBtn.disabled = false;
}

function stopTimer() {
    clearInterval(timer);
}

function showResult() {
    quizBox.classList.add('hidden');
    resultBox.classList.remove('hidden');
    
    score = 0;
    for (let i = 0; i < quiz.length; i++) {
        if (userAnswers[i] === quiz[i].answer) {
            score++;
        }
    }
    scoreEl.textContent = `Your Score: ${score} / ${quiz.length}`;
}

function updateProgress() {
    const progressPercent = ((currentQuestion ) / quiz.length) * 100;
    progressEl.style.width = `${progressPercent}%`;
}

nextBtn.addEventListener('click', () => {
    if (currentQuestion < quiz.length - 1) {
        currentQuestion++;
        showQuestion();
    } else {
        showResult();
    }
});

prevBtn.addEventListener('click', () => {
    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestion();
    }
});

restartBtn.addEventListener('click', startQuiz);

toggleThemeBtn.addEventListener('click', () => {
    document.body.classList.toggle("dark");
});

startQuiz();