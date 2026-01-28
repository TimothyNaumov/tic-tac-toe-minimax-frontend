import type { BoardState } from "../types";
import { Cell } from "./Cell";

interface BoardProps {
  board: BoardState;
  onCellClick: (row: number, col: number) => void;
  disabled: boolean;
}

export function Board({ board, onCellClick, disabled }: BoardProps) {
  return (
    <div className="grid grid-cols-3 gap-0 border-2 border-stone-700">
      {board.map((row, rowIndex) =>
        row.map((cell, colIndex) => (
          <Cell
            key={`${rowIndex}-${colIndex}`}
            value={cell}
            onClick={() => onCellClick(rowIndex, colIndex)}
            disabled={disabled}
          />
        ))
      )}
    </div>
  );
}
