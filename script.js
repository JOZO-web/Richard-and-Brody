const board = document.getElementById("gameBoard");
const status = document.getElementById("status");

const playerImages = {
  1: "player1.png", // Hráč 1
  2: "player2.png", // Hráč 2
};

let currentPlayer = 1;
let gameState = Array(9).fill(null);
let gameOver = false;

function renderBoard() {
  board.innerHTML = "";
  gameState.forEach((cell, index) => {
    const cellDiv = document.createElement("div");
    cellDiv.classList.add("cell");
    cellDiv.addEventListener("click", () => handleMove(index));
    
    if (cell) {
      const img = document.createElement("img");
      img.src = playerImages[cell];
      img.alt = `Hráč ${cell}`;
      cellDiv.appendChild(img);
    }

    board.appendChild(cellDiv);
  });
}

function handleMove(index) {
  if (gameState[index] || gameOver) return;

  gameState[index] = currentPlayer;
  renderBoard();

  if (checkWinner(currentPlayer)) {
    status.textContent = `Hráč ${currentPlayer} vyhral! 🎉`;
    gameOver = true;
    return;
  }

  if (!gameState.includes(null)) {
    status.textContent = "Remíza!";
    gameOver = true;
    return;
  }

  currentPlayer = currentPlayer === 1 ? 2 : 1;
  status.textContent = `Na rade je hráč ${currentPlayer}`;
}

function checkWinner(player) {
  const wins = [
    [0,1,2], [3,4,5], [6,7,8], // riadky
    [0,3,6], [1,4,7], [2,5,8], // stĺpce
    [0,4,8], [2,4,6]           // uhlopriečky
  ];

  return wins.some(comb => 
    comb.every(index => gameState[index] === player)
  );
}

function resetGame() {
  gameState = Array(9).fill(null);
  currentPlayer = 1;
  gameOver = false;
  status.textContent = "Začína hráč 1";
  renderBoard();
}

// Inicializácia
renderBoard();
status.textContent = "Začína hráč 1";
