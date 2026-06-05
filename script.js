function getComputerChoice(){
   const randomNumber = Math.floor(Math.random()*3)
   if (randomNumber === 0){
    return "rock"
   }
   else if (randomNumber === 1){
    return "paper"
   }
   else {
    return "scissors"
   }
}

console.log(getComputerChoice())

function getHumanChoice() {
    const humanChoice = prompt("Rock, paper, or scissors?");
    return humanChoice;
}

console.log(getHumanChoice());

function playRound(){

    const computerChoice = getComputerChoice();
    const humanChoice = getHumanChoice().toLowerCase();
    
    if (computerChoice === humanChoice){
        console.log("It's a tie!");
    }
    else if (computerChoice === "rock" && humanChoice === "scissors"){
        console.log("Computer wins! Rock beats scissors.");
        computerScore++;
    }
    else if (computerChoice === "paper" && humanChoice === "rock"){
        console.log("Computer wins! Paper beats rock.");
        computerScore++;
    }
    else if (computerChoice === "scissors" && humanChoice === "paper"){
        console.log("Computer wins! Scissors beats paper.");
        computerScore++;
    }
    else {
        console.log("You win! " + humanChoice + " beats " + computerChoice + ".");
        humanScore++;
    }
}

function playGame(){
    let humanScore = 0;
    let computerScore = 0;

    playRound();
    playRound();
    playRound();
    playRound();
    playRound();

 if (humanScore > computerScore) {
        console.log("You win the game!");
    } else if (computerScore > humanScore) {
        console.log("Computer wins the game!");
    } else {
        console.log("It's a tie game!");
    }
}

playGame();
