// src/components/Login.js
import React, { useState } from "react";
import './Login.css'; // Import the CSS file
import { useNavigate } from "react-router-dom";

const Login = ({ onLogin }) => {
    const navigate = useNavigate();

    // Declare state variables for username, password, and error message
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [errorMessage, setErrorMessage] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (username && password) {
            onLogin(username, password); // Call the onLogin function passed as a prop
            navigate('/game'); // Navigate to the game route
        } else {
            setErrorMessage('Username and password are required.'); // Set the error message
        }
    };

    //const handleSubmit = async (e) => {
    //    e.preventDefault();
    //    try {
    //        const user = await getUser(username);
    //        if (username && password) {
    //            onLogin(username, password); // Call the onLogin function passed as a prop
    //            navigate('/game'); // Navigate to the game route
    //        } else {
    //            setErrorMessage('Username and password are required.'); // Set the error message
    //        }
    //    } catch (error) {
    //        console.error("Error during login:", error);
    //        setErrorMessage('Error during login. Please try again.');
    //    }
    //};

    return (
        <div className="login-container">
            <form className="login-form" onSubmit={handleSubmit}>
                <h2>Login</h2>
                {errorMessage && <div className="error-message">{errorMessage}</div>}
                <div className="form-group">
                    <label htmlFor="username">Username</label>
                    <input
                        type="text"
                        id="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)} // Update username state
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <input
                        type="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)} // Update password state
                        required
                    />
                </div>
                <button type="submit">Login</button>
                <a href="/forgot_password" className="forgot-password">Forgot Password?</a>
                <h3> or </h3>
                <div className="register-bar">
                    <button type="button" onClick={() => window.location.href='/register'}>New? Register here.</button>
                </div>
            </form>
        </div>
    );
};

export default Login;
