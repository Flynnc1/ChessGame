import React from "react";
import Column from "./Column"; 
import ChessBoard from "./ChessBoard";
import './MainDisplay.css'; // Import the CSS file

const MainDisplay = ({ gameState, setGameState, user }) => {
    return (
        <div className="main-container">
            <div className="column">
                <Column gameState={gameState} setGameState={setGameState} user={user} />
            </div>
            <div className="chessboard-container">
                <div className="chessboard-wrapper">
                    <ChessBoard gameState={gameState} setGameState={setGameState} />
                </div>
            </div>
        </div>
    );
};

export default MainDisplay;