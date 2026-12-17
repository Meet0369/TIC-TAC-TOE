import { WINNING_COMBINATIONS } from "../components/winning-combination.js";

/**
 * Checks the 3x3 board against all winning combinations.
 * Returns the winning player symbol ('X' or 'O'), or null if no winner yet.
 */
export function checkWinnerSymbol(board) {
  for (const combination of WINNING_COMBINATIONS) {
    const first = board[combination[0].row][combination[0].column];
    const second = board[combination[1].row][combination[1].column];
    const third = board[combination[2].row][combination[2].column];

    if (first && first === second && first === third) {
      return first;
    }
  }
  return null;
}

/**
 * Returns true if every cell on the 3x3 board is occupied.
 */
export function isBoardFull(board) {
  return board.every((row) => row.every((cell) => cell !== null));
}

function minimax(board, depth, isMaximizing, aiSymbol, humanSymbol) {
  const winner = checkWinnerSymbol(board);
  if (winner === aiSymbol) return 10 - depth;
  if (winner === humanSymbol) return depth - 10;
  if (isBoardFull(board)) return 0;

  let bestScore = isMaximizing ? -Infinity : Infinity;

  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      if (board[row][col] !== null) continue;

      board[row][col] = isMaximizing ? aiSymbol : humanSymbol;
      const score = minimax(board, depth + 1, !isMaximizing, aiSymbol, humanSymbol);
      board[row][col] = null;

      bestScore = isMaximizing
        ? Math.max(bestScore, score)
        : Math.min(bestScore, score);
    }
  }

  return bestScore;
}

/**
 * Computes the optimal { row, col } move for the AI using minimax.
 * Returns null if no empty squares remain.
 */
export function getBestMove(board, aiSymbol = "O", humanSymbol = "X") {
  const workingBoard = board.map((row) => [...row]);
  let bestScore = -Infinity;
  let bestMove = null;

  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      if (workingBoard[row][col] !== null) continue;

      workingBoard[row][col] = aiSymbol;
      const score = minimax(workingBoard, 0, false, aiSymbol, humanSymbol);
      workingBoard[row][col] = null;

      if (score > bestScore) {
        bestScore = score;
        bestMove = { row, col };
      }
    }
  }

  return bestMove;
}
