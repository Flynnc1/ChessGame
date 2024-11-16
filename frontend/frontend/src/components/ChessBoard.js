//componenets/ChessBoard.js
import React, { useEffect } from "react";
import { Chessboard } from "react-chessboard";
import { makeMove, getStatus } from "../Api";

const ChessBoard = ({ gameState, setGameState }) => {
    useEffect(() => {
        fetchGameStatus();
    }, []);

    const fetchGameStatus = async () => {
        try {
            const status = await getStatus();
            console.log("Fetched game status:", status);  // Log status data to the console
            setGameState(status);
        } catch (error) {
            console.error("Failed to fetch game status", error);
        }
    };

    const onDrop = async (sourceSquare, targetSquare) => {
        const move = { source: sourceSquare, target: targetSquare };
        console.log("Move made: ", move);  // Log the move to the console
        try {
            const newGameState = await makeMove(move);
            setGameState(newGameState);
        } catch (error) {
            console.error("Invalid move", error);
        }
    };

    return (
        <div style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center", // Center elements in this container
            width: "auto" // Avoid stretching to full width
        }}>
            <div style={{
                width: "100%",
                height: "100%",
                margin: "-30% 0 0 -130%" // Move the chessboard to the left ;; TOP BOTTOM RIGHT LEFT
            }}>
                <Chessboard
                    position={gameState.fen}
                    onPieceDrop={(source, target) => onDrop(source, target)}
                    boardWidth={400}
                />
            </div>
            <div>
                <p>Turn: {gameState.turn}</p>
                <p>Status: {gameState.status}</p>
            </div>
        </div>
    );
    
};

export default ChessBoard;