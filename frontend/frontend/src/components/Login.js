// src/components/Login.js
import React, { useState } from "react";
import './Login.css'; // Import the CSS file

const Login = ({ onLogin }) => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle login logic here
        onLogin(username, password);
    };

    return (
        <div className="login-container">
            <form className="login-form" onSubmit={handleSubmit}>
                <h2>Login</h2>
                <div className="form-group">
                    <label htmlFor="username">Username</label>
                    <input
                        type="text"
                        id="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <input
                        type="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <button type="submit">Login</button>
                <a href="/forgot_password" class= "forgot-password">Forgot Password?</a>   
                <h3> or </h3>
            <div className= "register-bar">
                <button type = "button" onClick={() => window.location.href='/register'}>New? Register here.</button>
            </div>
           </form>
        </div>
    );
};

export default Login;