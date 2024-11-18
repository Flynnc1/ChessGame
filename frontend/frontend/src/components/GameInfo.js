// src/components/GameInfo.js
import React from "react";
import './GameInfo.css'; // Import the CSS file

const GameInfo = ({ turn, status }) => {
    console.log("Rendering GameInfo with turn:", turn, "and status:", status);
    return (
        <div className="game-info">
            <h2>Game Information</h2>
            <p>Turn: {turn}</p>
            <p>Status: {status}</p>
        </div>
    );
};

export default GameInfo;