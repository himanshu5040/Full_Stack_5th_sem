const ball = document.getElementById("ball");
const startBtn = document.getElementById("startBtn");
const hitBtn = document.getElementById("hitBtn");
const playAgain = document.getElementById("playAgain");

const runsText = document.getElementById("runs");
const ballsText = document.getElementById("balls");
const wicketsText = document.getElementById("wickets");
const commentary = document.getElementById("commentary");
const result = document.getElementById("result");

let runs = 0;
let balls = 6;
let wickets = 0;
let target = 12;

let interval;
let ballPos = 10;
let hit = false;

// Start Game
startBtn.onclick = function () {

    runs = 0;
    balls = 6;
    wickets = 0;

    updateBoard();

    result.innerHTML = "";
    commentary.innerHTML = "Game Started";

    playAgain.style.display = "none";

    nextBall();
};

// Move Ball
function nextBall() {

    if (balls == 0 || wickets == 2 || runs >= target) {
        finishGame();
        return;
    }

    hit = false;
    ballPos = 10;
    ball.style.left = ballPos + "px";

    clearInterval(interval);

    interval = setInterval(function () {

        ballPos += 10;
        ball.style.left = ballPos + "px";

        if (ballPos >= 620) {

            clearInterval(interval);

            if (!hit) {

                commentary.innerHTML = "Dot Ball";

                balls--;

                updateBoard();

                setTimeout(nextBall, 1000);
            }
        }

    }, 50);
}

// Hit Ball
function hitBall() {

    if (hit) return;

    hit = true;

    clearInterval(interval);

    if (ballPos >= 560 && ballPos <= 620) {

        runs += 6;
        commentary.innerHTML = "🔥 SIX!!";

    }

    else if (ballPos >= 500) {

        runs += 4;
        commentary.innerHTML = "🏏 FOUR!!";

    }

    else if (ballPos >= 420) {

        runs += 1;
        commentary.innerHTML = "👍 Single";

    }

    else {

        wickets++;
        commentary.innerHTML = "❌ OUT";

    }

    balls--;

    updateBoard();

    setTimeout(nextBall, 1000);
}

// Update Scoreboard
function updateBoard() {

    runsText.innerHTML = runs;
    ballsText.innerHTML = balls;
    wicketsText.innerHTML = wickets;

}

// Finish Game
function finishGame() {

    clearInterval(interval);

    if (runs >= target) {

        result.innerHTML = "🏆 YOU WIN";

        commentary.innerHTML = "Congratulations!";

    }

    else {

        result.innerHTML = "😢 YOU LOSE";

        commentary.innerHTML = "Better Luck Next Time";

    }

    playAgain.style.display = "inline-block";
}

// Buttons
hitBtn.onclick = hitBall;

playAgain.onclick = function () {

    startBtn.click();

};

// Spacebar
document.addEventListener("keydown", function (e) {

    if (e.code === "Space") {

        e.preventDefault();

        hitBall();

    }

});