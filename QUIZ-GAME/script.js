const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");

const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");

const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");

const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const progressBar = document.getElementById("progress");

const quizQuestions = [
    {
        question:"What is the capital of France?",
        answers:[
            {text:"London",correct:false},
            {text:"Berlin",correct:false},
            {text:"Paris",correct:true},
            {text:"Madrid",correct:false},
        ]
    },
    {
        question:"Which planet is known as the Red Planet?",
        answers:[
            {text:"Venus",correct:false},
            {text:"Mars",correct:true},
            {text:"Jupiter",correct:false},
            {text:"Mercury",correct:false},
        ]
    },
    {
        question:"Largest ocean on Earth?",
        answers:[
            {text:"Atlantic",correct:false},
            {text:"Indian",correct:false},
            {text:"Pacific",correct:true},
            {text:"Arctic",correct:false},
        ]
    },
    {
        question:"Which is not a programming language?",
        answers:[
            {text:"Java",correct:false},
            {text:"Python",correct:false},
            {text:"Banana",correct:true},
            {text:"JavaScript",correct:false},
        ]
    },
    {
        question:"Chemical symbol of Gold?",
        answers:[
            {text:"Go",correct:false},
            {text:"Au",correct:true},
            {text:"Ag",correct:false},
            {text:"Gd",correct:false},
        ]
    }
];

let currentQuestionIndex = 0;
let score = 0;
let lock = false;

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

startBtn.onclick = startQuiz;
restartBtn.onclick = restartQuiz;

function startQuiz(){
    score = 0;
    currentQuestionIndex = 0;
    scoreSpan.textContent = 0;

    startScreen.classList.remove("active");
    resultScreen.classList.remove("active");
    quizScreen.classList.add("active");

    showQuestion();
}

function showQuestion(){
    lock = false;
    answersContainer.innerHTML = "";

    const q = quizQuestions[currentQuestionIndex];
    questionText.textContent = q.question;
    currentQuestionSpan.textContent = currentQuestionIndex + 1;

    q.answers.forEach(ans=>{
        const btn = document.createElement("button");
        btn.className = "answer-btn";
        btn.textContent = ans.text;
        if(ans.correct) btn.dataset.correct = true;
        btn.onclick = selectAnswer;
        answersContainer.appendChild(btn);
    });

    progressBar.style.width = (currentQuestionIndex / quizQuestions.length) * 100 + "%";
}

function selectAnswer(e){
    if(lock) return;
    lock = true;

    const btn = e.target;
    if(btn.dataset.correct){
        btn.classList.add("correct");
        score++;
        scoreSpan.textContent = score;
    } else {
        btn.classList.add("incorrect");
    }

    [...answersContainer.children].forEach(b=>{
        if(b.dataset.correct) b.classList.add("correct");
        b.disabled = true;
    });

    setTimeout(()=>{
        currentQuestionIndex++;
        if(currentQuestionIndex < quizQuestions.length){
            showQuestion();
        } else {
            showResults();
        }
    },1000);
}

function showResults(){
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");

    finalScoreSpan.textContent = score;

    resultMessage.textContent =
        score === quizQuestions.length ? "Perfect! 🎉" :
        score >= quizQuestions.length / 2 ? "Well Done 👍" :
        "Keep Practicing 💪";
}

function restartQuiz(){
    startScreen.classList.add("active");
    quizScreen.classList.remove("active");
    resultScreen.classList.remove("active");
}
