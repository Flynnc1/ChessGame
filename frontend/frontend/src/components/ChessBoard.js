import React, { useEffect } from "react";
import { Chessboard } from "react-chessboard";
import { makeMove, getStatus } from "../Api";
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
        const move = { source: sourceSquare, target: targetSquare };
        console.log("Move made: ", move);  // Log the move to the console
        try {
            const newGameState = await makeMove(move);
            setGameState(newGameState);
        } catch (error) {
            console.error("Invalid move", error);
        }
    };


    const pieceStyle = {
        width: '800px', // Adjusts the piece size to fit within each square
        height: '800px'
    };

    return (
        <div className="chessboard-container">
            <div className="chessboard-wrapper">
                <Chessboard
                    position={gameState.fen}
                    onPieceDrop={(source, target) => onDrop(source, target)}
                    boardWidth={560} // Adjust the board width to match the container size
                    pieceStyle={pieceStyle} // Apply the piece style
                />
            </div>
        </div>
    );
};

export default ChessBoard;
