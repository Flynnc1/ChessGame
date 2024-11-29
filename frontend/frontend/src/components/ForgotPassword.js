import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './ForgotPassword.css';
import { resetPassword } from '../Api';

const ForgotPassword = () => {
    const [username, setUsername] = useState('');
    const [message, setMessage] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [isResetting, setIsResetting] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        // Add password reset logic here
        setMessage('While you will submit a new password at this stage, the change will not be complete until you verify your authenticity through the email sent to you.');
        setIsResetting(true);
    };

    const handlePasswordReset = async (e) => {
        e.preventDefault();
        try {
            await resetPassword(username, newPassword);
            navigate('/login');
        } catch (error) {
            console.error("Error during registration:", error);
        }
        setMessage('Your password has been successfully reset.');
        setIsResetting(false);
        navigate('/login'); // Redirect to login page
    };

    return (
        <div className="forgot-password-container">
            <h2>Forgot Password</h2>
            {!isResetting ? (
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="username">Username:</label>
                        <input
                            type="text"
                            id="username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit">Reset Password</button>
                </form>
            ) : (
                <form onSubmit={handlePasswordReset}>
                    <div className="form-group">
                        <label htmlFor="newPassword">New Password:</label>
                        <input
                            type="password"
                            id="newPassword"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit">Set New Password</button>
                </form>
            )}
            {message && <p className="message">{message}</p>}
        </div>
    );
};

export default ForgotPassword;