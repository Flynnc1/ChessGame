import React, { useEffect, useState } from "react";
import { startNewGame, restartGame } from "../Api";
import "./Sidebar.css";

const Sidebar = ({ user, stats, gameState, setGameState }) => {

    console.log(user.stats);
    const { wins, losses, ratio } = user.stats || { wins: 0, losses: 0, ratio:0 };
    console.log(wins);
    console.log(losses);
    console.log(ratio);
    
    const [isStartDisabled, setIsStartDisabled] = useState(false);
    const [isRestartDisabled, setIsRestartDisabled] = useState(true);
    const [timer, setTimer] = useState(0);

    useEffect(() => {
        let interval;
        if(gameState.status === "In Progress") {
            interval = setInterval(() => {
                setTimer((prevTimer) => prevTimer + 1);
            }, 1000);
            return () => clearInterval(interval);
        } else {
            setTimer(0);
        }
        return () => clearInterval(interval);
    }, [gameState.status]);



    const formatTime = (time) => {
        const minutes = String(Math.floor(time / 60)).padStart(2, '0');
        const seconds = String(time % 60).padStart(2, '0');
        return `${minutes}:${seconds}`;
    };
    
    const startGame = async () => {
        setIsStartDisabled(true);
        setIsRestartDisabled(false);
        try {
            const startGameState = await startNewGame();
            setGameState(startGameState);
        }
        catch (error) {
            console.error("Failed to start new game", error);
        }
    }

    const restartGameState = async () => {
        setIsStartDisabled(false);
        setIsRestartDisabled(true);
        try {
            const restartGameState1 = await restartGame();
            setGameState(restartGameState1);
            setTimer(0);
        }
        catch (error) {
            console.error("Failed to restart game", error);
        }
    }

    return (
        <div className="sidebar">
            <h2>Player Info</h2>
            <div className="sidebar-content">
                <p><strong>Username:</strong> {user.username || "Guest"}</p>
                <p><strong>Wins:</strong> {wins}</p>
                <p><strong>Losses:</strong> {losses}</p>
                <p><strong>Win Rate:</strong> {ratio}</p>
            </div>
            <div className="timer">
                <p className="timer"><strong></strong> {formatTime(timer)}</p>
            </div>
            <button
                className="start-game-btn"
                onClick={startGame}
                disabled={isStartDisabled}
            >
                Start New Game
            </button>
            <button
                className="restart-game-btn"
                onClick={restartGameState}
                disabled={isRestartDisabled}
            >
                Restart
            </button>
        </div>
    );
};

export default Sidebar;
