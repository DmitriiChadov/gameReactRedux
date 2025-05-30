import React, { useState } from 'react';
import GameLayout from './GameLayout';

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

const Game = () => {
    const [currentPlayer, setCurrentPlayer] = useState('X');
    const [isGameEnded, setIsGameEnded] = useState(false);
    const [isDraw, setIsDraw] = useState(false);
    const [field, setField] = useState(Array(9).fill(''));

    const handleCellClick = (index) => {
        if (field[index] || isGameEnded) return;

        const newField = [...field];
        newField[index] = currentPlayer;
        setField(newField);

        if (checkWin(currentPlayer, newField)) {
            setIsGameEnded(true);
            return;
        }

        if (!newField.includes('')) {
            setIsDraw(true);
            setIsGameEnded(true);
            return;
        }
        setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
    };

    const checkWin = (player, field) => {
        return WIN_PATTERNS.some((pattern) =>
            pattern.every((index) => field[index] === player),
        );
    };

    const resetGame = () => {
        setCurrentPlayer('X');
        setIsGameEnded(false);
        setIsDraw(false);
        setField(Array(9).fill(''));
    };

    return (
        <GameLayout
            currentPlayer={currentPlayer}
            isGameEnded={isGameEnded}
            isDraw={isDraw}
            field={field}
            onCellClick={handleCellClick}
            onReset={resetGame}
        />
    );
};

export default Game;
