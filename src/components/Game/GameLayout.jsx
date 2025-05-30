import React from 'react';
import PropTypes from 'prop-types';
import Information from '../Information/Information';
import Field from '../Field/Field';
import './GameLayout.css';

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

GameLayout.propTypes = {
    currentPlayer: PropTypes.string.isRequired,
    isGameEnded: PropTypes.bool.isRequired,
    isDraw: PropTypes.bool.isRequired,
    field: PropTypes.arrayOf(PropTypes.string).isRequired,
    onCellClick: PropTypes.func.isRequired,
    onReset: PropTypes.func.isRequired,
};

export default GameLayout;
