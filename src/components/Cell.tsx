import type { CellValue } from "../types";

interface CellProps {
  value: CellValue;
  onClick: () => void;
  disabled: boolean;
}

export function Cell({ value, onClick, disabled }: CellProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || value !== ""}
      className="w-20 h-20 border border-stone-600 bg-stone-100 font-mono text-4xl font-bold
                 hover:bg-stone-200 disabled:hover:bg-stone-100 disabled:cursor-not-allowed
                 focus:outline-none focus:ring-2 focus:ring-stone-400 focus:ring-inset
                 transition-colors duration-100"
    >
      {value}
    </button>
  );
}
