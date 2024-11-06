// src/components/ChessBoard.js
import React, { useState, useEffect } from "react";
import { Chessboard } from "react-chessboard";
import { makeMove, getStatus } from "../Api";

const ChessBoard = () => {
    const [gameState, setGameState] = useState({
        board: "start", // Default to starting position to test rendering
        turn: "white",
        status: "",
    });

    useEffect(() => {
        console.log("ChessBoard component mounted");
        fetchGameStatus();
    }, []);

    const fetchGameStatus = async () => {
        try {
            const status = await getStatus();
            console.log("Fetched game status:", status);
            setGameState(status);
        } catch (error) {
            console.error("Failed to fetch game status", error);
        }
    };

    const onDrop = async (sourceSquare, targetSquare) => {
        const move = { source: sourceSquare, target: targetSquare };
        try {
            const newGameState = await makeMove(move);
            console.log("New game state after move:", newGameState);
            setGameState(newGameState);
        } catch (error) {
            console.error("Invalid move", error);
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
