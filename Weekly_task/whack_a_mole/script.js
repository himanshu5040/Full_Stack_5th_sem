const holes = document.querySelectorAll(".hole");
const scoreDisplay = document.getElementById("score");
const timeDisplay = document.getElementById("time");
const startBtn = document.getElementById("startBtn");

let score = 0;
let currentHole = null;
let gameTime = 30;
let moleInterval;
let timer;

function randomHole(){

    holes.forEach(hole=>hole.classList.remove("mole"));
    const index = Math.floor(Math.random()*holes.length);
    currentHole = holes[index];
    currentHole.classList.add("mole");
}

holes.forEach(hole=>{

    hole.addEventListener("click",()=>{
        if(hole===currentHole){
            score++;
            scoreDisplay.textContent = score;

            currentHole.classList.remove("mole");
            currentHole = null;
        }

    });

});

function startGame(){

    score = 0;
    gameTime = 30;

    scoreDisplay.textContent = score;
    timeDisplay.textContent = gameTime;

    clearInterval(moleInterval);
    clearInterval(timer);
    moleInterval = setInterval(randomHole,1000);

    timer = setInterval(()=>{
        gameTime--;
        timeDisplay.textContent = gameTime;

        if(gameTime===0){

            clearInterval(moleInterval);
            clearInterval(timer);
            holes.forEach(hole=>hole.classList.remove("mole"));
            alert("Game Over!\nYour Score: "+score);
        }   },1000);
}

startBtn.addEventListener("click",startGame);