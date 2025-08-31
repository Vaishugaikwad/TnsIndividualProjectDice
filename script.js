let scores = [0, 0, 0, 0]; // Scores for 4 players
let currentPlayer = 0; // Player 1 starts
let winningScore = 50; // Target score to win

// Roll Dice button click
document.getElementById("rollBtn").addEventListener("click", function () {
    let diceRoll = Math.floor(Math.random() * 6) + 1; // 1–6
    document.getElementById("dice").src = `images/dice${diceRoll}.png`;

    // Add dice roll to current player's score
    scores[currentPlayer] += diceRoll;

    // Update score display for the current player
    document.getElementById(`score${currentPlayer + 1}`).textContent = scores[currentPlayer];

    // Check if current player has won
    if (scores[currentPlayer] >= winningScore) {
        alert(`🎉 Player ${currentPlayer + 1} Wins!`);
        resetGame();
        return; // Stop execution here
    }

    // Move to the next player
    currentPlayer = (currentPlayer + 1) % 4;
});

// Reset Game button click
document.getElementById("resetBtn").addEventListener("click", resetGame);

// Reset game function
function resetGame() {
    scores = [0, 0, 0, 0];
    currentPlayer = 0;
    for (let i = 0; i < 4; i++) {
        document.getElementById(`score${i + 1}`).textContent = 0;
    }
    document.getElementById("dice").src = "images/dice1.png";
}
