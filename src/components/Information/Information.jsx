import InformationLayout from "./InformationLayout";

const Information = ({ currentPlayer, isGameEnded, isDraw }) => {
  let status = "";
  if (isDraw) {
    status = "Ничья";
  } else if (isGameEnded) {
    status = `Победа: ${currentPlayer}`;
  } else {
    status = `Ходит: ${currentPlayer}`;
  }

  return <InformationLayout status={status} currentPlayer={currentPlayer} />;
};

export default Information;
