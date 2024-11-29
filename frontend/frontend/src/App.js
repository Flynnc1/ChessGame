import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import ChessBoard from "./components/ChessBoard.js";
import { getStatus, getUser, restartGame } from "./Api";
import './App.css';
import GameInfo from "./components/GameInfo.js";
import Login from "./components/Login.js";
import Home from "./components/Home.js";
import ForgotPassword from "./components/ForgotPassword.js";
import Sidebar from "./components/Sidebar";
import Column from "./components/Column";
import MainDisplay from "./components/MainDisplay";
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
    const handleLogin = async (username, password) => {
        try {
            if (username && password) {
                const userData = await getUser(username);
                setIsLoggedIn(true);
                setUser({
                    username: userData.username,
                    stats: {
                        wins: userData.wins,
                        losses: userData.losses,
                        ratio: ((userData.wins / (userData.wins + userData.losses)) * 100).toFixed(2) + "%",
                    },
                });
                localStorage.setItem("isLoggedIn", "true");
                localStorage.setItem("username", username);
                setUsername(username);
            } else {
                alert("Please enter valid credentials.");
            }
        } catch (error) {
            console.error("Error during login:", error);
        }
    };

    // Handle logout
    const handleLogout = async () => {
        localStorage.setItem("isLoggedIn", "false");
        localStorage.removeItem("username");
        try {
            const restartGameState = await restartGame();
            setGameState(restartGameState);
        }
        catch (error) {
            console.error("Failed to restart game", error);
        }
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
                        <MainDisplay gameState={gameState} setGameState={setGameState} user={user} />
                    </div>
                ) : (
                    <Login onLogin={handleLogin} />
                )} />
            </Routes>
        </Router>
    );
};

export default App;