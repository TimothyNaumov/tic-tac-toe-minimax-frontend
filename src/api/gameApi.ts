import type { BoardState } from "../types";

const API_URL = import.meta.env.VITE_API_URL;

export interface MoveResponse {
  board: BoardState;
  iterations: number;
}

export async function getComputerMove(
  board: BoardState,
  useAlphaBeta: boolean,
): Promise<MoveResponse> {
  const endpoint = useAlphaBeta ? "/move_alpha_beta" : "/move";
  const response = await fetch(`${API_URL}${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(board),
  });

  if (!response.ok) {
    throw new Error("Failed to get computer move");
  }

  const data = await response.json();
  return {
    board: data.optimal_move,
    iterations: data.iterations,
  };
}
