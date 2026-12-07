import { toSearchBoard, bfs, dfs, countOutcomes } from "./search.js";

class GameState {
  constructor() {
    this.count = 0;
    this.board = [
      ["", "", ""],
      ["", "", ""],
      ["", "", ""],
    ];
    this.whichPlayer = "X";
  }
  reset() {
    this.count = 0;
    this.board = [
      ["", "", ""],
      ["", "", ""],
      ["", "", ""],
    ];
    this.whichPlayer = "X";
  }
  makeMove(row, col) {
    if (this.board[row][col] === "") {
      this.board[row][col] = this.whichPlayer;
      this.count++;
      this.whichPlayer = this.whichPlayer === "X" ? "O" : "X";
    }
  }
  checkWinner() {
    const b = this.board;
    for (let i = 0; i < 3; i++) {
      if (b[i][0] && b[i][0] === b[i][1] && b[i][1] === b[i][2]) return b[i][0];
      if (b[0][i] && b[0][i] === b[1][i] && b[1][i] === b[2][i]) return b[0][i];
    }
    if (b[0][0] && b[0][0] === b[1][1] && b[1][1] === b[2][2]) return b[0][0];
    if (b[0][2] && b[0][2] === b[1][1] && b[1][1] === b[2][0]) return b[0][2];
    return null;
  }
  getCurrentPlayer() {
    return this.whichPlayer;
  }
  getBoard() {
    return this.board;
  }
  getCount() {
    return this.count;
  }
}
const statusEl = document.getElementById("status");
const cells = document.querySelectorAll(".board td");
const htmlboard = document.querySelector(".board");

let game = null;
let gameOver = false;
let moves = []; // stack of [row, col], newest move on top
const scores = { X: 0, O: 0, draw: 0 };
const scoresEl = document.getElementById("scores");

function renderScores() {
  scoresEl.textContent = `X: ${scores.X}  |  O: ${scores.O}  |  Draws: ${scores.draw}`;
}
renderScores();

function addScore(result) { // "X", "O" or "draw"
  scores[result]++;
  renderScores();
}

document.getElementById("resetScoresBtn").addEventListener("click", () => {
  scores.X = 0;
  scores.O = 0;
  scores.draw = 0;
  renderScores();
});
function render() {
  cells.forEach((td) => {
    const row = +td.className[0];
    const col = +td.className[1];
    td.textContent = game ? game.getBoard()[row][col] : "";
  });
}
function startGame() {
  game = new GameState();
  gameOver = false;
  moves = [];
  render();
  statusEl.textContent = "Turn: X";
}

document.getElementById("startBtn").addEventListener("click", startGame);
document.getElementById("restartBtn").addEventListener("click", startGame);
htmlboard.addEventListener("click", (e) => {
  if (!game || gameOver) return;
  if (e.target.tagName !== "TD") return;

  const row = +e.target.className[0];
  const col = +e.target.className[1];
  if (game.getBoard()[row][col] !== "") return;

  game.makeMove(row, col);
  moves.push([row, col]);
  render();

    const winner = game.checkWinner();
  if (winner) {
    statusEl.textContent = `${winner} wins`;
    gameOver = true;
    addScore(winner);
  } else if (game.getCount() === 9) {
    statusEl.textContent = "Draw";
    gameOver = true;
    addScore("draw");
  } else {
    statusEl.textContent = `Turn: ${game.getCurrentPlayer()}`;
  }
});

const searchResult = document.getElementById("searchResult");

function runSearch(name, searchFn) {
  if (!game) {
    searchResult.textContent = "Press Start first";
    return;
  }
  const count = searchFn(toSearchBoard(game.getBoard()));
  searchResult.textContent = `${name} visited ${count} states`;
}

document.getElementById("bfsBtn").addEventListener("click", () => runSearch("BFS", bfs));
document.getElementById("dfsBtn").addEventListener("click", () => runSearch("DFS", dfs));
document.getElementById("outcomeBtn").addEventListener("click", () => {
  const out = document.getElementById("outcomeResult");
  if (!game) {
    out.textContent = "Press Start first";
    return;
  }
  const t = countOutcomes(toSearchBoard(game.getBoard()));
  out.textContent = `X wins: ${t.x}, O wins: ${t.o}, draws: ${t.draw}`;
});

document.getElementById("undoBtn").addEventListener("click", () => {
  if (!game || gameOver || moves.length === 0) return;

  moves.pop(); // remove the most recent move

  // rebuild the game by replaying the remaining moves
  game = new GameState();
  for (const [r, c] of moves) game.makeMove(r, c);

  render();
  statusEl.textContent = `Turn: ${game.getCurrentPlayer()}`;

});