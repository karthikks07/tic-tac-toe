// ---------- 1. Get elements from the page ----------
const cells = document.querySelectorAll(".cell");      // all 9 cells
const statusText = document.getElementById("status");  // the message area
const restartButton = document.getElementById("restart");

// ---------- 2. Game variables ----------
// The board is an array of 9 items. "" means the cell is empty.
// Index positions:  0 1 2
//                   3 4 5
//                   6 7 8
let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";   // X always starts
let gameActive = true;     // becomes false when someone wins or it's a draw

// All 8 ways to win: 3 rows, 3 columns, 2 diagonals
const winningCombinations = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],  // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8],  // columns
  [0, 4, 8], [2, 4, 6]              // diagonals
];

// ---------- 3. Handle a player's move ----------
function handleCellClick(event) {
  const cell = event.target;                       // the cell that was clicked
  const index = Number(cell.dataset.index);        // its position (0 to 8)

  // Ignore the click if the cell is taken or the game is over
  if (board[index] !== "" || !gameActive) {
    return;
  }

  // Save the move in the array and show it on the page
  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase()); // adds class "x" or "o" for colors
  cell.disabled = true;                            // can't click this cell again

  // Check what happened after the move
  if (checkWin()) {
    statusText.textContent = "Player " + currentPlayer + " wins! 🎉";
    gameActive = false;
  } else if (checkDraw()) {
    statusText.textContent = "It's a draw! 🤝";
    gameActive = false;
  } else {
    switchPlayer();
  }
}

// ---------- 4. Check for a win ----------
function checkWin() {
  // Loop through every winning combination
  for (let i = 0; i < winningCombinations.length; i++) {
    const [a, b, c] = winningCombinations[i];

    // Win = the first cell isn't empty and all three cells match
    if (board[a] !== "" && board[a] === board[b] && board[a] === board[c]) {
      // Highlight the three winning cells
      cells[a].classList.add("winner");
      cells[b].classList.add("winner");
      cells[c].classList.add("winner");
      return true;
    }
  }
  return false;
}

// ---------- 5. Check for a draw ----------
function checkDraw() {
  // Draw = no empty cells left (we only call this after checking for a win)
  for (let i = 0; i < board.length; i++) {
    if (board[i] === "") {
      return false;  // found an empty cell, so the game continues
    }
  }
  return true;
}

// ---------- 6. Switch players ----------
function switchPlayer() {
  if (currentPlayer === "X") {
    currentPlayer = "O";
  } else {
    currentPlayer = "X";
  }
  statusText.textContent = "Player " + currentPlayer + "'s turn";
}

// ---------- 7. Restart the game ----------
function restartGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = true;
  statusText.textContent = "Player X's turn";

  // Clear every cell on the page
  for (let i = 0; i < cells.length; i++) {
    cells[i].textContent = "";
    cells[i].disabled = false;
    cells[i].classList.remove("x", "o", "winner");
  }
}

// ---------- 8. Listen for clicks ----------
for (let i = 0; i < cells.length; i++) {
  cells[i].addEventListener("click", handleCellClick);
}
restartButton.addEventListener("click", restartGame);
