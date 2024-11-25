import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import ChessBoard from "./components/ChessBoard";
import Sidebar from "./components/Sidebar";
import { getStatus } from "./Api";
import "./App.css";
import GameInfo from "./components/GameInfo";
import Login from "./components/Login";
import Home from "./components/Home";

const App = () => {
    const [gameState, setGameState] = useState({
        board: "start",
        turn: "white",
        status: "",
    });
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [user, setUser] = useState({
        username: "",
        stats: { wins: 0, losses: 0, ratio: "0%" },
    });

    useEffect(() => {
        // Fetch user stats and game status if logged in
        const fetchUserStats = async () => {
            try {
                const response = await fetch("/api/user/stats"); // Replace with your API endpoint
                const data = await response.json();

                const { wins, losses } = data; // Assuming API returns { wins, losses }
                const ratio = ((wins / (wins + losses)) * 100).toFixed(2) + "%";

                setUser((prevUser) => ({
                    ...prevUser,
                    stats: { wins, losses, ratio },
                }));
            } catch (error) {
                console.error("Failed to fetch user stats:", error);
            }
        };

        if (isLoggedIn) {
            fetchGameStatus(); // Fetch game state
            fetchUserStats(); // Fetch user statistics
        }
    }, [isLoggedIn]);

    const fetchGameStatus = async () => {
        try {
            const status = await getStatus(); // Assuming `getStatus` returns game state
            setGameState(status);
        } catch (error) {
            console.error("Failed to fetch game status:", error);
        }
    };

    const handleLogin = (username, password) => {
        // Simulated login logic
        if (username && password) {
            setIsLoggedIn(true);
            setUser((prevUser) => ({ ...prevUser, username })); // Set the username
        } else {
            alert("Please enter valid credentials.");
        }
    };

    return (
        <Router>
            <Routes>
                {/* Home Page */}
                <Route path="/" element={<Home />} />

                {/* Login Page */}
                <Route
                    path="/login"
                    element={
                        <Login
                            onLogin={(username, password) => handleLogin(username, password)}
                        />
                    }
                />

                {/* Game Page */}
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
