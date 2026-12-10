let randomNumber = Math.floor(Math.random() * 100) + 1;

let attempts = 0;
let bestScore = localStorage.getItem("bestScore");
if(bestScore){
    document.getElementById("bestScore").textContent = bestScore;
}

const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");
const message = document.getElementById("message");
const attemptsText = document.getElementById("attempts");
const bestScoreText = document.getElementById("bestScore");

guessBtn.addEventListener("click", function(){

    let guess = Number(guessInput.value);
    if(guess < 1 || guess > 100){
        message.textContent = "Enter number between 1-100";
        return;
    }

    attempts++;
    attemptsText.textContent = attempts;

    if(guess === randomNumber){
        message.textContent = "🎉 Correct!";

        if(bestScore === null || attempts < bestScore){
            bestScore = attempts;
            localStorage.setItem("bestScore", attempts);
            bestScoreText.textContent = attempts;
        }
    }

    else if(guess < randomNumber){
        message.textContent = "📉 Too Low";
    }
    else{
    message.textContent = "📈 Too High";
    }
    guessInput.value = "";

});

document.getElementById("newGame").addEventListener("click", function(){
    randomNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;

    attemptsText.textContent = "0";
    message.textContent = "Start Guessing...";
    guessInput.value = "";

});