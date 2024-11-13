//App.js
import React, { useState, useEffect } from "react";
import ChessBoard from "./components/ChessBoard";
import { getStatus } from "./Api";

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
        <div style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "left", // Center aligns both horizontally and vertically
            height: "100vh",
            textAlign: "left" // Ensure the text is centered
        }}>
            <h1>Chess Game</h1>
            <ChessBoard gameState={gameState} setGameState={setGameState} />
        </div>
    );
    
};

export default App;