// Play Button
document.getElementById("playBtn").addEventListener("click", playGame);

// Play Again Button
document.getElementById("resetBtn").addEventListener("click", resetGame);

let score = 0;

// Function to Play Game
function playGame() {

    // Remove previous colors
    for (let i = 1; i <= 10; i++) {
        document.getElementById("box" + i).classList.remove("correct", "wrong");
    }

    // Generate Random Number (1-10)
    let randomNumber = Math.floor(Math.random() * 10) + 1;

    // Prompt User
    let guess = Number(prompt("Guess a number between 1 and 10"));

    // Validate Input
    if (guess < 1 || guess > 10 || isNaN(guess)) {
        alert("Please enter a valid number between 1 and 10.");
        return;
    }

    // Display Guess & Random Number
    document.getElementById("guess").textContent = guess;
    document.getElementById("random").textContent = randomNumber;

    // Check Guess
    if (guess === randomNumber) {
        score = 10;
        document.getElementById("score").textContent = score;
        document.getElementById("result").textContent =
            "🎉 Correct! You guessed the number.";

        document.getElementById("box" + randomNumber).classList.add("correct");

    } else {
        score = 0;
        document.getElementById("score").textContent = score;
        document.getElementById("result").textContent =
            "❌ Wrong Guess! The correct number was " + randomNumber;

        document.getElementById("box" + randomNumber).classList.add("wrong");
    }
}

// Reset Game
function resetGame() {

    score = 0;

    document.getElementById("score").textContent = score;
    document.getElementById("guess").textContent = "-";
    document.getElementById("random").textContent = "?";
    document.getElementById("result").textContent = "";

    // Remove box colors
    for (let i = 1; i <= 10; i++) {
        document.getElementById("box" + i).classList.remove("correct", "wrong");
    }

    // Start a new game
    playGame();
}