import React, { useReducer } from 'react';
import './TicTacToe.css'; // Assuming a CSS file for styling

// --- Constants ---
const PLAYER_X = 'X';
const PLAYER_O = 'O';
const SYMBOL_X = '🐈‍⬛'; // Black Cat
const SYMBOL_O = '🐀'; // Rat

// --- Initial State ---
const initialGameState = {
  board: Array(9).fill(null),
  xIsNext: true,
  winner: null,
  isDraw: false,
};

const initialScoreState = {
  [PLAYER_X]: 0,
  [PLAYER_O]: 0,
  draws: 0,
};

const initialState = {
  ...initialGameState,
  score: initialScoreState,
};

// --- Action Types ---
const ACTION_TYPES = {
  MAKE_MOVE: 'MAKE_MOVE',
  RESET_GAME: 'RESET_GAME',
  NEW_GAME: 'NEW_GAME',
};

// --- Helper Functions ---

/**
 * Checks for a winner on the current board.
 * @param {Array<string|null>} board - The current game board.
 * @returns {string|null} The winner ('X' or 'O') or null if no winner.
 */
function calculateWinner(board) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return null;
}

/**
 * Checks if the game is a draw.
 * @param {Array<string|null>} board - The current game board.
 * @returns {boolean} True if it's a draw, false otherwise.
 */
function isBoardFull(board) {
    return board.every(square => square !== null);
}

// --- Reducer Function ---

/**
 * Reducer function to manage the game state.
 * @param {object} state - The current state.
 * @param {object} action - The action to perform.
 * @returns {object} The new state.
 */
function gameReducer(state, action) {
  switch (action.type) {
    case ACTION_TYPES.MAKE_MOVE: {
      const { i } = action.payload;
      const { board, xIsNext, winner, isDraw, score } = state;

      // Ignore if square is already filled or game is over
      if (winner || isDraw || board[i]) {
        return state;
      }

      const newBoard = [...board];
      const currentPlayer = xIsNext ? PLAYER_X : PLAYER_O;
      newBoard[i] = currentPlayer;

      const newWinner = calculateWinner(newBoard);
      const newIsDraw = !newWinner && isBoardFull(newBoard);

      let newScore = score;
      if (newWinner) {
        newScore = { ...score, [newWinner]: score[newWinner] + 1 };
      } else if (newIsDraw) {
        newScore = { ...score, draws: score.draws + 1 };
      }

      return {
        ...state,
        board: newBoard,
        xIsNext: newWinner || newIsDraw ? xIsNext : !xIsNext, // Only toggle if game continues
        winner: newWinner,
        isDraw: newIsDraw,
        score: newScore,
      };
    }

    case ACTION_TYPES.RESET_GAME: {
      // Reset board state, but keep score
      return {
        ...state,
        ...initialGameState,
        score: state.score,
      };
    }

    case ACTION_TYPES.NEW_GAME: {
        // Reset everything, including score
        return initialState;
    }

    default:
      return state;
  }
}

// --- Component: Square ---

/**
 * Represents a single square on the Tic-Tac-Toe board.
 */
function Square({ value, onClick }) {
  const displayValue = value === PLAYER_X ? SYMBOL_X : value === PLAYER_O ? SYMBOL_O : '';
  return (
    <button className="square" onClick={onClick}>
      {displayValue}
    </button>
  );
}

// --- Component: Board ---

/**
 * Renders the 3x3 Tic-Tac-Toe board.
 */
function Board({ board, dispatch }) {
  const renderSquare = (i) => {
    return (
      <Square
        key={i}
        value={board[i]}
        onClick={() => dispatch({ type: ACTION_TYPES.MAKE_MOVE, payload: { i } })}
      />
    );
  };

  return (
    <div className="board">
      {[0, 1, 2].map(row => (
        <div key={row} className="board-row">
          {[0, 1, 2].map(col => renderSquare(row * 3 + col))}
        </div>
      ))}
    </div>
  );
}

// --- Component: GameStatus ---

/**
 * Displays the current status of the game (next player, winner, or draw).
 */
function GameStatus({ winner, isDraw, xIsNext }) {
  let status;
  if (winner) {
    const symbol = winner === PLAYER_X ? SYMBOL_X : SYMBOL_O;
    status = `Winner: ${symbol}`;
  } else if (isDraw) {
    status = 'It\'s a Draw!';
  } else {
    const nextPlayerSymbol = xIsNext ? SYMBOL_X : SYMBOL_O;
    status = `Next player: ${nextPlayerSymbol}`;
  }

  return <div className="game-status">{status}</div>;
}

// --- Component: Scoreboard ---

/**
 * Displays the current score across games.
 */
function Scoreboard({ score }) {
  return (
    <div className="scoreboard">
      <h3>Score</h3>
      <p>
        {SYMBOL_X} (Cat): {score[PLAYER_X]} | {SYMBOL_O} (Rat): {score[PLAYER_O]} | Draws: {score.draws}
      </p>
    </div>
  );
}

// --- Main Component: TicTacToe ---

/**
 * The main component for the Tic-Tac-Toe game.
 */
export default function TicTacToe() {
  const [state, dispatch] = useReducer(gameReducer, initialState);
  const { board, xIsNext, winner, isDraw, score } = state;

  return (
    <div className="game">
      <h1>Meow the Rat: {SYMBOL_X} vs {SYMBOL_O}</h1>
      <Scoreboard score={score} />
      <div className="game-board">
        <Board board={board} dispatch={dispatch} />
      </div>
      <div className="game-info">
        <GameStatus winner={winner} isDraw={isDraw} xIsNext={xIsNext} />
        <div className="game-controls">
          <button onClick={() => dispatch({ type: ACTION_TYPES.RESET_GAME })}>
            {winner || isDraw ? 'Start New Round' : 'Reset Board'}
          </button>
          <button onClick={() => dispatch({ type: ACTION_TYPES.NEW_GAME })}>
            New Game (Reset Score)
          </button>
        </div>
      </div>
      <style jsx global>{`
        /* Basic styling for the game to make it look like a board */
        .game {
          font-family: sans-serif;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 20px;
        }
        .board {
          display: inline-block;
          border: 1px solid #999;
          margin-bottom: 20px;
        }
        .board-row {
          clear: both;
          content: "";
          display: table;
        }
        .square {
          background: #fff;
          border: 1px solid #999;
          float: left;
          font-size: 48px; /* Large for emojis */
          font-weight: bold;
          line-height: 80px;
          height: 80px;
          margin-right: -1px;
          margin-top: -1px;
          padding: 0;
          text-align: center;
          width: 80px;
          cursor: pointer;
          transition: background 0.2s;
        }
        .square:focus {
          outline: none;
          background: #e6e6e6;
        }
        .square:hover {
            background: #f0f0f0;
        }
        .game-status {
          margin-bottom: 10px;
          font-size: 1.2em;
          font-weight: bold;
        }
        .game-controls button {
            margin: 5px;
            padding: 10px 15px;
            font-size: 16px;
            cursor: pointer;
        }
        .scoreboard {
            margin-bottom: 20px;
            padding: 10px;
            border: 1px solid #ccc;
            border-radius: 5px;
            text-align: center;
        }
        .scoreboard h3 {
            margin-top: 0;
        }
      `}</style>
    </div>
  );
}