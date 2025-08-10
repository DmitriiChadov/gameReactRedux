import Information from "../Information/Information";
import Field from "../Field/Field";
import { useSelector, useDispatch } from "react-redux";

const Game = () => {
  const dispatch = useDispatch();
  const field = useSelector((state) => state.field);
  const currentPlayer = useSelector((state) => state.currentPlayer);
  const isGameEnded = useSelector((state) => state.isGameEnded);
  const isDraw = useSelector((state) => state.isDraw);

  const handleCellClick = (index) => {
    if (field[index] || isGameEnded) return;

    dispatch({ type: "CELL_CLICK", payload: { index } });
  };

  const resetGame = () => {
    dispatch({ type: "RESET_GAME" });
  };

  return (
    <div className="game">
      <Information
        currentPlayer={currentPlayer}
        isGameEnded={isGameEnded}
        isDraw={isDraw}
      />
      <Field field={field} onCellClick={handleCellClick} />
      <button onClick={resetGame} className="reset-button">
        Начать заново.
      </button>
    </div>
  );
};

export default Game;
