// Global variables to track game state
let gameStarted = false;
let wins = 0;
let losses = 0;
let draws = 0;
let roundCount = 0;
let results = [];

// Function to validate player name and start the game
function startGame() {
    let nameInput = document.getElementById("playerName").value.trim();

    // Validate empty input
    if (nameInput === "") {
        alert("Please enter your name.");
        return;
    }

    // Display welcome message and start time
    document.getElementById("welcomeMsg").innerHTML = "Welcome, <strong>" + nameInput + "</strong>!";
    document.getElementById("startTime").innerHTML = "Game started at: " + new Date().toLocaleString();
    
    // Allow game to start
    gameStarted = true;
}

// Function to randomly select computer's move
function getComputerChoice() {
    const choices = ["rock", "paper", "scissors"];
    let randomIndex = Math.floor(Math.random() * 3);
    return choices[randomIndex];
}

// Function to play one round of the game
function playRound(playerChoice) {
    // Check if game has started
    if (!gameStarted) {
        alert("Click Start Game first.");
        return;
    }

    let computerChoice = getComputerChoice();
    roundCount++;

    // Update images based on choices
    document.getElementById("playerImg").src = playerChoice + ".jpeg";
    document.getElementById("computerImg").src = computerChoice + ".jpeg";

    let roundResult = "";
    let resultElement = document.getElementById("result");

    // Determine winner using if...else
    if (playerChoice === computerChoice) {
        roundResult = "Draw";
        draws++;
        resultElement.innerHTML = "It's a Draw!";
        resultElement.style.color = "grey";
    } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "scissors" && computerChoice === "paper") ||
        (playerChoice === "paper" && computerChoice === "rock")
    ) {
        roundResult = "Win";
        wins++;
        resultElement.innerHTML = "You Win!";
        resultElement.style.color = "green";
    } else {
        roundResult = "Lose";
        losses++;
        resultElement.innerHTML = "You Lose!";
        resultElement.style.color = "red";
    }

    // Update scoreboard
    document.getElementById("wins").innerHTML = wins;
    document.getElementById("losses").innerHTML = losses;
    document.getElementById("draws").innerHTML = draws;

    // Store result in array
    results.push(roundResult);

    // Add new row to the history table
    let tableBody = document.getElementById("historyBody");
    tableBody.innerHTML += 
        "<tr>" +
            "<td>" + roundCount + "</td>" +
            "<td>" + playerChoice + "</td>" +
            "<td>" + computerChoice + "</td>" +
            "<td>" + roundResult + "</td>" +
        "</tr>";
}

// Function to calculate and show game summary
function showSummary() {
    if (results.length === 0) {
        document.getElementById("summaryText").innerHTML = "No rounds played yet.";
        return;
    }

    // Count wins using a for loop over the results array
    let winCount = 0;
    for (let i = 0; i < results.length; i++) {
        if (results[i] === "Win") {
            winCount++;
        }
    }

    // Calculate rounded win percentage
    let totalRounds = results.length;
    let winPercentage = Math.round((winCount / totalRounds) * 100);

    document.getElementById("summaryText").innerHTML = 
        "You played " + totalRounds + " rounds and won " + winPercentage + "%.";
}

// Function to reset all scores, history, and messages
function resetGame() {
    wins = 0;
    losses = 0;
    draws = 0;
    roundCount = 0;
    results = [];

    // Reset scoreboard display
    document.getElementById("wins").innerHTML = 0;
    document.getElementById("losses").innerHTML = 0;
    document.getElementById("draws").innerHTML = 0;

    // Clear history table rows, result, and summary
    document.getElementById("historyBody").innerHTML = "";
    document.getElementById("result").innerHTML = "Make a move to see the result!";
    document.getElementById("result").style.color = "#333";
    document.getElementById("summaryText").innerHTML = "";

    // Reset images to default
    document.getElementById("playerImg").src = "rock.jpeg";
    document.getElementById("computerImg").src = "rock.jpeg";
}
