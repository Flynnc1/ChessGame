import React from "react";
import "./Sidebar.css";

const Sidebar = ({ username, stats }) => {
    const { wins, losses, ratio } = stats || { wins: 0, losses: 0, ratio:0 }; // Default stats

    return (
        <div className="sidebar">
            <h2>Player Info</h2>
            <div className="sidebar-content">
                <p><strong>Username:</strong> {username || "Guest"}</p>
                <p><strong>Wins:</strong> {wins}</p>
                <p><strong>Losses:</strong> {losses}</p>
                <p><strong>Ratio:</strong> {ratio}</p>
            </div>
            <button className="start-game-btn">Start New Game</button>
        </div>
    );
};

export default Sidebar;
