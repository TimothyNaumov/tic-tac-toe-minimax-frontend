import { useState, useCallback } from "react";
import type { BoardState, GameState, CellValue } from "../types";
import { Board } from "./Board";
import { getComputerMove } from "../api/gameApi";

const EMPTY_BOARD: BoardState = [
  ["", "", ""],
  ["", "", ""],
  ["", "", ""],
];

function checkWinner(board: BoardState): CellValue {
  // Check rows
  for (let i = 0; i < 3; i++) {
    if (board[i][0] && board[i][0] === board[i][1] && board[i][1] === board[i][2]) {
      return board[i][0];
    }
  }

  // Check columns
  for (let i = 0; i < 3; i++) {
    if (board[0][i] && board[0][i] === board[1][i] && board[1][i] === board[2][i]) {
      return board[0][i];
    }
  }

  // Check diagonals
  if (board[0][0] && board[0][0] === board[1][1] && board[1][1] === board[2][2]) {
    return board[0][0];
  }
  if (board[0][2] && board[0][2] === board[1][1] && board[1][1] === board[2][0]) {
    return board[0][2];
  }

  return "";
}

function isBoardFull(board: BoardState): boolean {
  return board.every((row) => row.every((cell) => cell !== ""));
}

export function Game() {
  const [gameState, setGameState] = useState<GameState>({
    board: EMPTY_BOARD,
    status: "playing",
    isPlayerTurn: true,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [iterations, setIterations] = useState<number | null>(null);
  const [useAlphaBeta, setUseAlphaBeta] = useState(true);

  const resetGame = useCallback(() => {
    setGameState({
      board: EMPTY_BOARD,
      status: "playing",
      isPlayerTurn: true,
    });
    setError(null);
    setIterations(null);
  }, []);

  const handleCellClick = useCallback(
    async (row: number, col: number) => {
      if (
        gameState.status !== "playing" ||
        !gameState.isPlayerTurn ||
        gameState.board[row][col] !== "" ||
        isLoading ||
        error
      ) {
        return;
      }

      // Player makes move
      const newBoard: BoardState = gameState.board.map((r, i) =>
        r.map((c, j) => (i === row && j === col ? "X" : c))
      );

      // Check if player won
      const playerWinner = checkWinner(newBoard);
      if (playerWinner === "X") {
        setGameState({
          board: newBoard,
          status: "won",
          isPlayerTurn: false,
        });
        return;
      }

      // Check for draw
      if (isBoardFull(newBoard)) {
        setGameState({
          board: newBoard,
          status: "draw",
          isPlayerTurn: false,
        });
        return;
      }

      // Update state and get computer move
      setGameState({
        board: newBoard,
        status: "playing",
        isPlayerTurn: false,
      });
      setIsLoading(true);
      setError(null);

      try {
        const response = await getComputerMove(newBoard, useAlphaBeta);
        const computerBoard = response.board;
        setIterations(response.iterations);

        // Check if computer won
        const computerWinner = checkWinner(computerBoard);
        if (computerWinner === "O") {
          setGameState({
            board: computerBoard,
            status: "lost",
            isPlayerTurn: false,
          });
          return;
        }

        // Check for draw
        if (isBoardFull(computerBoard)) {
          setGameState({
            board: computerBoard,
            status: "draw",
            isPlayerTurn: false,
          });
          return;
        }

        // Continue playing
        setGameState({
          board: computerBoard,
          status: "playing",
          isPlayerTurn: true,
        });
      } catch {
        setError("Failed to get computer move. Please try again.");
        setGameState({
          board: newBoard,
          status: "playing",
          isPlayerTurn: true,
        });
      } finally {
        setIsLoading(false);
      }
    },
    [gameState, isLoading, error, useAlphaBeta]
  );

  const getStatusMessage = () => {
    if (isLoading) return "Computer is thinking...";
    if (error) return error;
    switch (gameState.status) {
      case "won":
        return "You won!";
      case "lost":
        return "Computer won!";
      case "draw":
        return "It's a draw!";
      default:
        return gameState.isPlayerTurn ? "Your turn (X)" : "Computer's turn (O)";
    }
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <h1 className="text-3xl font-mono font-bold text-stone-800">
        Tic-Tac-Toe
      </h1>

      <div className="font-mono text-lg text-stone-700 h-7">
        {getStatusMessage()}
      </div>

      <Board
        board={gameState.board}
        onCellClick={handleCellClick}
        disabled={!gameState.isPlayerTurn || gameState.status !== "playing" || isLoading || !!error}
      />

      <div className="flex items-center gap-3 font-mono text-sm text-stone-600">
        <span className={useAlphaBeta ? "text-stone-400" : "text-stone-800"}>minimax</span>
        <button
          onClick={() => setUseAlphaBeta((v) => !v)}
          className="relative w-10 h-5 border border-stone-500 bg-stone-200 transition-colors duration-150"
          aria-label="Toggle alpha-beta pruning"
        >
          <span
            className={`absolute top-0.5 w-4 h-3.5 bg-stone-700 transition-all duration-150
                        ${useAlphaBeta ? "left-5" : "left-0.5"}`}
          />
        </button>
        <span className={useAlphaBeta ? "text-stone-800" : "text-stone-400"}>alpha-beta</span>
      </div>

      {iterations !== null && (
        <div className="font-mono text-sm text-stone-500 border border-stone-400 px-3 py-1">
          iterations: {iterations.toLocaleString()}
        </div>
      )}

      {(gameState.status !== "playing" || error) && (
        <button
          onClick={resetGame}
          className="px-6 py-2 font-mono text-lg border-2 border-stone-700 bg-stone-100
                     hover:bg-stone-200 focus:outline-none focus:ring-2 focus:ring-stone-400
                     transition-colors duration-100"
        >
          New Game
        </button>
      )}
    </div>
  );
}
