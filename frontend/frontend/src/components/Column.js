import React from "react";
import GameInfo from "./GameInfo";
import Sidebar from "./Sidebar";
import './Column.css'; // Import the CSS file

const Column = ({ gameState, setGameState, user }) => {
    return (
        <div className="info-container">
            <GameInfo turn={gameState.turn} status={gameState.checkmate ? "Checkmate" : gameState.status} />
            <Sidebar username={user.username} stats={user.stats} gameState={gameState} setGameState={setGameState} />
        </div>
    );
};

export default Column;