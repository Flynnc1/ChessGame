import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import ChessBoard from "./components/ChessBoard.js";
import { getStatus } from "./Api";
import './App.css';
import GameInfo from "./components/GameInfo.js";
import Login from "./components/Login.js";
import Home from "./components/Home.js";
import ForgotPassword from "./components/ForgotPassword.js";
import Sidebar from "./components/Sidebar";
import Registration from "./components/Registration.js";

const App = () => {
    const [gameState, setGameState] = useState({
        board: "",
        turn: "White",
        status: "Not Started",
    });
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [user, setUser] = useState({
        username: "",
        stats: { wins: 0, losses: 0, ratio: "0%" },
    });
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    // Load the login state from localStorage when the component mounts
    useEffect(() => {
        const storedLoginState = localStorage.getItem("isLoggedIn");
        const storedUsername = localStorage.getItem("username");

        if (storedLoginState === "true") {
            setIsLoggedIn(true);
            setUsername(storedUsername || "");
            fetchGameStatus(); // Fetch game state
            fetchUserStats();  // Fetch user statistics
        }
    }, []);

    // Fetch user stats
    const fetchUserStats = async () => {
        try {
            const response = await fetch("/api/user/stats"); // Replace with your API endpoint
            const data = await response.json();

            const { wins, losses } = data;
            const ratio = ((wins / (wins + losses)) * 100).toFixed(2) + "%";

            setUser((prevUser) => ({
                ...prevUser,
                stats: { wins, losses, ratio },
            }));
        } catch (error) {
            console.error("Failed to fetch user stats:", error);
        }
    };

    // Fetch game status
    const fetchGameStatus = async () => {
        try {
            const status = await getStatus(); // Assuming `getStatus` returns game state
            setGameState(status);
        } catch (error) {
            console.error("Failed to fetch game status:", error);
        }
    };

    useEffect(() => {
        if (isLoggedIn) {
            fetchGameStatus();
        }
    }, [isLoggedIn]);

    // Handle login
    const handleLogin = (username, password) => {
        if (username && password) {
            setIsLoggedIn(true);
            setUser((prevUser) => ({ ...prevUser, username }));
            localStorage.setItem("isLoggedIn", "true");
            localStorage.setItem("username", username);
            setUsername(username);
        } else {
            alert("Please enter valid credentials.");
        }
    };

    // Handle logout
    const handleLogout = () => {
        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("username");
        setUsername("");
        setPassword("");
        setIsLoggedIn(false);
    };

    // Handle registration
    const handleRegistration = (username, password, email, experienceLevel) => {
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("username", username);
        setUsername(username);
        setPassword(password);
        setIsLoggedIn(true);
    };

    return (
        <Router>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login onLogin={handleLogin} />} />
                <Route path="/forgot_password" element={<ForgotPassword />} />
                <Route path="/register" element={<Registration onRegistration={handleRegistration} />} />
                <Route path="/game" element={isLoggedIn ? (
                    <div className="App">
                        <header className="App-header">
                            <h1>Chess Game</h1>
                            <div className="logout-container">
                                <div onClick={handleLogout} className="logout-button">Logout</div>
                            </div>
                        </header>
                        <GameInfo
                            turn={gameState.turn}
                            status={gameState.checkmate ? "Checkmate" : gameState.status}
                        />
                        <ChessBoard gameState={gameState} setGameState={setGameState} />
                        <Sidebar username={user.username} stats={user.stats} gameState = {gameState} setGameState={setGameState} />
                    </div>
                ) : (
                    <Login onLogin={handleLogin} />
                )} />
            </Routes>
        </Router>
    );
};

export default App;
