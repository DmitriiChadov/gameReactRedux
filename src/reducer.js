import { createStore } from "redux";

const WIN_PATTERNS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export const initialState = {
  field: Array(9).fill(""),
  currentPlayer: "X",
  isGameEnded: false,
  isDraw: false,
};

function checkWin(field, player) {
  return WIN_PATTERNS.some((pattern) =>
    pattern.every((index) => field[index] === player)
  );
}

export const reducer = (state = initialState, action) => {
  switch (action.type) {
    case "CELL_CLICK": {
      const { index } = action.payload;
      if (state.field[index] || state.isGameEnded) return state;

      const newField = [...state.field];
      newField[index] = state.currentPlayer;

      const hasWon = checkWin(newField, state.currentPlayer);
      const draw = !newField.includes("");
      const isGameOver = hasWon || draw;

      return {
        ...state,
        field: newField,
        isGameEnded: isGameOver,
        isDraw: draw && !hasWon,
        currentPlayer: isGameOver
          ? state.currentPlayer
          : state.currentPlayer === "X"
            ? "O"
            : "X",
      };
    }

    case "SWITCH_PLAYER":
      return {
        ...state,
        currentPlayer: state.currentPlayer === "X" ? "O" : "X",
      };

    case "RESET_GAME":
      return { ...initialState };

    default:
      return state;
  }
};

export const store = createStore(reducer);
