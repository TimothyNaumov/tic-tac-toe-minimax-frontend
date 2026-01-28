export type CellValue = "X" | "O" | "";
export type BoardState = CellValue[][];
export type GameStatus = "playing" | "won" | "lost" | "draw";

export interface GameState {
  board: BoardState;
  status: GameStatus;
  isPlayerTurn: boolean;
}
