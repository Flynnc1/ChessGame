import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import ChessBoard from "./components/ChessBoard.js";
import Sidebar from "./components/Sidebar.js";
import { getStatus } from "./Api";
import "./App.css";
import GameInfo from "./components/GameInfo.js";
import Login from "./components/Login.js"; // Import the Login component
import Home from "./components/Home.js"; // Import the Home component

const App = () => {
    const [gameState, setGameState] = useState({
        board: "start",
        turn: "white",
        status: "",
    });
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [user, setUser] = useState({
        username: "",
        stats: { wins: 2, losses: 1, ratio: 2},
    });

    useEffect(() => {
        const fetchUserStats = async () => {
            try {
                const response = await fetch("/api/user/stats"); // Replace with actual API endpoint
                const data = await response.json();

                const { wins, losses } = data; // Assuming the API returns { wins: number, losses: number }

                const ratio = ((wins / (wins + losses)) * 100).toFixed(2) + "%";

                setUser({
                    username: "LoggedInPlayer",
                    stats: { wins, losses, ratio },
                });
            } catch (error) {
                console.error("Failed to fetch user stats:", error);
            }
        };

        if (isLoggedIn) {
            fetchGameStatus(); // Assuming this is a function you already have
            fetchUserStats(); // Fetch user stats from API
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
        // For now, we'll simulate a successful login
        if (username && password) {
            setIsLoggedIn(true);
            setUser({ ...user, username }); // Set the username on login
        } else {
            alert("Please enter valid credentials.");
        }
    };

    return (
        <Router>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route
                    path="/login"
                    element={
                        <Login
                            onLogin={(username, password) => handleLogin(username, password)}
                        />
                    }
                />
                <Route
                    path="/game"
                    element={
                        isLoggedIn ? (
                            <div className="App">
                                <header className="App-header">
                                    <h1>Chess Game</h1>
                                </header>
                                <GameInfo turn={gameState.turn} status={gameState.status} />
                                <div className="game-container">
                                    <ChessBoard
                                        gameState={gameState}
                                        setGameState={setGameState}
                                    />
                                    <Sidebar
                                        username={user.username}
                                        stats={user.stats}
                                    />

                                </div>
                            </div>
                        ) : (
                            <Login
                                onLogin={(username, password) =>
                                    handleLogin(username, password)
                                }
                            />
                        )
                    }
                />
            </Routes>
        </Router>
    );
};

export default App;
