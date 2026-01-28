# Tic-Tac-Toe Minimax Frontend

A React frontend for playing tic-tac-toe against an unbeatable computer opponent powered by the [minimax algorithm](https://en.wikipedia.org/wiki/Minimax). Toggle between standard minimax and [alpha-beta pruning](https://en.wikipedia.org/wiki/Alpha%E2%80%93beta_pruning) to see how pruning dramatically reduces the number of iterations needed to find the optimal move.

## How It Works

You play as **X**, the computer plays as **O**. Each time you place a mark, the board state is sent to a backend API which evaluates every possible future game state to find the optimal counter-move. The UI displays how many iterations the algorithm explored, so you can observe the difference between the two search strategies in real time.

- **Minimax** exhaustively searches the entire game tree.
- **Alpha-beta pruning** skips branches that can't influence the final decision, reaching the same result with far fewer iterations.

## Tech Stack

- **React 19** + **TypeScript** &mdash; UI and type safety
- **Vite** &mdash; Build tool and dev server
- **Tailwind CSS 4** &mdash; Styling with a minimal, monospace aesthetic

## Getting Started

```sh
npm install
```

Create a `.env` file from the template:

```sh
cp .env.example .env
```

The default API URL points to the hosted backend:

```
VITE_API_URL=https://tic-tac-toe-minimax-production.up.railway.app
```

Start the dev server:

```sh
npm run dev
```

## API

The frontend expects two POST endpoints that accept a 3x3 board array and return the computer's optimal move:

**Request** (both endpoints):

```json
[
  ["X", "", ""],
  ["", "", ""],
  ["", "", ""]
]
```

**Response**:

```json
{
  "player": "O",
  "optimal_move": [
    ["X", "", ""],
    ["", "O", ""],
    ["", "", ""]
  ],
  "score": 0,
  "iterations": 59705
}
```

| Endpoint             | Algorithm                       |
| -------------------- | ------------------------------- |
| `POST /move`         | Standard minimax                |
| `POST /move_alpha_beta` | Minimax with alpha-beta pruning |

## Project Structure

```
src/
  api/
    gameApi.ts          API client for both endpoints
  components/
    Cell.tsx            Individual board cell
    Board.tsx           3x3 grid layout
    Game.tsx            Game state, win/draw detection, algorithm toggle
  types/
    index.ts            Shared TypeScript types
  App.tsx               Root component
  main.tsx              Entry point
  index.css             Tailwind imports and base styles
```
