// ===================== QUIZ DATA ======================

const quiz = [

{
question:"Which language runs inside browser?",
options:["Python","Java","JavaScript","C++"],
answer:2
},

{
question:"HTML stands for?",
options:[
"Hyper Text Markup Language",
"High Text Machine Language",
"Hyper Tool Markup Language",
"None"
],
answer:0
},

{
question:"CSS is used for?",
options:[
"Programming",
"Styling",
"Database",
"Networking"
],
answer:1
},

{
question:"Which company developed JavaScript?",
options:[
"Google",
"Netscape",
"Microsoft",
"Apple"
],
answer:1
},

{
question:"Which tag creates hyperlink?",
options:[
"<a>",
"<img>",
"<table>",
"<div>"
],
answer:0
}

];

// ===================== VARIABLES ======================

let currentQuestion = 0;
let score = 0;
let timeLeft = 30;
let interval;

let wrongQuestions = [];
let timeoutQuestions = [];

// ===================== ELEMENTS ======================

const question = document.getElementById("question");
const options = document.getElementById("options");

const progress = document.getElementById("progress");
const timer = document.getElementById("timer");
const scoreText = document.getElementById("score");

// ===================== START ======================

loadQuestion();

// ===================== LOAD QUESTION ======================

function loadQuestion(){

    clearInterval(interval);

    progress.innerText =
    `${currentQuestion+1}/${quiz.length}`;

    question.innerText =
    quiz[currentQuestion].question;

    options.innerHTML="";

    quiz[currentQuestion].options.forEach((option,index)=>{

        let btn=document.createElement("button");

        btn.innerText=option;

        btn.className="option";

        btn.onclick=()=>checkAnswer(index);

        options.appendChild(btn);

    });

    startTimer();

}

// ===================== TIMER ======================

function startTimer(){

    timeLeft=30;

    timer.innerText=timeLeft;

    interval=setInterval(()=>{

        timeLeft--;

        timer.innerText=timeLeft;

        if(timeLeft<=0){

            clearInterval(interval);

            timeUp();

        }

    },1000);

}

// ===================== TIME UP ======================

function timeUp(){

    const buttons=document.querySelectorAll(".option");

    buttons.forEach(btn=>{

        btn.disabled=true;

    });

    buttons[quiz[currentQuestion].answer]
    .classList.add("correct");

    timeoutQuestions.push({

        question:
        quiz[currentQuestion].question,

        correct:
        quiz[currentQuestion].options[
        quiz[currentQuestion].answer]

    });

    setTimeout(()=>{

        nextQuestion();

    },2000);

}

// ===================== CHECK ANSWER ======================

function checkAnswer(index){

    clearInterval(interval);

    const buttons=document.querySelectorAll(".option");

    buttons.forEach(btn=>{

        btn.disabled=true;

    });

    if(index==quiz[currentQuestion].answer){

        buttons[index].classList.add("correct");

        score++;

        scoreText.innerText=score;

    }

    else{

        buttons[index].classList.add("wrong");

        buttons[quiz[currentQuestion].answer]
        .classList.add("correct");

        wrongQuestions.push({

            question:
            quiz[currentQuestion].question,

            your:
            quiz[currentQuestion].options[index],

            correct:
            quiz[currentQuestion].options[
            quiz[currentQuestion].answer]

        });

    }

    setTimeout(()=>{

        nextQuestion();

    },2000);

}

// ===================== NEXT QUESTION ======================

function nextQuestion(){

    currentQuestion++;

    if(currentQuestion<quiz.length){

        loadQuestion();

    }

    else{

        finishQuiz();

    }

}

// ===================== FINISH QUIZ ======================

function finishQuiz(){

    document.querySelector(".container")
    .style.display="none";

    document.getElementById("result")
    .style.display="block";

    document.getElementById("finalScore")
    .innerHTML=`Score : ${score}/${quiz.length}`;

    let percent=(score/quiz.length)*100;

    let rating="";

    if(percent>=80){

        rating="⭐⭐⭐⭐⭐ Excellent";

    }

    else if(percent>=60){

        rating="⭐⭐⭐⭐ Good";

    }

    else if(percent>=40){

        rating="⭐⭐ Average";

    }

    else{

        rating="⭐ Need Practice";

    }

    document.getElementById("rating")
    .innerHTML=rating;

    // Wrong Review

    let wrong=document.getElementById("wrongReview");

    if(wrongQuestions.length==0){

        wrong.innerHTML="<p>No Wrong Answers 🎉</p>";

    }

    else{

        wrongQuestions.forEach(item=>{

            wrong.innerHTML+=`

            <div class="review">

            <p><b>Question:</b>
            ${item.question}</p>

            <p><b>Your Answer:</b>
            ${item.your}</p>

            <p><b>Correct Answer:</b>
            ${item.correct}</p>

            </div>

            `;

        });

    }

    // Timeout Review

    let timeout=document.getElementById("timeoutReview");

    if(timeoutQuestions.length==0){

        timeout.innerHTML="<p>No Timeout Questions 🎉</p>";

    }

    else{

        timeoutQuestions.forEach(item=>{

            timeout.innerHTML+=`

            <div class="review">

            <p><b>Question:</b>
            ${item.question}</p>

            <p><b>Your Answer:</b>
            No Answer</p>

            <p><b>Correct Answer:</b>
            ${item.correct}</p>

            </div>

            `;

        });

    }

}