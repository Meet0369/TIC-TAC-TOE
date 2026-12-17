

// my code menually
import Player from "./components/Player";
import GameBoard from "./components/GameBoard";
import { useEffect, useState } from "react";
import Log from "./components/Log";
import GameOver from './components/GameOver.jsx';
import { checkWinnerSymbol, getBestMove } from "./utils/gameLogic.js";

const PLAYERS = {
  X: 'Player 1',
  O: 'Player 2'
};

const INITIAL_GAME_BOARD = [
  [null, null, null],
  [null, null, null],
  [null, null, null]
];

function deriveActivePlayer(gameTurns) {
  let currentPlayer = 'X';

  if (gameTurns.length > 0 && gameTurns[0].player === 'X') {
    currentPlayer = 'O';
  }

  return currentPlayer;
}

function deriveWinner(gameBoard, players) {
  const winningSymbol = checkWinnerSymbol(gameBoard);
  return winningSymbol ? players[winningSymbol] : undefined;
}

function deriveGameBoard(gameTurns) {
  let gameBoard = [
    [...INITIAL_GAME_BOARD[0]],
    [...INITIAL_GAME_BOARD[1]],
    [...INITIAL_GAME_BOARD[2]]
  ];
  for (const turn of gameTurns) {
    const { square, player } = turn;
    const { row, col } = square;

    gameBoard[row][col] = player;
  }
  return gameBoard;
}

function App() {
  const [gameMode, setGameMode] = useState(null); // null | 'single' | 'two'
  const [players, setPlayers] = useState(PLAYERS);
  const [gameTurns, setGameTurns] = useState([]);

  const activePlayer = deriveActivePlayer(gameTurns);
  const gameBoard = deriveGameBoard(gameTurns);
  const winner = deriveWinner(gameBoard, players);
  const hasDraw = gameTurns.length === 9 && !winner;
  const isAiTurn = gameMode === 'single' && activePlayer === 'O' && !winner && !hasDraw;

  useEffect(() => {
    if (!isAiTurn) {
      return;
    }

    const timerId = setTimeout(() => {
      const aiMove = getBestMove(gameBoard, 'O', 'X');
      if (!aiMove) {
        return;
      }

      setGameTurns((prevTurns) => {
        if (deriveActivePlayer(prevTurns) !== 'O') {
          return prevTurns;
        }
        return [
          { square: aiMove, player: 'O' },
          ...prevTurns,
        ];
      });
    }, 400);

    return () => clearTimeout(timerId);
  }, [isAiTurn, gameBoard]);

  function handleSelectMode(mode) {
    setGameMode(mode);
    setGameTurns([]);
    setPlayers({
      X: 'Player 1',
      O: mode === 'single' ? 'AI' : 'Player 2',
    });
  }

  function handleChangeMode() {
    setGameMode(null);
    setGameTurns([]);
  }

  function handleSelectSquare(rowIndex, colIndex) {
    if (isAiTurn) {
      return;
    }

    setGameTurns((prevTurns) => {
      const currentPlayer = deriveActivePlayer(prevTurns);
      const updatedTurns = [
        { square: { row: rowIndex, col: colIndex }, player: currentPlayer },
        ...prevTurns,
      ];
      return updatedTurns;
    });
  }

  function handleRestart() {
    setGameTurns([]);
  }

  function handlePlayerNameChange(symbol, newName) {
    setPlayers((prevPlayers) => ({
      ...prevPlayers,
      [symbol]: newName,
    }));
  }

  return (
    <main>
      <div id="game-container">
        {!gameMode ? (
          <div id="mode-select">
            <h2>Select Game Mode</h2>
            <p>Choose whether to play solo against AI or with a friend.</p>
            <div className="mode-buttons">
              <button onClick={() => handleSelectMode('single')}>
                1 Player (vs AI)
              </button>
              <button onClick={() => handleSelectMode('two')}>
                2 Players
              </button>
            </div>
          </div>
        ) : (
          <>
            <div id="game-controls">
              <span className="mode-label">
                {gameMode === 'single'
                  ? isAiTurn
                    ? 'AI is thinking...'
                    : 'Mode: 1 Player (vs AI)'
                  : 'Mode: 2 Players'}
              </span>
              <button className="mode-switch-btn" onClick={handleChangeMode}>
                Change Mode
              </button>
            </div>

            <ol id="players" className="highlight-player">
              <Player
                key={`${gameMode}-X`}
                initialName={players.X}
                symbol="X"
                isActive={activePlayer === 'X'}
                onChangeName={handlePlayerNameChange}
              />
              <Player
                key={`${gameMode}-O`}
                initialName={players.O}
                symbol="O"
                isActive={activePlayer === 'O'}
                onChangeName={handlePlayerNameChange}
                isEditable={gameMode !== 'single'}
              />
            </ol>
            {(winner || hasDraw) && (
              <GameOver
                winner={winner}
                onRestart={handleRestart}
                onChangeMode={handleChangeMode}
              />
            )}
            <GameBoard
              onSelectSquare={handleSelectSquare}
              board={gameBoard}
              disabled={isAiTurn}
            />
          </>
        )}
      </div>

      {gameMode && <Log turns={gameTurns} />}
    </main>
  );
}

export default App;
