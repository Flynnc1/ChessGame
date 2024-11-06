// src/components/ChessBoard.js
import React, { useState, useEffect } from "react";
import { Chessboard } from "react-chessboard";
import { makeMove, getStatus } from "../Api"; 


const ChessBoard = () => {
    const [gameState, setGameState] = useState({
        board: [], // Placeholder for board state
        turn: "white",
        status: "",
    });

    useEffect(() => {
        fetchGameStatus();
    }, []);

    const fetchGameStatus = async () => {
        try {
            const status = await getStatus();
            setGameState(status);
        } catch (error) {
            console.error("Failed to fetch game status.");
        }
    };

    const onDrop = async (sourceSquare, targetSquare) => {
        const move = { source: sourceSquare, target: targetSquare };
        try {
            const newGameState = await makeMove(move);
            setGameState(newGameState);
        } catch (error) {
            console.error("Invalid move");
        }
    };

    return (
        <div>
            <Chessboard
                position={gameState.board}
                onPieceDrop={(source, target) => onDrop(source, target)}
            />
            <div>
                <p>Turn: {gameState.turn}</p>
                <p>Status: {gameState.status}</p>
            </div>
        </div>
    );
};

export default ChessBoard;
