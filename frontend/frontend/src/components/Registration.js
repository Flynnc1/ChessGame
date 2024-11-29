import React, { useState } from "react";
// import { useForm } from "react-hook-form";
import './Registration.css';
import { Link, useNavigate } from "react-router-dom";
import Login from "./Login.js"; 
import { createUser } from "../Api.js";

const Registration = ({ onRegistration }) => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [email, setEmail] = useState("");
    const [experienceLevel, setExperienceLevel] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            console.log("Passwords do not match");
            alert("Passwords do not match");
            return;
        }
        try {
            await createUser(username, password);
            onRegistration(username, password, email, experienceLevel);
            navigate('/login');
        } catch (error) {
            console.error("Error during registration:", error);
        }
    };

    return (
        <div className="registration-container">
            <form className="registration-form" onSubmit={handleSubmit}>
                <h2>Register</h2>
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
                <div className="form-group">
                    <label htmlFor="confirm-password">Confirm password</label>
                    <input
                        type="password"
                        id="confirm-password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="email">Email (optional)</label>
                    <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="experience-level">Experience level (optional)</label>
                    <select
                        type="experience-level"
                        id="experience-level"
                        value={experienceLevel}
                        onChange={(e) => setExperienceLevel(e.target.value)}>
                        <option value="beginner">Beginner</option>
                        <option value="intermediate">Intermediate</option>
                        <option value="advanced">Advanced</option>
                    </select>
                </div>
                <button type="submit">Sign up</button>
                <p className="login-link">
                    Already signed up? <Link to="/login">Login here</Link>
                </p>
            </form>
        </div>
    );
};

export default Registration;
