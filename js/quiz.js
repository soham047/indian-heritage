// Quiz Application JavaScript

let currentQuiz = null;
let currentQuestionIndex = 0;
let score = 0;
let userAnswers = [];
let startTime = null;
let timerInterval = null;

// Start Quiz
function startQuiz(topic) {
    if (!quizData[topic]) return;
    
    currentQuiz = quizData[topic];
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = new Array(currentQuiz.questions.length).fill(-1);
    startTime = Date.now();
    
    // Hide selection, show quiz
    document.getElementById('quizSelection').style.display = 'none';
    document.getElementById('quizContainer').style.display = 'block';
    
    displayQuestion();
    startTimer();
}

// Display Current Question
function displayQuestion() {
    const quiz = currentQuiz.questions[currentQuestionIndex];
    
    document.getElementById('quizTitle').textContent = currentQuiz.title;
    document.getElementById('questionNumber').textContent = currentQuestionIndex + 1;
    document.getElementById('totalQuestions').textContent = currentQuiz.questions.length;
    document.getElementById('questionText').textContent = quiz.question;
    
    // Update progress bar
    const progress = ((currentQuestionIndex + 1) / currentQuiz.questions.length) * 100;
    document.getElementById('progressBar').style.width = progress + '%';
    
    // Display options
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';
    
    quiz.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerHTML = `<span class="option-letter">${String.fromCharCode(65 + index)}.</span> ${option}`;
        btn.onclick = () => selectAnswer(index);
        
        if (userAnswers[currentQuestionIndex] === index) {
            btn.classList.add('selected');
        }
        
        optionsContainer.appendChild(btn);
    });
    
    // Update navigation buttons
    document.getElementById('prevBtn').disabled = currentQuestionIndex === 0;
    document.getElementById('nextBtn').style.display = currentQuestionIndex < currentQuiz.questions.length - 1 ? 'block' : 'none';
    document.getElementById('submitBtn').style.display = currentQuestionIndex === currentQuiz.questions.length - 1 ? 'block' : 'none';
    
    // Update question navigator
    updateQuestionNavigator();
}

// Select Answer
function selectAnswer(index) {
    userAnswers[currentQuestionIndex] = index;
    displayQuestion();
}

// Next Question
function nextQuestion() {
    if (currentQuestionIndex < currentQuiz.questions.length - 1) {
        currentQuestionIndex++;
        displayQuestion();
    }
}

// Previous Question
function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        displayQuestion();
    }
}

// Update Question Navigator
function updateQuestionNavigator() {
    const navigator = document.getElementById('questionNavigator');
    navigator.innerHTML = '';
    
    for (let i = 0; i < currentQuiz.questions.length; i++) {
        const btn = document.createElement('button');
        btn.className = 'question-num';
        btn.textContent = i + 1;
        
        if (i === currentQuestionIndex) {
            btn.classList.add('active');
        } else if (userAnswers[i] !== -1) {
            btn.classList.add('visited');
        }
        
        btn.onclick = () => {
            currentQuestionIndex = i;
            displayQuestion();
        };
        
        navigator.appendChild(btn);
    }
}

// Start Timer
function startTimer() {
    let timeLeft = currentQuiz.timeLimit;
    
    timerInterval = setInterval(() => {
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            submitQuiz();
            return;
        }
        
        timeLeft--;
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        document.getElementById('timer').textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
        
        // Turn timer red if less than 1 minute left
        if (timeLeft < 60) {
            document.querySelector('.timer-box').style.background = 'linear-gradient(135deg, #ff6b6b, #ff0000)';
        }
    }, 1000);
}

// Submit Quiz
function submitQuiz() {
    clearInterval(timerInterval);
    
    // Calculate score
    score = 0;
    userAnswers.forEach((answer, index) => {
        if (answer === currentQuiz.questions[index].correct) {
            score++;
        }
    });
    
    // Calculate time taken
    const timeTaken = Math.floor((Date.now() - startTime) / 1000);
    const minutes = Math.floor(timeTaken / 60);
    const seconds = timeTaken % 60;
    
    // Show results
    showResults(timeTaken, minutes, seconds);
}

