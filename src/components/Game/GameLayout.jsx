import React from "react";

import Information from "../Information/Information";
import Field from "../Field/Field";
import "./GameLayout.css";

const GameLayout = ({
  currentPlayer,
  isGameEnded,
  isDraw,
  field,
  onCellClick,
  onReset,
}) => {
  return (
    <div className="game">
      <Information
        currentPlayer={currentPlayer}
        isGameEnded={isGameEnded}
        isDraw={isDraw}
      />
      <Field field={field} onCellClick={onCellClick} />
      <button onClick={onReset} className="reset-button">
        Начать заново
      </button>
    </div>
  );
};

export default GameLayout;
