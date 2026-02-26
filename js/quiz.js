import questions from './questions.js';

let currentQuestionIndex = 0;
let score = 0;
let selectedOption = null;

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const nextBtn = document.getElementById('next-btn');
const progressFill = document.getElementById('progress-fill');
const questionNumber = document.getElementById('question-number');
const quizContainer = document.getElementById('quiz-container');
const resultContainer = document.getElementById('result-container');

// Result elements
const finalPercentage = document.getElementById('final-percentage');
const correctCount = document.getElementById('correct-count');

function loadQuestion() {
    selectedOption = null;
    const currentQuestion = questions[currentQuestionIndex];

    // Update UI
    questionNumber.innerText = `SAVOL ${currentQuestionIndex + 1}/${questions.length}`;
    questionText.innerText = currentQuestion.question;
    progressFill.style.width = `${((currentQuestionIndex) / questions.length) * 100}%`;

    // Clear and load options
    optionsContainer.innerHTML = '';
    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.innerText = option;
        button.onclick = () => selectOption(index, button);
        optionsContainer.appendChild(button);
    });

    nextBtn.innerText = currentQuestionIndex === questions.length - 1 ? "Natijani ko'rish" : "Keyingi";
    nextBtn.style.opacity = '0.5';
    nextBtn.disabled = true;
}

function selectOption(index, button) {
    selectedOption = index;

    // UI update
    document.querySelectorAll('.option-btn').forEach(btn => btn.classList.remove('selected'));
    button.classList.add('selected');

    nextBtn.style.opacity = '1';
    nextBtn.disabled = false;
}

function handleNext() {
    if (selectedOption === null) return;

    // Check answer
    if (selectedOption === questions[currentQuestionIndex].answer) {
        score++;
    }

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    quizContainer.style.display = 'none';
    resultContainer.style.display = 'block';

    const percentage = Math.round((score / questions.length) * 100);
    finalPercentage.innerText = `${percentage}%`;
    correctCount.innerText = score;
    document.getElementById('total-questions').innerText = questions.length;
}

nextBtn.onclick = handleNext;

// Init
loadQuestion();
