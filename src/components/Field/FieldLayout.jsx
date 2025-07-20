import "./FieldLayout.css";

const FieldLayout = ({ field, onCellClick }) => {
  return (
    <div className="field">
      {field.map((cell, index) => (
        <button
          key={index}
          className={`cell ${cell === "X" ? "X" : cell === "O" ? "O" : ""}`}
          onClick={() => onCellClick(index)}
          disabled={cell !== ""}
        >
          {cell}
        </button>
      ))}
    </div>
  );
};

export default FieldLayout;
