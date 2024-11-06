// src/App.js
import React, { useState, useEffect } from "react";
import ChessBoard from "./components/chessBoard";
import GameInfo from "./components/GameInfo";
import { makeMove, getStatus } from "./Api"; 


const App = () => {
    const [gameStatus, setGameStatus] = useState({ turn: "white", status: "" });

    useEffect(() => {
        const fetchInitialStatus = async () => {
            const status = await getStatus();
            setGameStatus(status);
        };
        fetchInitialStatus();
    }, []);

    return (
        <div>
            <h1>Chess Game</h1>
            <GameInfo turn={gameStatus.turn} status={gameStatus.status} />
            <ChessBoard />
        </div>
    );
};

export default App;
