function getComputerChoice() {
	let computerChoices = "";
	let randomNumber = Math.floor(Math.random() * 3);

	if (randomNumber == 0) {
		computerChoices = "rock";
	} else if (randomNumber == 1) {
		computerChoices = "paper";
	} else if (randomNumber == 2) {
		computerChoices = "scissors";
	}

	return computerChoices;
}

function getHumanChoice() {
	let humanChoice = "";
	humanChoice = prompt("Please choose Paper, Scissors, or Rock:");

	return humanChoice;
}

function playRound(humanChoice, computerChoice) {
	let human = humanChoice.toLowerCase();
	let winner = "";

	if (human === computerChoice) {
		console.log("ROUND TIE");
	} else if (
		(human == "rock" && computerChoice == "scissors") ||
		(human == "scissors" && computerChoice == "paper") ||
		(human == "paper" && computerChoice == "rock")
	) {
		console.log("HUMAN WIN THE ROUND");
		winner = "human";
	} else if (
		(human == "rock" && computerChoice == "paper") ||
		(human == "scissors" && computerChoice == "rock") ||
		(human == "paper" && computerChoice == "scissors")
	) {
		console.log("COMPUTER WIN THE ROUND");
		winner = "computer";
	} else {
		console.log("Please try again.");
	}

	return winner;
}

function playGame() {
	let humanScore = 0;
	let computerScore = 0;
	let roundSet = 0;

	roundSet = prompt("How many rounds do you want to play?");
	for (let i = 0; i < roundSet; i++) {
		const humanSelection = getHumanChoice();
		const computerSelection = getComputerChoice();

		let winnerScore = playRound(humanSelection, computerSelection);

		if (winnerScore == "human") {
			humanScore++;
		} else {
			computerScore++;
		}
	}
	console.log("=========================================");

	if (humanScore == computerScore) {
		console.log("--==< GAME DRAW! >==--");
		console.log("Human Score: " + humanScore);
		console.log("Computer Score: " + computerScore);
	} else if (humanScore > computerScore) {
		console.log("--==< HUMAN WINS THE GAME!! >==--");
		console.log("Human Score: " + humanScore);
		console.log("Computer Score: " + computerScore);
	} else if (computerScore > humanScore) {
		console.log("--==< COMPUTER WINS THE GAME!! >==--");
		console.log("Human Score: " + humanScore);
		console.log("Computer Score: " + computerScore);
	} else {
		console.log("Please try again.");
	}
}

playGame();
