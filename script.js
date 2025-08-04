/*
computer choice
    -generate a random number
    -assign a choice of either rock, paper or scissors depending on the
        generated number
    -return the "choice"

player choice
    -ask for the player choice("rock, paper or scissors")
    -validate user input (is either of the 3 options)
    -return the players choice

game logic
    -track the computer and palyer scores
    -keep track of the rounds
    -compare the computer and player choice
    -give point to the winner of the round (if the result isn't a draw)
    -if round 5 has ended, compare the player and computer scores
*/

let computerChoice;
let humanChoice;
let computerScore;
let humanScore;
let round;
let activeGame = false;

function init() {
  round = 1;
  computerScore = 0;
  humanScore = 0;
}

function getComputerChoice() {
  let generateRandom = Math.floor(Math.random() * 3);
  if (generateRandom === 0) {
    computerChoice = "Rock";
  } else if (generateRandom === 1) {
    computerChoice = "Paper";
  } else {
    computerChoice = "Scissors";
  }
  return computerChoice;
}
function getHumanChoice() {
  humanChoice = prompt("Rock, Paper or Scissors");
  return humanChoice;
}
function playGame() {
  init();
  for (let i = 1; i <= 5; i++) {
    playRound();
    round++;
  }
}
function playRound() {}

console.log(getComputerChoice());
getHumanChoice();
