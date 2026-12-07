const WINS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

// 2D game board ("X", "O", "") -> flat search board ("x", "o", null)
export function toSearchBoard(board2D) {
  return board2D.flat().map((c) => (c === "" ? null : c.toLowerCase()));
}

function getNextState(board, player) {
  const states = [];
  for (let i = 0; i < 9; i++) {
    if (board[i] === null) {
      const next = [...board];
      next[i] = player;
      states.push(next);
    }
  }
  return states;
}

function getNextPlayer(board) {
  const x = board.filter((c) => c === "x").length;
  const o = board.filter((c) => c === "o").length;
  return x === o ? "x" : "o";
}

function isGameOver(board) {
  const winner = WINS.some(
    ([a, b, c]) => board[a] != null && board[a] === board[b] && board[b] === board[c],
  );
  return winner || board.every((c) => c !== null);
}

export function bfs(startBoard) {
  const queue = [startBoard]; // queue: add at the end, take from the front (head)
  const visited = new Set();
  let head = 0;

  while (head < queue.length) {
    const board = queue[head++];
    const key = JSON.stringify(board);
    if (visited.has(key)) continue;
    visited.add(key);
    if (isGameOver(board)) continue;
    queue.push(...getNextState(board, getNextPlayer(board)));
  }
  return visited.size;
}

export function dfs(startBoard) {
  const stack = [startBoard]; // stack: push and pop at the end
  const visited = new Set();

  while (stack.length > 0) {
    const board = stack.pop();
    const key = JSON.stringify(board);
    if (visited.has(key)) continue;
    visited.add(key);
    if (isGameOver(board)) continue;
    stack.push(...getNextState(board, getNextPlayer(board)));
  }
  return visited.size;
}

function getWinner(board) {
  for (const [a, b, c] of WINS) {
    if (board[a] != null && board[a] === board[b] && board[b] === board[c]) {
      return board[a];
    }
  }
  return null;
}

export function countOutcomes(startBoard) {
  const stack = [startBoard];
  const visited = new Set();
  const tally = { x: 0, o: 0, draw: 0 };

  while (stack.length > 0) {
    const board = stack.pop();
    const key = JSON.stringify(board);
    if (visited.has(key)) continue;
    visited.add(key);

    const winner = getWinner(board);
    if (winner) { tally[winner]++; continue; }
    if (board.every((c) => c !== null)) { tally.draw++; continue; }

    stack.push(...getNextState(board, getNextPlayer(board)));
  }
  return tally;
}