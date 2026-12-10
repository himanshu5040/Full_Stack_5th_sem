const choices = document.querySelectorAll(".choice");

const result = document.getElementById("result");

const userScoreText = document.getElementById("userScore");
const computerScoreText = document.getElementById("computerScore");

const userMove = document.getElementById("userMove");
const computerMove = document.getElementById("computerMove");

const resetBtn = document.getElementById("reset");

let userScore = 0;
let computerScore = 0;

const computerChoices = ["rock","paper","scissors"];

choices.forEach(button => {

    button.addEventListener("click",()=>{

        const userChoice = button.dataset.choice;

        const computerChoice = computerChoices[Math.floor(Math.random()*3)];

        userMove.innerHTML = userChoice;
        computerMove.innerHTML = computerChoice;

        playGame(userChoice,computerChoice);

    });

});

function playGame(user,computer){

    if(user===computer){
        result.innerHTML="It's a Draw!";
        return;
    }

    if(
        (user==="rock" && computer==="scissors") ||
        (user==="paper" && computer==="rock") ||
        (user==="scissors" && computer==="paper")
    ){
        result.innerHTML="🎉 You Win!";
        userScore++;
        userScoreText.innerHTML=userScore;
    }
    else{
        result.innerHTML="😢 Computer Wins!";
        computerScore++;
        computerScoreText.innerHTML=computerScore;
    }

}

resetBtn.addEventListener("click",()=>{

    userScore=0;
    computerScore=0;

    userScoreText.innerHTML=0;
    computerScoreText.innerHTML=0;

    result.innerHTML="Choose your move!";
    userMove.innerHTML="-";
    computerMove.innerHTML="-";

});