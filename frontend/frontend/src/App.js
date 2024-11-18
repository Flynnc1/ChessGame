import React, { useState, useEffect } from "react";
import ChessBoard from "./components/ChessBoard.js";
import { getStatus } from "./Api";
import './App.css'; // Import the CSS file
import GameInfo from "./components/GameInfo.js";

const App = () => {
    const [gameState, setGameState] = useState({
        board: "start",
        turn: "white",
        status: "",
    });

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

    return (
        <div className="App">
            <header className="App-header">
                <h1>Chess Game</h1>
            </header>
            <GameInfo turn={gameState.turn} status={gameState.status} />

            <ChessBoard gameState={gameState} setGameState={setGameState} />
        </div>
    );
};

export default App;

