import React, { useState, useEffect } from "react";
import ChessBoard from "./components/ChessBoard.js";
import { getStatus } from "./Api";
import './App.css'; // Import the CSS file
import GameInfo from "./components/GameInfo.js";
import Login from "./components/Login.js"; // Import the Login component

const App = () => {
    const [gameState, setGameState] = useState({
        board: "start",
        turn: "white",
        status: "",
    });
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        if (isLoggedIn) {
            fetchGameStatus();
        }
    }, [isLoggedIn]);

    const fetchGameStatus = async () => {
        try {
            const status = await getStatus();
            setGameState(status);
        } catch (error) {
            console.error("Failed to fetch game status", error);
        }
    };

    const handleLogin = (username, password) => {
        // Implement your login logic here
        // For now, we'll just set isLoggedIn to true
        setIsLoggedIn(true);
    };

    if (!isLoggedIn) {
        return <Login onLogin={handleLogin} />;
    }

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