// Show Results
function showResults(timeTaken, minutes, seconds) {
    document.getElementById('quizContainer').style.display = 'none';
    document.getElementById('resultsSection').style.display = 'block';
    
    const totalQuestions = currentQuiz.questions.length;
    const percentage = Math.round((score / totalQuestions) * 100);
    const incorrect = totalQuestions - score;
    
    // Display scores
    document.getElementById('scoreDisplay').textContent = percentage + '%';
    document.getElementById('correctDisplay').textContent = score;
    document.getElementById('incorrectDisplay').textContent = incorrect;
    document.getElementById('timeDisplay').textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    
    // Display performance feedback
    let resultBadge = document.getElementById('resultBadge');
    let resultTitle = document.getElementById('resultTitle');
    let performanceTitle = document.getElementById('performanceTitle');
    let performanceMessage = document.getElementById('performanceMessage');
    
    if (percentage >= 80) {
        resultBadge.innerHTML = '<i class="fas fa-trophy"></i>';
        resultBadge.style.background = 'linear-gradient(135deg, #FFD700, #FFA500)';
        resultTitle.textContent = 'Excellent Performance!';
        performanceTitle.textContent = 'Outstanding Achievement!';
        performanceMessage.textContent = 'You have demonstrated excellent knowledge about this topic. Keep up the great work!';
        performanceMessage.style.color = '#11998e';
    } else if (percentage >= 60) {
        resultBadge.innerHTML = '<i class="fas fa-star"></i>';
        resultBadge.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
        resultTitle.textContent = 'Good Job!';
        performanceTitle.textContent = 'Good Performance!';
        performanceMessage.textContent = 'You have good knowledge about this topic. Consider reviewing the areas you need to improve.';
        performanceMessage.style.color = '#667eea';
    } else if (percentage >= 40) {
        resultBadge.innerHTML = '<i class="fas fa-check"></i>';
        resultBadge.style.background = 'linear-gradient(135deg, #FFD700, #FFA500)';
        resultTitle.textContent = 'Average Performance';
        performanceTitle.textContent = 'Room for Improvement';
        performanceMessage.textContent = 'You have basic knowledge about this topic. Review the content and try again to improve your score.';
        performanceMessage.style.color = '#FFA500';
    } else {
        resultBadge.innerHTML = '<i class="fas fa-lightbulb"></i>';
        resultBadge.style.background = 'linear-gradient(135deg, #ff6b6b, #ff0000)';
        resultTitle.textContent = 'Need More Study';
        performanceTitle.textContent = 'Keep Learning';
        performanceMessage.textContent = 'This topic needs more study. Go back and review the content, then attempt the quiz again.';
        performanceMessage.style.color = '#ff6b6b';
    }
    
    // Display detailed results
    displayDetailedResults();
}

// Display Detailed Results
function displayDetailedResults() {
    const detailedResults = document.getElementById('detailedResults');
    detailedResults.innerHTML = '<h5 class="mt-5 mb-3">Detailed Results</h5>';
    
    const resultsList = document.createElement('div');
    resultsList.className = 'results-list';
    
    currentQuiz.questions.forEach((question, index) => {
        const isCorrect = userAnswers[index] === question.correct;
        const userAnswer = userAnswers[index];
        
        const resultItem = document.createElement('div');
        resultItem.className = 'result-item p-3 mb-3 rounded border-left-' + (isCorrect ? 'success' : 'danger');
        resultItem.style.borderLeft = `4px solid ${isCorrect ? '#11998e' : '#ff6b6b'}`;
        resultItem.style.background = isCorrect ? 'rgba(17, 153, 142, 0.1)' : 'rgba(255, 107, 107, 0.1)';
        
        let html = `
            <div class="d-flex justify-content-between align-items-start">
                <div class="flex-grow-1">
                    <h6>${index + 1}. ${question.question}</h6>
                    <p class="text-muted small mb-2">Your answer: <strong>${userAnswer === -1 ? 'Not answered' : question.options[userAnswer]}</strong></p>
                    <p class="text-muted small">Correct answer: <strong>${question.options[question.correct]}</strong></p>
                    <p class="small mt-2"><em>${question.explanation}</em></p>
                </div>
                <div class="ms-3">
                    <i class="fas ${isCorrect ? 'fa-check-circle text-success' : 'fa-times-circle text-danger'}" style="font-size: 1.5rem;"></i>
                </div>
            </div>
        `;
        
        resultItem.innerHTML = html;
        resultsList.appendChild(resultItem);
    });
    
    detailedResults.appendChild(resultsList);
}

// Exit Quiz
function exitQuiz() {
    if (confirm('Are you sure you want to exit? Your progress will be lost.')) {
        clearInterval(timerInterval);
        backToSelection();
    }
}

// Back to Selection
function backToSelection() {
    currentQuiz = null;
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];
    
    document.getElementById('quizContainer').style.display = 'none';
    document.getElementById('resultsSection').style.display = 'none';
    document.getElementById('quizSelection').style.display = 'block';
    
    // Scroll to top
    window.scrollTo(0, 0);
}

// Retake Same Quiz
function retakeSameQuiz() {
    const quizTopic = Object.keys(quizData).find(key => quizData[key].title === currentQuiz.title);
    startQuiz(quizTopic);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Add styles for result items
    const style = document.createElement('style');
    style.textContent = `
        .results-list {
            max-height: 600px;
            overflow-y: auto;
        }
        
        .result-item {
            transition: all 0.3s ease;
        }
        
        .result-item:hover {
            transform: translateX(5px);
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }
    `;
    document.head.appendChild(style);
});
