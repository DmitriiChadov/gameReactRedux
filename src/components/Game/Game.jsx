import Information from "../Information/Information";
import Field from "../Field/Field";
import { store } from "../../store";

const Game = () => {
  const handleCellClick = (index) => {
    store.dispatch({ type: "CELL_CLICK", payload: { index } });

    const state = store.getState();

    if (!state.isGameEnded) {
      store.dispatch({ type: "SWITCH_PLAYER" });
    }
  };

  const resetGame = () => {
    store.dispatch({ type: "RESET_GAME" });
  };

  const state = store.getState();

  return (
    <div className="game">
      <Information
        currentPlayer={state.currentPlayer}
        isGameEnded={state.isGameEnded}
        isDraw={state.isDraw}
      />
      <Field field={state.field} onCellClick={handleCellClick} />
      <button onClick={resetGame} className="reset-button">
        Начать заново.
      </button>
    </div>
  );
};

export default Game;
