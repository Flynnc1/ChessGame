import React, { useEffect } from "react";
import { Chessboard } from "react-chessboard";
import { makeMove, enemyMove, getStatus } from "../Api";
import './ChessBoard.css'; // Import the CSS file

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
        if(gameState.status !== "In Progress") {
            console.log("Game hasn't started or is finished")
            return;
        }
        const move = { source: sourceSquare, target: targetSquare };
        console.log("Move made: ", move);  // Log the move to the console
        try {
            const playerGameState = await makeMove(move);
            setGameState(playerGameState);

            setTimeout(async () => {
            try {
                const enemyGameState = await enemyMove(); 
                setGameState(enemyGameState);
            } catch (error) {
                console.error("Error fetching AI move", error);
            }
        }, 1000); // Wait for 1 second
        } catch (error) {
            console.error("Invalid move", error);
        }
    };

    return (
        <div className="chessboard-container">
            <div className="chessboard-wrapper">
                <Chessboard
                    position={gameState.fen}
                    onPieceDrop={(source, target) => onDrop(source, target)}
                    boardWidth={600} // Adjust the board width to match the container size
                    //working on this part
                    arePiecesDraggable={gameState.status === "In Progress"} // Can only drag pieces when game is in progress
                />
            </div>
        </div>
    );
};

export default ChessBoard;
