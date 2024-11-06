// src/components/GameInfo.js
import React from "react";

const GameInfo = ({ turn, status }) => {
    return (
        <div>
            <h2>Game Information</h2>
            <p>Turn: {turn}</p>
            <p>Status: {status}</p>
        </div>
    );
};

export default GameInfo;
