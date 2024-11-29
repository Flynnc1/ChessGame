// src/components/Home.js
import React from "react";
import { Link } from "react-router-dom";
import './Home.css'; // Import the CSS file

const Home = () => {
    return (
        <div className="home-container">
            <h1>Welcome to Group 07's Chess Game</h1>
            <div className="home-links">
                <Link to="/login" className="home-link">Login to Play</Link>
                {/* <Link to="/register" className="home-link">Register</Link> */}
                {/* <Link to="/stats" className="home-link">Stats</Link> */}
            </div>
        </div>
    );
};

export default Home;