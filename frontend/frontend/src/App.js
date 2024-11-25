import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import ChessBoard from "./components/ChessBoard.js";
import { getStatus } from "./Api";
import './App.css'; // Import the CSS file
import GameInfo from "./components/GameInfo.js";
import Login from "./components/Login.js"; // Import the Login component
import Home from "./components/Home.js"; // Import the Home component
import ForgotPassword from "./components/ForgotPassword.js";

const App = () => {
    const [gameState, setGameState] = useState({
        board: "start",
        turn: "white",
        status: "",
    });
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [errorMessage, setErrorMessage] = useState("");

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

    return (
        <Router>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login 
                    onLogin={handleLogin} 
                    setIsLoggedIn={setIsLoggedIn} 
                    username={username} 
                    setUsername={setUsername} 
                    password={password} 
                    setPassword={setPassword} 
                    errorMessage={errorMessage} 
                    setErrorMessage={setErrorMessage} 
                />} />
                <Route path="/forgot_password" element={<ForgotPassword/>} /> 
                <Route path="/game" element={isLoggedIn ? (
                    <div className="App">
                        <header className="App-header">
                            <h1>Chess Game</h1>
                        </header>
                        <GameInfo turn={gameState.turn} status={gameState.status} />
                        <ChessBoard gameState={gameState} setGameState={setGameState} />
                    </div>
                ) : (
                    <Login 
                        onLogin={handleLogin} 
                        setIsLoggedIn={setIsLoggedIn} 
                        username={username} 
                        setUsername={setUsername} 
                        password={password} 
                        setPassword={setPassword} 
                        errorMessage={errorMessage} 
                        setErrorMessage={setErrorMessage} 
                    />
                )} />
            </Routes>
        </Router>
    );
};

export default App;