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
            setGameState(status);
        } catch (error) {
            console.error("Failed to fetch game status", error);
        }
    };

    const onDrop = async (sourceSquare, targetSquare) => {
        const move = { source: sourceSquare, target: targetSquare };
        try {
            const newGameState = await makeMove(move);
            setGameState(newGameState);
        } catch (error) {
            console.error("Invalid move", error);
        }
    };

    return (
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", width: "100%" }}>
            <div style={{ width: "400px", height: "400px" }}>
                <Chessboard
                    position={gameState.board}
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