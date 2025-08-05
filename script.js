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
let humanChoice;
let computerChoice;

function getHumanChoice() {
  humanChoice = prompt("Rock, Paper or Scissors");
  let lowerCased = humanChoice.toLowerCase().slice(1);
  let capitalized = humanChoice.charAt(0).toUpperCase();
  humanChoice = capitalized + lowerCased;
  if (
    humanChoice !== "Rock" &&
    humanChoice !== "Paper" &&
    humanChoice !== "Scissors"
  ) {
    alert("invalid input, please give a valid answer");
    humanChoice = prompt("Rock, Paper or Scissors");
  }
  console.log(humanChoice);
  return humanChoice;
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

let playerScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
  if (
    (humanChoice === "Rock" && computerChoice === "Scissors") ||
    (humanChoice === "Paper" && computerChoice === "Rock") ||
    (humanChoice === "Scissors" && computerChoice === "Paper")
  ) {
    console.log(
      `Player chose ${humanChoice} computer choce ${computerChoice}, player wins`
    );
    playerScore++;
  } else if (
    (humanChoice === "Rock" && computerChoice === "Paper") ||
    (humanChoice === "Paper" && computerChoice === "Scissors") ||
    (humanChoice === "Scissors" && computerChoice === "Rock")
  ) {
    console.log(
      `Player chose ${humanChoice} computer choce ${computerChoice}, computer wins`
    );
    computerScore++;
  } else if (
    (humanChoice === "Rock" && computerChoice === "Rock") ||
    (humanChoice === "Paper" && computerChoice === "Paper") ||
    (humanChoice === "Scissors" && computerChoice === "Scissors")
  ) {
    console.log(
      `Player chose ${humanChoice} computer choce ${computerChoice}, it's a draw`
    );
  }
}

function playGame() {
  for (let round = 0; round < 5; round++) {
    humanChoice = getHumanChoice();
    computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice);
    console.log(
      `Player score: ${playerScore}, computer score: ${computerScore}`
    );
  }
  if (playerScore > computerScore) {
    console.log("Player wins");
  } else if (playerScore < computerScore) {
    console.log("Computer wins");
  } else {
    console.log("it's a tie");
  }
}

playGame();
