// src/App.js
import React, { useState, useEffect } from "react";
import ChessBoard from "./components/ChessBoard";
import GameInfo from "./components/GameInfo";
import { getStatus } from "./Api";

const App = () => {
    const [gameStatus, setGameStatus] = useState({ turn: "white", status: "" });

    useEffect(() => {
        const fetchInitialStatus = async () => {
            try {
                const status = await getStatus();
                setGameStatus(status);
            } catch (error) {
                console.error("Failed to fetch initial game status", error);
            }
        };
        fetchInitialStatus();
    }, []);

    return (
        <div>
            <h1>Chess Game</h1>
            <p>This is a test message to confirm rendering</p> {/* Simple test message */}
            <GameInfo turn={gameStatus.turn} status={gameStatus.status} />
            <ChessBoard />
        </div>
    );
};

export default App;
