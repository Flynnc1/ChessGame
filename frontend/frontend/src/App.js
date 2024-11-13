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
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", height: "100vh", width: "100vw" }}>
            <h1>Chess Game</h1>
            <ChessBoard gameState={gameState} setGameState={setGameState} />
        </div>
    );
};

export default App;